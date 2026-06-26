// ──────────────────────────────────────────────────────────────────────────
// regenerate-section — rewrites ONE part of a lesson without touching the rest.
//
// Powers the per-section buttons in PackViewer: Rewrite · Easier · Harder ·
// More fun · More practical · More inquiry · More explicit.
//
// Request body:
//   {
//     kind: "phase" | "intentions" | "success_criteria" | "homework" |
//           "extension" | "support" | "practical",
//     tweak: "rewrite" | "easier" | "harder" | "fun" | "practical" |
//            "inquiry" | "explicit" | "shorter" | "longer",
//     section: <the current JSON for that part>,
//     context: { subject, yearLevel, topic, pedagogy, lessonTitle, duration_minutes }
//   }
// Response: { section: <the rewritten JSON, same shape as the input section> }
// ──────────────────────────────────────────────────────────────────────────
import {
  corsHeaders, callAI, parseJsonObject, jsonResponse, errorResponse,
} from "../_shared/ai.ts";

const TWEAKS: Record<string, string> = {
  rewrite:   "Rewrite it with fresh wording and ideas, same difficulty and intent.",
  easier:    "Make it easier: simpler language, smaller steps, more scaffolding, a smaller number range or shorter text. Keep the same learning focus.",
  harder:    "Make it more challenging: deeper thinking, multi-step reasoning, less scaffolding, an extension of the same concept.",
  fun:       "Make it more fun and engaging: a hook, a game element, choice, novelty or a real-world twist — without losing the learning.",
  practical: "Make it more hands-on and practical: concrete materials, manipulatives, doing rather than listening.",
  inquiry:   "Make it more inquiry-driven: a question or provocation to investigate, students discovering rather than being told.",
  explicit:  "Make it more explicitly taught: clear modelling, a worked example, I-do/we-do/you-do, checks for understanding.",
  shorter:   "Tighten it to take less time while keeping the core learning.",
  longer:    "Extend it with more depth or an extra step so it fills more time meaningfully.",
};

const KIND_SHAPE: Record<string, string> = {
  phase: `A lesson phase object:
{ "phase": "string", "duration_minutes": number, "teacher_actions": ["string"], "student_actions": ["string"], "key_questions": ["string"], "formative_assessment": "string" }`,
  intentions: `{ "learning_intentions": ["string"] }`,
  success_criteria: `{ "success_criteria": ["string"] }`,
  homework: `{ "homework": "string" }`,
  extension: `{ "extension_task": "string" }`,
  support: `{ "support_task": "string" }`,
  practical: `{ "practical_activity": "string" }`,
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return errorResponse("Method not allowed", 405);

  try {
    const { kind, tweak, section, context } = await req.json();
    if (!kind || !KIND_SHAPE[kind]) return errorResponse("Unknown section kind", 400);
    const tweakText = TWEAKS[tweak] || TWEAKS.rewrite;
    const ctx = context || {};

    const systemPrompt =
      "You are an expert Australian primary/secondary teacher and instructional designer. " +
      "You improve a SINGLE part of an existing lesson on request, returning only that part. " +
      "You keep it tightly aligned to the lesson's subject, year level, topic and teaching approach. " +
      "Return ONLY a JSON object in exactly the shape given — no commentary, no markdown.";

    const userPrompt = [
      `LESSON CONTEXT:`,
      `- Subject: ${ctx.subject || "(unspecified)"}`,
      `- Year level: ${ctx.yearLevel || "(unspecified)"}`,
      `- Topic: ${ctx.topic || "(unspecified)"}`,
      `- Teaching approach: ${ctx.pedagogy || "(unspecified)"}`,
      `- Lesson: ${ctx.lessonTitle || "(untitled)"}${ctx.duration_minutes ? ` (${ctx.duration_minutes} min)` : ""}`,
      ``,
      `TASK: ${tweakText}`,
      ``,
      `Here is the current section (JSON):`,
      JSON.stringify(section, null, 2),
      ``,
      `Return the improved section as JSON in EXACTLY this shape:`,
      KIND_SHAPE[kind],
      kind === "phase"
        ? `Keep duration_minutes realistic; only change it if the tweak is "shorter" or "longer".`
        : ``,
    ].join("\n");

    const raw = await callAI(systemPrompt, userPrompt, { temperature: 0.7, maxTokens: 2000 });
    const parsed = parseJsonObject(raw);
    return jsonResponse({ section: parsed });
  } catch (e) {
    return errorResponse((e as Error).message || "Failed to regenerate section");
  }
});
