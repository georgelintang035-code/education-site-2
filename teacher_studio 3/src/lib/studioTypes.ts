// ──────────────────────────────────────────────────────────────────────────
// Teacher Studio — shared TypeScript types
// These describe the strict JSON shapes returned by the four edge functions.
// Keep these in sync with the schemas in supabase/functions/_shared/schemas.ts
// ──────────────────────────────────────────────────────────────────────────

export type YearLevel =
  | "Foundation" | "Year 1" | "Year 2" | "Year 3" | "Year 4" | "Year 5"
  | "Year 6" | "Year 7" | "Year 8" | "Year 9" | "Year 10";

export type Subject = string; // free-form to support any subject per framework

export type Framework = "acara" | "pyp" | "myp" | "none";

export type DifficultyLevel = "support" | "core" | "extension" | "mixed";
export type DifferentiationLevel = "light" | "standard" | "high";
export type LiteracySupport = "none" | "some" | "high" | "eald";

// ── The planning brief the teacher fills in (Plan stage) ──
export interface PlanBrief {
  framework: Framework;          // acara | pyp | myp | none
  subject: Subject;
  yearLevels: string[];          // supports mixed year levels
  acaraCodes: string[];          // one or more selected standards (ACARA only)
  topic: string;                 // free-text topic / focus
  lessonAim: string;             // free-text aim (voice-friendly)
  customInstructions: string;    // any extra teacher instructions
  locale: string;                // e.g. "Australian English"

  // PYP fields (when framework === 'pyp')
  pypTheme?: string;
  pypConcepts?: string[];
  // MYP fields (when framework === 'myp')
  mypGroup?: string;
  mypKeyConcept?: string;
  mypGlobalContext?: string;

  numberOfLessons: number;       // 1–10
  lessonLengthMinutes: number;   // e.g. 45, 60
  unitTimeframe: string;         // e.g. "2 weeks", "1 term"

  difficulty: DifficultyLevel;
  differentiation: DifferentiationLevel;
  literacySupport: LiteracySupport;

  worksheetType: string;         // "mixed" | "multiple_choice" | "investigation" | ...
  numberOfWorksheets: number;    // 1–5

  includeSlides: boolean;
  numberOfSlides: number;        // 8–18

  includeAssessment: boolean;
  includeHomework: boolean;
  includeExtension: boolean;
  includeSupport: boolean;
  includePractical: boolean;     // hands-on activities
  includeInteractives: boolean;  // playable digital activities
  interactiveTypes: string[];    // which interactive types to generate (empty = all)

  // Teaching approach / pedagogy — this LEADS the lesson design
  pedagogy:
    | "explicit" | "inquiry" | "play" | "stations" | "project" | "flipped"
    | "experiments" | "games" | "discussion" | "movement" | "problem_solving"
    | "storytelling" | "investigation";

  // Named teaching strategies to build the lesson around (Activity library).
  // e.g. ["think_pair_share","gallery_walk","jigsaw"]. Empty = let AI choose.
  activities: string[];

  // Engagement level (slider): how lively the lesson should feel.
  engagement: "calm" | "standard" | "active" | "high" | "game";

  // Student profile(s) the lesson should adapt for.
  // e.g. ["high_ability","eald","adhd"]. Empty = general mixed class.
  studentProfiles: string[];

  // Which assessment tools to include
  assessmentTools: {
    rubric: boolean;
    success_criteria: boolean;
    exit_ticket: boolean;
    formative: boolean;
    summative: boolean;
    quiz: boolean;
    self: boolean;
    peer: boolean;
    observation: boolean;
    portfolio: boolean;
  };
  rubricStyle: "wt_at_above" | "ae" | "four_point" | "holistic";

  // Range of differentiation supports to generate
  differentiationOptions: {
    support: boolean;
    core: boolean;
    extension: boolean;
    eald: boolean;
    reading_level: boolean;
    visual_low_text: boolean;
    iep_notes: boolean;
    early_finishers: boolean;
    grouping: boolean;
  };
}

// ── Material ──
export interface Material {
  item: string;
  quantity: string;
  notes: string;
}

// ── Lesson plan ──
export interface LessonPhase {
  phase: string;
  duration_minutes: number;
  teacher_actions: string[];
  student_actions: string[];
  key_questions: string[];
  formative_assessment: string;
}

export interface Differentiation {
  below: string[];
  at: string[];
  above: string[];
  eald: string[];
}

export interface UnitOverview {
  unit_title: string;
  rationale: string;
  duration: string;
  big_ideas: string[];
  lesson_sequence: { lesson_number: number; focus: string; outcome: string }[];
  unit_assessment: string;
}

export interface SuggestedResource {
  type: "video" | "website" | "book" | "equipment" | "printable" | "song" | "app";
  title: string;
  detail: string;        // what it is / why use it / how to find it
}
export interface LessonPlan {
  title: string;
  duration_minutes: number;
  year_level: string;
  learning_intentions: string[];
  success_criteria: string[];
  materials: Material[];
  lesson_structure: LessonPhase[];
  differentiation: Differentiation;
  homework: string;
  extension_task: string;
  support_task: string;
  practical_activity: string;
  teacher_notes: string;
  safety_considerations: string;
  suggested_resources?: SuggestedResource[];   // videos, sites, books, equipment…
  starter_options?: string[];                   // 3+ alternative starter activities
  exit_ticket?: string;                         // quick check matched to the objective

  // Richer wording variants (optional — render when present)
  learning_intention_variants?: {
    foundation: string;   // simpler wording for younger / lower year
    standard: string;     // on-level wording
    extended: string;     // stretched wording for older / higher year
  };
  success_criteria_versions?: {
    student: string[];    // student-friendly "I can…"
    teacher: string[];    // teacher / observable evidence wording
    assessment: string[]; // assessment-aligned, mark-ready wording
  };
}

// ── Worksheet ──
export interface WorksheetItem {
  item_number: number;
  question: string;
  visual_cue: string;
  answer_space: string;
  answer_key: string;
  difficulty: "below" | "at" | "above";
  marks: number;
}

export interface WorksheetSection {
  section_number: number;
  section_title: string;
  section_type: string;
  instructions: string;
  items: WorksheetItem[];
  total_marks: number;
}

export interface Worksheet {
  title: string;
  subtitle: string;
  year_level: string;
  acara_code: string;
  instructions_to_student: string;
  version: "support" | "core" | "extension";
  sections: WorksheetSection[];
  total_marks: number;
  answer_key_notes: string;
  extension_task: { title: string; prompt: string; answer_guide: string };
}

// ── Slides ──
export interface Slide {
  slide_number: number;
  slide_type: string;
  title: string;
  body: string;
  speaker_notes: string;
  visual_suggestion: string;
  interaction_type: string;
  // Design fields (optional — render richly when present)
  layout?: "title" | "big_idea" | "bullets" | "two_column" | "diagram" | "vocabulary" | "question" | "image_focus" | "steps" | "compare";
  bullets?: string[];                 // for bullets / steps / column layouts
  columns?: { heading: string; points: string[] }[];  // two_column / compare
  graphic_cue?: string;               // a EduGraphic-style cue to draw (e.g. "[graphic:numberline min=0 max=20]")
  accent?: string;                    // optional accent colour hint
}

export interface SlideDeck {
  title: string;
  subtitle: string;
  total_slides: number;
  key_vocabulary?: { term: string; definition: string }[];
  slides: Slide[];
}

// ── Assessment ──
export interface RubricCriterion {
  criterion: string;
  below: string;
  at: string;
  above: string;
  weighting: string;
}

export interface Assessment {
  learning_intentions: string[];
  success_criteria: string[];
  rubric: RubricCriterion[];
  rubric_style?: string;
  exit_ticket: { prompt: string; look_for: string };
  formative_checks: string[];
  summative_task: { title: string; description: string; marking_guide: string };
  self_assessment: string[];
  observation_checklist: string[];
  quiz?: { question: string; answer: string }[];
  peer_assessment?: string[];
  portfolio_checklist?: string[];
}

// ── The complete generated pack ──
// ── Interactive activities (student-facing, playable in the browser) ──
export type InteractiveType =
  | "matching"      // match pairs (term ↔ definition)
  | "sorting"       // drag items into the right category
  | "sequencing"    // put steps/events in order
  | "quiz"          // multiple-choice with instant feedback
  | "flashcards"    // flip cards for memory/retrieval
  | "fill_blank";   // type/choose the missing word

export interface InteractiveActivity {
  id: string;
  type: InteractiveType;
  title: string;
  instructions: string;
  acara_code?: string;
  // Type-specific payloads (only the relevant one is populated):
  pairs?: { left: string; right: string }[];                 // matching
  categories?: { name: string; items: string[] }[];          // sorting
  sequence?: { step: string }[];                             // sequencing (correct order)
  questions?: {                                              // quiz
    question: string; options: string[]; correct_index: number; explanation?: string;
  }[];
  cards?: { front: string; back: string }[];                 // flashcards
  blanks?: { sentence: string; answer: string; options?: string[] }[]; // fill_blank
}

export interface TeacherPack {
  meta: {
    acara_codes: string[];
    subject: string;
    year_levels: string[];
    topic: string;
    pedagogy?: string;
    generated_at: string;
  };
  unit_overview?: UnitOverview;
  lesson_plans: LessonPlan[];
  worksheets: Worksheet[];
  slide_deck?: SlideDeck;
  assessment?: Assessment;
  interactives?: InteractiveActivity[];
}
