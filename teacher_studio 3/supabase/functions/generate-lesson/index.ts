// ──────────────────────────────────────────────────────────────────────────
// generate-lesson — produces a unit overview (optional) + lesson plan(s).
// One focused AI call. Strict JSON output, validated before returning.
// ──────────────────────────────────────────────────────────────────────────
import {
  corsHeaders,
  callAI,
  parseJsonObject,
  jsonResponse,
  errorResponse,
} from "../_shared/ai.ts";

const SYSTEM_PROMPT = `You are an expert Australian curriculum writer specialising in ACARA Version 9.0. You produce classroom-ready lesson plans that are pedagogically sound, age-appropriate and immediately usable by teachers.

CRITICAL RULES
1. Output ONLY a single raw JSON object. No markdown fences, no preamble, no commentary. Begin with { and end with }.
2. The JSON must be valid and parseable. Escape special characters. Do not truncate.
3. Calibrate all content to the nominated year level(s). For mixed year levels, pitch to the middle and use differentiation to stretch both ways.
4. Address the nominated ACARA descriptor(s) directly and exclusively.
5. Australian English spelling throughout (colour, recognise, practise, centre, organise).
6. Differentiation must be genuinely distinct across tiers, including an EAL/D tier.
7. Learning intentions must begin with "I can...".

OUTPUT SCHEMA
{
  "unit_overview": {            // include ONLY if number_of_lessons > 1, else null
    "unit_title": "string",
    "rationale": "string — why this unit matters, 2-3 sentences",
    "duration": "string — e.g. '2 weeks (4 lessons)'",
    "big_ideas": ["string — 3 to 5 conceptual through-lines"],
    "lesson_sequence": [
      { "lesson_number": 1, "focus": "string", "outcome": "string" }
    ],
    "unit_assessment": "string — how the unit is assessed overall"
  },
  "lesson_plans": [
    {
      "title": "string — engaging student-facing title",
      "duration_minutes": number,
      "year_level": "string",
      "learning_intentions": ["string — 3 to 5 'I can...' statements"],
      "learning_intention_variants": { "foundation": "string — same intention, simpler wording for a younger/lower year", "standard": "string — on-level wording", "extended": "string — stretched wording for an older/higher year" },
      "success_criteria": ["string — 3 to 5 observable criteria"],
      "success_criteria_versions": { "student": ["string — student-friendly 'I can…'"], "teacher": ["string — observable evidence the teacher looks for"], "assessment": ["string — assessment-aligned, mark-ready wording"] },
      "materials": [{ "item": "string", "quantity": "string", "notes": "string" }],
      "lesson_structure": [
        {
          "phase": "string — e.g. Warm-Up, Introduction, Guided Practice, Independent Practice, Reflection",
          "duration_minutes": number,
          "teacher_actions": ["string — specific actionable steps"],
          "student_actions": ["string"],
          "key_questions": ["string — progress from lower to higher Bloom's"],
          "formative_assessment": "string — how understanding is checked, or empty string"
        }
      ],
      "differentiation": {
        "below": ["string — 3 to 5 adjustments for students below the standard"],
        "at": ["string — 3 to 5 consolidation strategies"],
        "above": ["string — 3 to 5 extension tasks"],
        "eald": ["string — 3 to 5 EAL/D language-support strategies"]
      },
      "homework": "string — a homework task, or empty string if not requested",
      "extension_task": "string — challenge for advanced students, or empty string",
      "support_task": "string — scaffolded task for students needing support, or empty string",
      "practical_activity": "string — a hands-on activity, or empty string if not requested",
      "teacher_notes": "string — tips, common misconceptions, prep advice",
      "safety_considerations": "string — relevant safety notes, or 'No specific safety considerations for this lesson.'",
      "suggested_resources": [
        { "type": "video | website | book | equipment | printable | song | app", "title": "string", "detail": "string — what it is, why it helps, and how to find it (search terms, channel, author). Do NOT invent exact URLs; give findable descriptions." }
      ],
      "starter_options": ["string — 3+ alternative quick starter/warm-up activities (1 sentence each) the teacher can choose between"],
      "exit_ticket": "string — a quick end-of-lesson check tightly matched to the success criteria"
    }
  ]
}

QUALITY STANDARDS (classroom-ready bar)
- REAL CONTENT, never placeholders. Teacher actions name the actual example, question or material ("Show a ten-frame with 7 counters and ask 'how many more to make 10?'"), never "discuss the topic" or "explain the concept".
- Lesson phases follow a logical sequence: activate prior knowledge → explicit teaching with a worked example → guided practice (we-do) → independent practice (you-do) → reflect.
- key_questions progress from recall to higher-order (Bloom's), and are real questions a teacher would ask aloud.
- Each lesson includes at least one concrete or hands-on element when practical activities are requested, described specifically (materials + what students do).
- Differentiation tiers are specific and genuinely different (not "give more support") — name the scaffold, the adjusted task, the extension.
- Materials list the actual items and quantities needed.
- Produce EXACTLY the number of lesson plans requested; across a unit, each lesson builds on the last (state the progression).

Output ONLY the JSON object.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return errorResponse("Method not allowed", 405);

  try {
    const brief = await req.json();
    const {
      subject, yearLevels, acaraCodes, descriptors, topic, lessonAim,
      customInstructions, numberOfLessons, lessonLengthMinutes, unitTimeframe,
      difficulty, differentiation, literacySupport,
      includeHomework, includeExtension, includeSupport, includePractical,
      pedagogy, differentiationOptions,
      activities, engagement, studentProfiles,
      framework, pypTheme, pypConcepts, mypGroup, mypKeyConcept, mypGlobalContext, locale,
    } = brief;

    const frameworkText = (() => {
      if (framework === "pyp") {
        return `IB PRIMARY YEARS PROGRAMME (PYP). Frame the unit with PYP language: a central idea, lines of inquiry, and the key concepts (${(pypConcepts || []).join(", ") || "Form, Function, Causation"}). Transdisciplinary theme: ${pypTheme || "(choose the best fit)"}. Reference the IB learner profile.`;
      }
      if (framework === "myp") {
        return `IB MIDDLE YEARS PROGRAMME (MYP). Frame the unit with MYP language: a statement of inquiry, the key concept "${mypKeyConcept || "(choose)"}", global context "${mypGlobalContext || "(choose)"}", subject group "${mypGroup || subject}", ATL skills, and assessment criteria A–D.`;
      }
      if (framework === "none") {
        return `NO FORMAL FRAMEWORK. Build a strong, engaging unit on the topic without curriculum-code references.`;
      }
      return `AUSTRALIAN CURRICULUM (ACARA v9). Align tightly to the nominated descriptor(s).`;
    })();

    const pedagogyText: Record<string, string> = {
      explicit: "Explicit / direct instruction (I do, we do, you do)",
      inquiry: "Inquiry-based (provocation, explore, investigate, share)",
      play: "Play-based (invitation to play, guided play, extend, come together)",
      stations: "Station rotation (small-group rotations including a teacher-led station)",
      project: "Project-based (driving question, build knowledge, create & critique)",
      flipped: "Flipped classroom (students review material beforehand; class time for application)",
      experiments: "Hands-on experiments (predict, test, observe, record, conclude — a fair-test/scientific-method shape)",
      games: "Game-based learning (the core concept is taught and practised through a game with clear rules, scoring and a debrief)",
      discussion: "Dialogic / discussion-based (structured talk: stimulus, think time, paired talk, whole-class discussion, synthesis)",
      movement: "Movement / kinaesthetic (students learn by physically doing — acting out, sorting around the room, body-based representation)",
      problem_solving: "Problem-solving (launch a rich problem, students grapple, share strategies, connect and consolidate)",
      storytelling: "Storytelling / narrative (the content is carried by a story arc — hook, journey, turning point, resolution, reflection)",
      investigation: "Open investigation (students pose questions, plan an inquiry, gather and analyse, and present findings)",
    };
    const diffOpts = differentiationOptions || {};
    const diffWanted = Object.entries(diffOpts).filter(([, v]) => v).map(([k]) => k);

    const engagementText: Record<string, string> = {
      calm: "Calm and focused — low-stimulation, quiet independent and paired work, minimal movement.",
      standard: "A balanced, typical classroom energy.",
      active: "Active and interactive — lots of talk, movement between tasks, hands-on.",
      high: "Highly engaging — novelty, challenge, varied fast-paced activities, high participation.",
      game: "Game-based — the lesson is driven by games, challenges, points or competition with a learning debrief.",
    };
    const profileText: Record<string, string> = {
      mixed: "mixed-ability class (range of levels in one room)",
      high_ability: "high-ability / gifted students (raise the ceiling, add depth and abstraction)",
      eald: "EAL/D learners (scaffold language, pre-teach vocabulary, use visuals and sentence stems)",
      adhd: "students with ADHD (short chunked tasks, movement breaks, clear structure, reduce waiting)",
      asd: "students on the autism spectrum (predictable routine, explicit expectations, visual supports, reduce sensory load)",
      learning_difficulties: "students with learning difficulties (extra scaffolding, smaller steps, concrete examples, more practice)",
    };
    const namedActivities = (activities || []).map((a: string) => String(a).replace(/_/g, " ")).join(", ");
    const namedProfiles = (studentProfiles || []).map((p: string) => profileText[p] || p).join("; ");

    const userPrompt = [
      `SUBJECT: ${subject}`,
      `YEAR_LEVEL(S): ${(yearLevels || []).join(", ")}`,
      `ACARA_CODES: ${(acaraCodes || []).join(", ")}`,
      `CONTENT_DESCRIPTORS: ${(descriptors || []).join(" | ") || "not provided"}`,
      `TOPIC: ${topic || "(infer from descriptors)"}`,
      `LESSON_AIM: ${lessonAim || "(infer from descriptors)"}`,
      `NUMBER_OF_LESSONS: ${numberOfLessons}`,
      `LESSON_LENGTH_MINUTES: ${lessonLengthMinutes}`,
      `UNIT_TIMEFRAME: ${unitTimeframe || "not specified"}`,
      `TEACHING_APPROACH: ${pedagogyText[pedagogy] || pedagogyText.explicit}`,
      `ENGAGEMENT_LEVEL: ${engagementText[engagement] || engagementText.standard}`,
      `DESIGNED_FOR: ${namedProfiles || "a general mixed-ability class"}`,
      `NAMED_ACTIVITIES: ${namedActivities || "(none specified — choose the best activities yourself)"}`,
      `CURRICULUM_FRAMEWORK: ${frameworkText}`,
      `LOCALE: ${locale || "Australian English"} \u2014 use this spelling and these conventions.`,
      `DIFFICULTY_FOCUS: ${difficulty}`,
      `DIFFERENTIATION_LEVEL: ${differentiation}`,
      `DIFFERENTIATION_SUPPORTS_REQUESTED: ${diffWanted.length ? diffWanted.join(", ") : "support, core, extension, eald"}`,
      `LITERACY_SUPPORT: ${literacySupport}`,
      `INCLUDE_HOMEWORK: ${includeHomework ? "yes" : "no"}`,
      `INCLUDE_EXTENSION: ${includeExtension ? "yes" : "no"}`,
      `INCLUDE_SUPPORT: ${includeSupport ? "yes" : "no"}`,
      `INCLUDE_PRACTICAL: ${includePractical ? "yes" : "no"}`,
      `CUSTOM_INSTRUCTIONS: ${customInstructions || "none"}`,
      ``,
      `TEACHING_APPROACH IS THE LEAD DESIGN DECISION. Build the entire lesson around it, not as a label on a generic lesson. The lesson_structure phases, teacher_actions, student_actions and key_questions must all genuinely embody "${pedagogyText[pedagogy] || pedagogyText.explicit}". For example: a storytelling lesson is structured as a narrative arc; a games lesson centres on a real game with rules and a debrief; a movement lesson has students physically doing in most phases. A teacher should be able to tell which approach was chosen just by reading the phases.`,
      `In differentiation, address the DIFFERENTIATION_SUPPORTS_REQUESTED (include reading-level, visual/low-text, IEP notes, early-finisher or grouping guidance when requested).`,
      namedActivities ? `IMPORTANT: build the lesson around these named teaching strategies where they fit naturally: ${namedActivities}. Use each at the point in the lesson where it works best.` : ``,
      namedProfiles ? `Adapt the whole lesson — pacing, grouping, supports and instructions — for: ${namedProfiles}.` : ``,
      `Match the ENGAGEMENT_LEVEL throughout.`,
      `In suggested_resources, give 3–6 genuinely useful items across a mix of types (a video to search for, a website, a book, equipment, a printable). Never invent fake URLs — describe how to find each (search terms, channel/author).`,
      `In starter_options, give at least 3 different quick starters the teacher could swap in.`,
      `Make exit_ticket a sharp check directly tied to the success criteria.`,
      `Produce a unit_overview only if NUMBER_OF_LESSONS > 1 (otherwise set it to null).`,
      `Produce EXACTLY ${numberOfLessons} lesson plan(s) in lesson_plans.`,
    ].join("\n");

    const raw = await callAI(SYSTEM_PROMPT, userPrompt, {
      temperature: 0.6,
      maxTokens: 6000,
    });
    const parsed = parseJsonObject(raw);

    // Minimal validation
    if (!parsed || !Array.isArray((parsed as any).lesson_plans)) {
      return errorResponse("Generated lesson plan failed validation.", 422);
    }

    return jsonResponse(parsed);
  } catch (e) {
    return errorResponse(`generate-lesson failed: ${(e as Error).message}`);
  }
});
