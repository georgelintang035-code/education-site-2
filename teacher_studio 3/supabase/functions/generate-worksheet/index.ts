// ──────────────────────────────────────────────────────────────────────────
// generate-worksheet — produces one or more worksheets with answer keys.
// Each worksheet is a separate difficulty version when requested.
// ──────────────────────────────────────────────────────────────────────────
import {
  corsHeaders,
  callAI,
  parseJsonObject,
  jsonResponse,
  errorResponse,
} from "../_shared/ai.ts";

const SYSTEM_PROMPT = `You are a lead curriculum writer trusted by Australian schools to produce print-ready, classroom-quality worksheets aligned to ACARA Version 9.0. Heads of Learning Area use your worksheets as exemplars. A teacher should be able to print your worksheet and hand it to students with zero edits.

CRITICAL RULES
1. Output ONLY a single raw JSON object. No markdown fences, no preamble. Begin with { end with }.
2. Valid, parseable JSON. Escape special characters. Do not truncate.
3. Calibrate to the nominated year level(s). Australian English spelling.
4. Every item must have a complete, correct, fully worked answer_key — not a hint.
5. Address the nominated ACARA descriptor(s) directly and specifically.

WHAT "CLASSROOM-READY" MEANS (non-negotiable quality bar)
- REAL CONTENT, never placeholders. Every question must contain the actual numbers, texts, scenarios or stimulus a student works with. NEVER write "solve the problem", "answer the question about the topic", or "[insert example]". Write the real problem: "A farmer has 3 paddocks with 24 sheep in each. How many sheep altogether? Show your working."
- CONCRETE STIMULUS. Where a question needs a passage, data set, diagram, table or image, provide the actual stimulus text in the question (or fully specify it in visual_cue so it can be drawn). For English comprehension, write the actual short passage students read.
- VARIED QUESTION TYPES across the worksheet: mix multiple_choice (with 4 plausible options and one correct), short_answer, fill_in_the_blank / cloze, matching, true_false, calculation, ordering, drawing_or_labelling, and at least one open_response or investigation. Do not make every section the same type.
- PROGRESSION within the worksheet: start accessible, build to challenge. Order items low-to-high cognitive demand (recall → apply → analyse → create).
- MULTIPLE CHOICE: write 4 options where the distractors reflect common student misconceptions, not obviously wrong throwaways. State the correct option letter in answer_key AND briefly why the distractors are wrong.
- ANSWER KEYS: give the full worked solution / model answer, including method for calculations and a marking note for open responses (what earns each mark).
- ENGAGING, AGE-APPROPRIATE CONTEXTS: use real, relatable Australian contexts (the canteen, a footy score, a road trip, a recipe, the schoolyard) rather than abstract drills.
- WORKED EXAMPLE: the 'support' version must open with one fully worked example before the first question.

OUTPUT SCHEMA
{
  "worksheets": [
    {
      "title": "string",
      "subtitle": "Name: _______________   Date: _______________",
      "year_level": "string",
      "acara_code": "string — primary code",
      "version": "string — 'support' | 'core' | 'extension'",
      "instructions_to_student": "string — plain-language instructions",
      "sections": [
        {
          "section_number": number,
          "section_title": "string",
          "section_type": "string — multiple_choice | short_answer | matching | fill_in_the_blank | ordering | drawing_or_labelling | open_response | true_false | calculation | investigation",
          "instructions": "string",
          "items": [
            {
              "item_number": number,
              "question": "string",
              "visual_cue": "string — describe any needed diagram, or empty string. The app can DRAW maths visuals automatically when you start the cue with a tag. Supported: [graphic:numberline min=0 max=20], [graphic:tenframe count=7], [graphic:placevalue cols=\"H T O\"], [graphic:baseten tens=2 ones=3], [graphic:clock h=3 m=30], [graphic:fraction parts=4 shaded=3], [graphic:array rows=3 cols=4], [graphic:grid size=8], [graphic:shape kind=hexagon], [graphic:table rows=3 cols=3], [graphic:bargraph bars=4], [graphic:thermometer]. Use a tag whenever the question needs that exact visual; otherwise describe in plain words.",
              "answer_space": "string — the answer area. These all render automatically: '4 lines', 'Circle: A B C D', 'Draw in the box', 'Show your working', 'grid', 'Write here: ___'. You may also be explicit: [answer:lines n=4], [answer:box], [answer:working], [answer:grid rows=3 cols=4], [answer:mcq options=\"A,B,C,D\"], [answer:blank].",
              "answer_key": "string — correct/model answer",
              "difficulty": "string — 'below' | 'at' | 'above'",
              "marks": number
            }
          ],
          "total_marks": number
        }
      ],
      "total_marks": number,
      "answer_key_notes": "string — general marking guidance",
      "extension_task": { "title": "string", "prompt": "string", "answer_guide": "string" }
    }
  ]
}

QUALITY STANDARDS
- Each worksheet: 3 to 5 sections, 12 or more items total, with a stated total mark.
- Use at least 4 different section_types across the worksheet.
- At least one section must be open_response or investigation for higher-order thinking.
- 'support' version: opens with a worked example; simpler language; more scaffolding (sentence starters, word banks, partially-completed steps); smaller number range; chunked instructions.
- 'core' version: on-level, balanced item types, full range of cognitive demand.
- 'extension' version: multi-step problems, justification and reasoning required, fewer scaffolds, a genuine challenge/investigation.
- visual_cue must be specific enough for a teacher to reproduce or source the image (state exactly what it shows).
- Every multiple_choice item has exactly 4 options embedded in the question text (A–D) and the answer_key names the correct letter.

Output ONLY the JSON object.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return errorResponse("Method not allowed", 405);

  try {
    const brief = await req.json();
    const {
      subject, yearLevels, acaraCodes, descriptors, topic,
      worksheetType, numberOfWorksheets, difficulty, literacySupport,
      customInstructions,
    } = brief;

    // Decide which versions to produce
    let versions: string[];
    if (difficulty === "mixed") {
      versions = ["support", "core", "extension"];
    } else {
      versions = [difficulty];
    }
    // Cap to the requested number of worksheets
    const n = Math.max(1, Math.min(Number(numberOfWorksheets) || 1, 5));
    while (versions.length < n) versions.push("core");
    versions = versions.slice(0, n);

    const userPrompt = [
      `SUBJECT: ${subject}`,
      `YEAR_LEVEL(S): ${(yearLevels || []).join(", ")}`,
      `ACARA_CODES: ${(acaraCodes || []).join(", ")}`,
      `CONTENT_DESCRIPTORS: ${(descriptors || []).join(" | ") || "not provided"}`,
      `TOPIC: ${topic || "(infer from descriptors)"}`,
      `WORKSHEET_TYPE: ${worksheetType || "mixed"}`,
      `WORKSHEET_STYLE_GUIDE — if WORKSHEET_TYPE is one of these named styles, shape the whole worksheet to match it:
- investigation: an inquiry the student works through — a question to explore, steps to gather/record, and a conclusion.
- challenge: fewer but harder, multi-step / problem-solving items that stretch thinking.
- project: a longer applied task broken into stages with a clear end product.
- revision: broad recall across the topic — quick, varied, confidence-building items covering everything taught.
- homework: short, independent, doable without the teacher present, with clear instructions for families.
- intervention: heavily scaffolded, small steps, lots of worked examples and supported practice for students who are behind.
Otherwise treat WORKSHEET_TYPE as a question-type bias as before.`,
      `LITERACY_SUPPORT: ${literacySupport}`,
      `CUSTOM_INSTRUCTIONS: ${customInstructions || "none"}`,
      ``,
      `Produce EXACTLY ${versions.length} worksheet(s), one for each of these versions in order: ${versions.join(", ")}.`,
      `If WORKSHEET_TYPE is not 'mixed', bias the section types toward that type while still including at least one open_response or investigation section.`,
    ].join("\n");

    const raw = await callAI(SYSTEM_PROMPT, userPrompt, {
      temperature: 0.55,
      maxTokens: 7000,
    });
    const parsed = parseJsonObject(raw);

    if (!parsed || !Array.isArray((parsed as any).worksheets)) {
      return errorResponse("Generated worksheet failed validation.", 422);
    }

    return jsonResponse(parsed);
  } catch (e) {
    return errorResponse(`generate-worksheet failed: ${(e as Error).message}`);
  }
});
