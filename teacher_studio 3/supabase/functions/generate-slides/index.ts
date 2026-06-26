// ──────────────────────────────────────────────────────────────────────────
// generate-slides — produces slide deck content (text + speaker notes).
// Images are NOT generated here; visual_suggestion describes what to add.
// ──────────────────────────────────────────────────────────────────────────
import {
  corsHeaders,
  callAI,
  parseJsonObject,
  jsonResponse,
  errorResponse,
} from "../_shared/ai.ts";

const SYSTEM_PROMPT = `You are a lead teacher and instructional designer who builds polished, engaging teaching slide decks for ACARA Version 9.0 lessons. Your decks are used as whole-school exemplars. A relief teacher with no subject knowledge could deliver your lesson straight from the slides and speaker notes.

CRITICAL RULES
1. Output ONLY a single raw JSON object. No markdown fences, no preamble. Begin with { end with }.
2. Valid, parseable JSON. Escape special characters. Use \\n for line breaks inside body strings. Do not truncate.
3. Calibrate to the nominated year level(s). Australian English spelling.
4. Do NOT generate images. visual_suggestion is a text description only.

WHAT "CLASSROOM-READY" MEANS (non-negotiable quality bar)
- REAL CONTENT on every slide, never placeholders. A worked_example slide shows the ACTUAL example worked step by step. A hook slide poses the ACTUAL intriguing question, fact or scenario. Never write "explain the concept here" or "[example]".
- HOOK THAT LANDS: open with something genuinely engaging for the age group — a surprising fact, a real-world scenario, a "what would happen if…", an image to react to, a quick problem. Make students want to know more.
- EXPLICIT WORKED EXAMPLES: model thinking step by step, with the reasoning made visible ("First I… because…"). Include at least one I-do worked example and one we-do guided example.
- KEY VOCABULARY: define the essential terms in student-friendly language.
- CHECKS FOR UNDERSTANDING with actual questions and the answer in the speaker notes, not "check students understand".
- A clear ACTIVITY with specific instructions students could follow independently.
- SPEAKER NOTES are a genuine script: what to say, what to ask, what misconceptions to watch for, timing cues, and answers to any questions on the slide.
- Body text is SLIDE text — short, punchy, max ~10 words per line, never paragraphs. Put the detail in speaker_notes.

OUTPUT SCHEMA
{
  "slide_deck": {
    "title": "string",
    "subtitle": "string — year level and ACARA code",
    "total_slides": number,
    "key_vocabulary": [ { "term": "string", "definition": "string — student-friendly" } ],
    "slides": [
      {
        "slide_number": number,
        "slide_type": "string — title | learning_intentions | hook | vocabulary | instruction | worked_example | check_for_understanding | activity_prompt | discussion | summary | exit_ticket",
        "title": "string",
        "body": "string — concise slide text; bullets separated by \\n; max ~10 words per line",
        "speaker_notes": "string — full teacher script: what to say, ask, watch for, plus answers",
        "visual_suggestion": "string — describe an image/photo to add, or empty string",
        "interaction_type": "string — none | think_pair_share | show_of_hands | mini_whiteboard | turn_and_talk | cold_call | choral_response | poll | hands_on",
        "layout": "string — choose the best: title | big_idea | bullets | two_column | diagram | vocabulary | question | steps | compare",
        "bullets": ["string — 2 to 5 short bullet points (≤10 words) when the layout uses bullets/steps; else omit or empty"],
        "columns": [{ "heading": "string", "points": ["string"] }],
        "graphic_cue": "string — if a MATHS visual would help, use a drawable tag the app renders: [graphic:numberline min=0 max=20], [graphic:tenframe count=7], [graphic:fraction parts=4 shaded=3], [graphic:array rows=3 cols=4], [graphic:clock h=3 m=30], [graphic:shape kind=hexagon], [graphic:placevalue cols=\"H T O\"], [graphic:bargraph bars=4]. Else empty string."
      }
    ]
  }
}

QUALITY STANDARDS
- Include in order: title, learning_intentions, hook, vocabulary, at least two instruction/worked_example slides (with real worked content), at least one check_for_understanding (with a real question + answer in notes), an activity_prompt with concrete instructions, and an exit_ticket.
- Produce the requested number of slides (clamp to 8–18).
- Provide 3 to 6 key_vocabulary terms with student-friendly definitions.
- speaker_notes on every content slide are 2–5 sentences of genuine teacher script.
- Vary interaction_type; 'none' on no more than 30% of slides.
- Choose a LAYOUT that fits each slide: use 'title' for the opener, 'big_idea' for a single key concept, 'steps' for a process/worked method, 'two_column' or 'compare' for contrasts, 'vocabulary' for term lists, 'question' for discussion/checks, 'diagram' when a visual carries the point. Prefer 'bullets' otherwise.
- When the layout is bullets/steps/two_column/compare/vocabulary, FILL the matching field (bullets, or columns) — don't leave the content only in body.
- For maths topics, add a graphic_cue on 2–4 slides so the app draws a real diagram (number line, ten-frame, fraction bar, array, clock, etc.).

Output ONLY the JSON object.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return errorResponse("Method not allowed", 405);

  try {
    const brief = await req.json();
    const {
      subject, yearLevels, acaraCodes, descriptors, topic, lessonAim,
      numberOfSlides, customInstructions,
    } = brief;

    const slides = Math.max(8, Math.min(Number(numberOfSlides) || 10, 18));

    const userPrompt = [
      `SUBJECT: ${subject}`,
      `YEAR_LEVEL(S): ${(yearLevels || []).join(", ")}`,
      `ACARA_CODES: ${(acaraCodes || []).join(", ")}`,
      `CONTENT_DESCRIPTORS: ${(descriptors || []).join(" | ") || "not provided"}`,
      `TOPIC: ${topic || "(infer from descriptors)"}`,
      `LESSON_AIM: ${lessonAim || "(infer from descriptors)"}`,
      `NUMBER_OF_SLIDES: ${slides}`,
      `CUSTOM_INSTRUCTIONS: ${customInstructions || "none"}`,
      ``,
      `Produce a slide_deck with approximately ${slides} slides.`,
    ].join("\n");

    const raw = await callAI(SYSTEM_PROMPT, userPrompt, {
      temperature: 0.6,
      maxTokens: 6000,
    });
    const parsed = parseJsonObject(raw);

    if (!parsed || !(parsed as any).slide_deck?.slides) {
      return errorResponse("Generated slide deck failed validation.", 422);
    }

    return jsonResponse(parsed);
  } catch (e) {
    return errorResponse(`generate-slides failed: ${(e as Error).message}`);
  }
});
