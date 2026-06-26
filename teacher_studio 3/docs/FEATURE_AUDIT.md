# Teacher Studio — Feature Audit

Checked against your current code (not guesses). Each item is marked:

- ✅ **Done** — built and working in the code
- 🟡 **Partial** — the foundation exists but your "better than Chalkie" bar isn't fully met
- ❌ **Missing** — not built yet

A note up front: "Done" means *the code is written*. Almost everything still depends on the app being **deployed and connected** (Supabase + Gemini key) before any of it runs live — that's the step that needs Lovable credit or a developer, covered in the build plan.

---

## Part 1 — Your comparison table (Chalkie vs yours)

| Feature | Status | What's actually there / what's missing |
|---|---|---|
| **Lesson generation** (full sequence + rationale) | ✅ Done | Generates phased lessons (warm-up → explicit → guided → independent → reflect) with teacher actions, student actions, key questions and formative checks per phase. Unit overview adds a rationale. |
| **Unit planning** (full unit map) | 🟡 Partial | Unit overview with rationale, big ideas and a lesson sequence exists. The visual "map showing how every lesson connects" is text, not a diagram — needs a visual unit map. |
| **Slides** (designed, diagrams, icons, animations, editable layouts) | ✅ **Done (new — mostly)** | Slides now render as real **designed 16:9 slides** with layout variety (title, big idea, bullets, two-column, compare, steps, vocabulary, question, diagram) and **draw real maths diagrams** via the graphic engine. The PPTX export carries the structured content. Still to come: photographic images and slide *animations* (animations don't apply to static export anyway). |
| **Worksheets** (multiple styles) | ✅ **Done (new)** | Print-grade engine (real number lines, grids, clocks, answer zones) **plus** named styles now wired through: investigation, challenge, project, revision, homework, intervention — each reshapes the whole worksheet. |
| **Differentiation** (auto support/core/extension every activity) | ✅ Done | Every lesson generates below / at / above / EAL-D. Worksheets generate support/core/extension when set to "mixed". Options for IEP notes, reading level, grouping, early finishers all modelled. |
| **Curriculum** (colour-coded ACARA, 100% coverage tracking) | 🟡 Partial | Full ACARA v9 dataset is in and lessons link to codes. **Colour-coding per activity** and a **coverage tracker** (what % of the curriculum you've covered) are **not** built here — note: your *other* app (the assessment tool) does have coverage tracking. |
| **Success criteria** (student / teacher / assessment versions) | ✅ **Done (new)** | Lessons now generate three parallel versions — student "I can…", teacher observable-evidence, and assessment mark-ready — shown as tabs on each lesson. |
| **Learning intentions** (multiple wording options) | ✅ **Done (new)** | Each lesson generates simpler / on-level / stretch wordings, shown under a "wording options" toggle. |
| **Homework** (choice board, family activities, extension projects) | 🟡 Partial | A homework task is generated. The richer **choice board / family activities / extension projects** formats are not distinct yet. |
| **Starter activities** (20+ types) | ✅ **Done (new)** | Each lesson now generates 3+ alternative starters to choose between, and the activity library offers named starter strategies (See-Think-Wonder, Brain Dump, retrieval, etc.) to build around. |
| **Exit tickets** (auto-matched to objective) | ✅ Done | Exit tickets generate in the assessment pack, tied to success criteria/objective. |
| **Resources** (AI suggests videos, sites, books, equipment) | ✅ **Done (new)** | Each lesson now generates 3–6 suggested resources across types (video, website, book, equipment, printable, song, app) with findable descriptions instead of invented URLs. |
| **Editing** (edit one activity without affecting the rest) | 🟡 Partial | The whole pack is inline-editable by hand (click and type). But **per-section AI regeneration** ("rewrite just this") is not built — see Part 2 #5. |
| **Export** (Word, PPT, Google Docs/Slides, PDF, web) | 🟡 Partial (improved) | **PDF**, **PowerPoint**, **Word (.docx)** and an **interactive web (.html)** export are now done. **Google Docs/Slides** still need Google OAuth + their APIs (a deploy-time setup job, not faked). |
| **Images** (consistent curriculum diagrams, not random AI) | 🟡 Partial | The worksheet engine draws **consistent curriculum maths diagrams** (number lines, fractions, arrays, etc.) — which actually matches your "diagrams not random AI images" goal for maths. But there are **no images on slides** and no diagram coverage beyond maths. |

---

## Part 2 — Your "features Chalkie is missing" list

| # | Feature | Status | Notes |
|---|---|---|---|
| 1 | **Activity library** (pick named activities: Gallery Walk, Think-Pair-Share, Jigsaw…) | ✅ **Done (new)** | A grouped picker of 23 named strategies (discussion, collaborative, active/game, thinking/retrieval). The lesson is built around the ones you choose; leave blank and the AI decides. |
| 2 | **Engagement slider** (calm → game-based) | ✅ **Done (new)** | A 5-stop slider (Calm → Standard → Active → Highly engaging → Game-based) that shapes the lesson's energy. |
| 3 | **Lesson length slider** (15/30/45/60/90, rebuilds) | ✅ **Done (new)** | Now a slider with 15/30/45/60/90/120 presets feeding the generator. |
| 4 | **Student profile** (year, high-ability, EAL/D, ADHD, ASD, LD, mixed) | ✅ **Done (new)** | A multi-select (mixed, high-ability, EAL/D, ADHD, ASD, learning difficulties); the whole lesson adapts pacing, grouping and supports to whichever you pick. |
| 5 | **One-click regeneration** (rewrite / easier / harder / more fun per section) | ✅ **Done (new)** | Every lesson phase, plus learning intentions and success criteria, now has Rewrite · Easier · Harder · More fun · More practical · More inquiry · More explicit buttons that rewrite just that part via the `regenerate-section` edge function. |
| 6 | **Built-in timing** (per-phase minutes totalling the lesson) | ✅ **Done (now shown)** | Each phase has minutes; the lesson now displays a running total and flags when it doesn't match the set lesson length. |
| 7 | **Materials list** (auto-generated) | ✅ Done | Every lesson generates a materials list with item, quantity and notes. |
| 8 | **Interactive activities** (drag-drop, matching, sorting, quizzes, games…) | ✅ **Done (new — foundation + 6 types)** | The app now generates and plays **6 interactive activity types** in the browser: matching, sorting (drag-to-categorise), sequencing (drag-to-order), quiz (instant feedback), flashcards, and fill-the-gaps — each with scoring and reset. A new "Activities" tab hosts them, a new `generate-interactives` edge function creates them, and the model is built so more types (board games, escape rooms, memory) can be added later. This moves the app from document-generator toward educational-website territory. |
| 9 | **Save favourite activities** (★ reuse next year) | 🟡 Partial | The new **Save to library** saves whole packs and you can reopen them next year. A per-activity ★ favourite is not built — but the save/library foundation is now there to build it on. |
| 10 | **Voice planning** (speak the brief, lesson appears) | ✅ Done | Voice input exists (Web Speech API, en-AU) on the topic/aim fields, with manual fallback. |

---

## Part 3 — Your "one feature that makes it different": pedagogy-first

> *"The AI first asks: how do you want students to learn this? (play / inquiry / explicit / experiments / games / discussion / movement / problem-solving / storytelling / investigation) — then builds the whole lesson around that approach."*

**Status: ✅ Done (new).**

The app now opens with **"How do you want students to learn this?"** as the lead question — a tile picker of **13 approaches**: explicit, inquiry, play, problem-solving, games, experiments, discussion, movement, storytelling, investigation, station rotation, project-based, flipped. The lesson prompt treats the chosen approach as the lead design decision and genuinely restructures the phases around it (a storytelling lesson runs as a narrative arc, a games lesson centres on a real game + debrief, etc.) — a teacher can tell which approach was used just by reading the lesson.

---

## Summary — the honest scoreboard

**Already done (10):** lesson generation, differentiation, exit tickets, built-in timing, materials list, voice planning, and the foundations of unit planning, success criteria, learning intentions, save/library. Plus the new print-grade worksheet engine.

**Partial — foundation exists, needs lifting (11):** slides design, worksheet styles, curriculum colour-coding/coverage, SC variants, LI variants, homework formats, per-section editing, export breadth, images on slides, lesson-length slider, student profile, pedagogy-first.

**Missing — net new builds (6):** activity library, engagement slider, one-click section regeneration, interactive activities, suggested resources (videos/sites/books), 20+ starter types.

### Suggested build order (biggest impact, least effort first)
1. **Pedagogy-first + more approaches** — small change, matches your signature idea.
2. **One-click section regeneration** (rewrite/easier/harder/more fun) — huge daily time-saver, self-contained.
3. **Activity library** (named strategies) — high value, straightforward.
4. **Engagement slider + lesson-length slider + student profile** — three brief fields + prompt tweaks, can ship together.
5. **Suggested resources + 20+ starters + worksheet styles** — prompt/output expansions.
6. **Slide design + images** — larger, design-heavy.
7. **Interactive activities** — the biggest build; best done last, on its own.

Items 1–4 are mostly **prompt + form + small UI** work — exactly the kind of thing that can be built now and dropped into Lovable. Items 6–7 are real projects.
