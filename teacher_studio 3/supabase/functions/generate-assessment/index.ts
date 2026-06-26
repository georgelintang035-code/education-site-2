// ──────────────────────────────────────────────────────────────────────────
// generate-assessment — rubric, success criteria, exit ticket, formative
// checks, summative task, self-assessment and observation checklist.
// ──────────────────────────────────────────────────────────────────────────
import {
  corsHeaders,
  callAI,
  parseJsonObject,
  jsonResponse,
  errorResponse,
} from "../_shared/ai.ts";

const SYSTEM_PROMPT = `You are a lead assessment designer trusted by Australian schools to build moderation-ready assessment aligned to ACARA Version 9.0. Your rubrics are used across whole faculties for consistent marking. Everything you produce can be used in class without edits.

CRITICAL RULES
1. Output ONLY a single raw JSON object. No markdown fences, no preamble. Begin with { end with }.
2. Valid, parseable JSON. Escape special characters. Do not truncate.
3. Calibrate to the nominated year level(s). Australian English spelling.
4. Rubric tiers must be genuinely distinct, observable and specific to THIS content — not generic.

WHAT "CLASSROOM-READY" MEANS (non-negotiable quality bar)
- SPECIFIC, NOT GENERIC. Rubric descriptors must describe what the work actually looks like at each level for THIS descriptor. Bad: "Good understanding shown." Good: "Correctly partitions three-digit numbers and explains regrouping using place-value language."
- The DESCRIPTOR DESCRIBES THE WORK, not the student. Use observable evidence ("Identifies and corrects errors in…", "Uses evidence from the text to…").
- The SUMMATIVE TASK is a real, complete task a teacher could set: clear instructions to students, the actual prompt/scenario, what to produce, and conditions. Not "students complete a task on the topic."
- The MARKING GUIDE explains how marks are awarded against the rubric, with mark allocations.
- EXIT TICKET is a real question with the actual answer/look-for.
- FORMATIVE CHECKS are specific, quick, and usable mid-lesson (a real question, a specific observation).
- SELF-ASSESSMENT statements are student-friendly "I can…" reflections tied to the success criteria.
- OBSERVATION CHECKLIST items are specific, tickable behaviours.

OUTPUT SCHEMA
{
  "assessment": {
    "learning_intentions": ["string — 'I can...' statements"],
    "success_criteria": ["string — observable, student-friendly"],
    "rubric": [
      {
        "criterion": "string — what is being assessed",
        "below": "string — descriptor for working towards",
        "at": "string — descriptor for at standard",
        "above": "string — descriptor for above standard",
        "weighting": "string — e.g. '25%'"
      }
    ],
    "exit_ticket": { "prompt": "string", "look_for": "string — what a correct response shows" },
    "formative_checks": ["string — quick in-lesson checks"],
    "summative_task": {
      "title": "string",
      "description": "string — the task students complete",
      "marking_guide": "string — how to mark it"
    },
    "self_assessment": ["string — student self-assessment prompts/statements"],
    "observation_checklist": ["string — teacher observation look-fors"],
    "rubric_style": "string — the requested rubric style label",
    "quiz": [ { "question": "string", "answer": "string" } ],
    "peer_assessment": ["string — peer feedback prompts"],
    "portfolio_checklist": ["string — work-sample look-fors"]
  }
}

QUALITY STANDARDS
- 4 to 5 rubric criteria, each with genuinely distinct, content-specific below/at/above descriptors and a weighting that sums to 100%.
- success_criteria written as student-friendly "I can…" statements tied to the rubric.
- formative_checks: 3 to 5, each a specific question or observable check usable mid-lesson.
- summative_task: a complete, ready-to-set task with student instructions, the real prompt, and a marking_guide with mark allocations.
- exit_ticket: a real question plus what a correct answer shows.
- self_assessment: 3 to 5 "I can…" reflection statements.
- observation_checklist: 3 to 5 specific, tickable behaviours.

Output ONLY the JSON object.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return errorResponse("Method not allowed", 405);

  try {
    const brief = await req.json();
    const {
      subject, yearLevels, acaraCodes, descriptors, topic,
      difficulty, customInstructions, assessmentTools, rubricStyle,
    } = brief;

    // Which tools did the teacher ask for?
    const tools = assessmentTools || {
      rubric: true, success_criteria: true, exit_ticket: true, formative: true,
      summative: true, quiz: false, self: true, peer: false, observation: true, portfolio: false,
    };
    const wanted = Object.entries(tools).filter(([, v]) => v).map(([k]) => k);

    const rubricStyleText: Record<string, string> = {
      wt_at_above: "three columns labelled 'Working towards', 'At standard', 'Above'",
      ae: "A–E grade bands (map below=D–E, at=C, above=A–B)",
      four_point: "a 4-point scale (map below=1–2, at=3, above=4)",
      holistic: "holistic single-paragraph descriptors per level",
    };

    const userPrompt = [
      `SUBJECT: ${subject}`,
      `YEAR_LEVEL(S): ${(yearLevels || []).join(", ")}`,
      `ACARA_CODES: ${(acaraCodes || []).join(", ")}`,
      `CONTENT_DESCRIPTORS: ${(descriptors || []).join(" | ") || "not provided"}`,
      `TOPIC: ${topic || "(infer from descriptors)"}`,
      `DIFFICULTY_FOCUS: ${difficulty}`,
      `CUSTOM_INSTRUCTIONS: ${customInstructions || "none"}`,
      `RUBRIC_STYLE: ${rubricStyleText[rubricStyle] || rubricStyleText.wt_at_above}`,
      ``,
      `INCLUDE ONLY these assessment tools: ${wanted.join(", ")}.`,
      `For any tool NOT in that list, return an empty array or empty object for its field.`,
      `If 'quiz' is included, add a "quiz" array of { "question", "answer" } (6–8 items).`,
      `If 'peer' is included, add a "peer_assessment" array of student-friendly peer feedback prompts.`,
      `If 'portfolio' is included, add a "portfolio_checklist" array of work-sample look-fors.`,
      `Set "rubric_style" to the requested style label.`,
      `Produce the assessment object aligned to the descriptor(s).`,
    ].join("\n");

    const raw = await callAI(SYSTEM_PROMPT, userPrompt, {
      temperature: 0.5,
      maxTokens: 4000,
    });
    const parsed = parseJsonObject(raw);

    if (!parsed || !(parsed as any).assessment?.rubric) {
      return errorResponse("Generated assessment failed validation.", 422);
    }

    return jsonResponse(parsed);
  } catch (e) {
    return errorResponse(`generate-assessment failed: ${(e as Error).message}`);
  }
});
