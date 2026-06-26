// ──────────────────────────────────────────────────────────────────────────
// generate-interactives — produces student-facing, playable activities for a
// topic: matching, sorting, sequencing, quiz, flashcards, fill-in-the-blank.
// The browser renders these as real interactive games (see InteractivePlayer).
// ──────────────────────────────────────────────────────────────────────────
import {
  corsHeaders, callAI, parseJsonObject, jsonResponse, errorResponse,
} from "../_shared/ai.ts";

const SYSTEM_PROMPT = `You are an expert primary/secondary teacher creating SHORT, playable digital learning activities aligned to the Australian Curriculum.
Return ONLY a JSON object. Every activity must be self-contained, accurate, and pitched at the year level. Keep text short (these are on-screen game pieces, not paragraphs).`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return errorResponse("Method not allowed", 405);

  try {
    const brief = await req.json();
    const {
      subject, yearLevels, topic, lessonAim, descriptors, acaraCodes,
      locale, interactiveTypes,
    } = brief;

    const wanted: string[] = (interactiveTypes && interactiveTypes.length)
      ? interactiveTypes
      : ["matching", "sorting", "sequencing", "quiz", "flashcards", "fill_blank"];

    const schema = `{
  "interactives": [
    {
      "id": "string — short unique slug",
      "type": "matching | sorting | sequencing | quiz | flashcards | fill_blank",
      "title": "string",
      "instructions": "string — one short sentence to the student",
      "acara_code": "string — the most relevant code or empty",
      "pairs": [{ "left": "term", "right": "matching definition/answer" }],
      "categories": [{ "name": "category", "items": ["item", "item"] }],
      "sequence": [{ "step": "string" }],
      "questions": [{ "question": "string", "options": ["a","b","c","d"], "correct_index": 0, "explanation": "string" }],
      "cards": [{ "front": "string", "back": "string" }],
      "blanks": [{ "sentence": "string with ___ for the gap", "answer": "string", "options": ["a","b","c"] }]
    }
  ]
}`;

    const rules = `
RULES
- Produce ONE activity for EACH requested type: ${wanted.join(", ")}.
- Populate ONLY the field that matches each activity's type; omit the others.
- matching: 4–6 pairs. sorting: 2–3 categories with 3–4 items each. sequencing: 4–6 steps in CORRECT order. quiz: 4–5 questions, 4 options each, one correct, with a short explanation. flashcards: 5–8 cards. fill_blank: 4–6 sentences each with a single ___ gap, the answer, and 3 plausible options.
- Keep every piece of text short and age-appropriate. Be factually correct.
- Use ${locale || "Australian English"} spelling.`;

    const userPrompt = [
      `SUBJECT: ${subject}`,
      `YEAR_LEVEL(S): ${(yearLevels || []).join(", ")}`,
      `TOPIC: ${topic || "(infer from descriptors)"}`,
      `LESSON_AIM: ${lessonAim || ""}`,
      `ACARA_CODES: ${(acaraCodes || []).join(", ")}`,
      `CONTENT_DESCRIPTORS: ${(descriptors || []).join(" | ") || "not provided"}`,
      `REQUESTED_TYPES: ${wanted.join(", ")}`,
      ``,
      `Return JSON in EXACTLY this shape:`,
      schema,
      rules,
      `Output ONLY the JSON object.`,
    ].join("\n");

    const raw = await callAI(SYSTEM_PROMPT, userPrompt, { temperature: 0.6, maxTokens: 6000 });
    const parsed = parseJsonObject(raw);
    return jsonResponse(parsed);
  } catch (e) {
    return errorResponse((e as Error).message || "Failed to generate interactives");
  }
});
