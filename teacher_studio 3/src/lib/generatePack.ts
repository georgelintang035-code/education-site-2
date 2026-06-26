// ──────────────────────────────────────────────────────────────────────────
// generatePack — orchestrates the four edge functions into one TeacherPack.
// Runs smaller, reliable calls in sequence and reports progress so the UI
// can show a live step indicator. Each stage degrades gracefully on failure.
// ──────────────────────────────────────────────────────────────────────────
import { supabase } from "@/integrations/supabase/client";
import type {
  PlanBrief, TeacherPack, LessonPlan, Worksheet, SlideDeck, Assessment, UnitOverview,
  InteractiveActivity,
} from "./studioTypes";
import { allStandards } from "@/data/acaraStandards";

export type GenStage =
  | "lesson" | "worksheet" | "slides" | "assessment" | "interactives" | "done";

export interface GenProgress {
  stage: GenStage;
  label: string;
  status: "pending" | "running" | "ok" | "skipped" | "error";
  detail?: string;
}

function descriptorsFor(codes: string[]): string[] {
  return codes
    .map((c) => allStandards.find((s) => s.code === c)?.description)
    .filter(Boolean) as string[];
}

async function invoke<T>(fn: string, body: unknown): Promise<T> {
  const { data, error } = await supabase.functions.invoke(fn, { body });
  if (error) throw new Error(error.message || `${fn} failed`);
  if (data?.error) throw new Error(data.error);
  return data as T;
}

export interface GenerateOptions {
  onProgress?: (steps: GenProgress[]) => void;
}

export async function generatePack(
  brief: PlanBrief,
  opts: GenerateOptions = {},
): Promise<TeacherPack> {
  const descriptors = descriptorsFor(brief.acaraCodes);
  const payload = { ...brief, descriptors };

  const steps: GenProgress[] = [
    { stage: "lesson", label: "Lesson plans & unit overview", status: "pending" },
    { stage: "worksheet", label: "Worksheets & answer keys", status: "pending" },
    {
      stage: "slides",
      label: "Slide deck",
      status: brief.includeSlides ? "pending" : "skipped",
    },
    {
      stage: "assessment",
      label: "Assessment pack",
      status: brief.includeAssessment ? "pending" : "skipped",
    },
    {
      stage: "interactives",
      label: "Interactive activities",
      status: brief.includeInteractives ? "pending" : "skipped",
    },
  ];
  const report = () => opts.onProgress?.([...steps]);
  report();

  const setStatus = (stage: GenStage, status: GenProgress["status"], detail?: string) => {
    const s = steps.find((x) => x.stage === stage);
    if (s) { s.status = status; if (detail) s.detail = detail; }
    report();
  };

  const pack: TeacherPack = {
    meta: {
      acara_codes: brief.acaraCodes,
      subject: brief.subject,
      year_levels: brief.yearLevels,
      topic: brief.topic,
      pedagogy: brief.pedagogy,
      generated_at: new Date().toISOString(),
    },
    lesson_plans: [],
    worksheets: [],
  };

  // 1 — Lesson plans (required)
  setStatus("lesson", "running");
  try {
    const res = await invoke<{ unit_overview: UnitOverview | null; lesson_plans: LessonPlan[] }>(
      "generate-lesson", payload,
    );
    pack.lesson_plans = res.lesson_plans || [];
    if (res.unit_overview) pack.unit_overview = res.unit_overview;
    setStatus("lesson", "ok");
  } catch (e) {
    setStatus("lesson", "error", (e as Error).message);
    throw e; // lesson plan is the backbone; abort if it fails
  }

  // 2 — Worksheets (required)
  setStatus("worksheet", "running");
  try {
    const res = await invoke<{ worksheets: Worksheet[] }>("generate-worksheet", payload);
    pack.worksheets = res.worksheets || [];
    setStatus("worksheet", "ok");
  } catch (e) {
    setStatus("worksheet", "error", (e as Error).message);
    // non-fatal — continue with empty worksheets
  }

  // 3 — Slides (optional)
  if (brief.includeSlides) {
    setStatus("slides", "running");
    try {
      const res = await invoke<{ slide_deck: SlideDeck }>("generate-slides", payload);
      pack.slide_deck = res.slide_deck;
      setStatus("slides", "ok");
    } catch (e) {
      setStatus("slides", "error", (e as Error).message);
    }
  }

  // 4 — Assessment (optional)
  if (brief.includeAssessment) {
    setStatus("assessment", "running");
    try {
      const res = await invoke<{ assessment: Assessment }>("generate-assessment", payload);
      pack.assessment = res.assessment;
      setStatus("assessment", "ok");
    } catch (e) {
      setStatus("assessment", "error", (e as Error).message);
    }
  }

  // 5 — Interactive activities (optional)
  if (brief.includeInteractives) {
    setStatus("interactives", "running");
    try {
      const res = await invoke<{ interactives: InteractiveActivity[] }>("generate-interactives", {
        ...payload, interactiveTypes: brief.interactiveTypes,
      });
      pack.interactives = res.interactives;
      setStatus("interactives", "ok");
    } catch (e) {
      setStatus("interactives", "error", (e as Error).message);
    }
  }

  return pack;
}

// ──────────────────────────────────────────────────────────────────────────
// regenerateSection — rewrites ONE part of a lesson via the regenerate-section
// edge function, without touching the rest of the pack. Returns the new section
// JSON (same shape as what you passed in).
// ──────────────────────────────────────────────────────────────────────────
export type SectionKind =
  | "phase" | "intentions" | "success_criteria"
  | "homework" | "extension" | "support" | "practical";

export type SectionTweak =
  | "rewrite" | "easier" | "harder" | "fun"
  | "practical" | "inquiry" | "explicit" | "shorter" | "longer";

export interface SectionContext {
  subject?: string;
  yearLevel?: string;
  topic?: string;
  pedagogy?: string;
  lessonTitle?: string;
  duration_minutes?: number;
}

export async function regenerateSection<T>(args: {
  kind: SectionKind;
  tweak: SectionTweak;
  section: T;
  context?: SectionContext;
}): Promise<T> {
  const res = await invoke<{ section: T }>("regenerate-section", args);
  return res.section;
}
