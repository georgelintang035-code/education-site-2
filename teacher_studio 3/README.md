# Teacher Studio

A teacher-only ACARA v9 planning and resource-generation app. Generates units of work, lesson plans, differentiated worksheets, answer keys, slide decks and assessment packs — with voice input, inline editing, and PDF/PPTX export.

This is a **separate** app from the student platform. No student games, arcade or parent portal.

---

## What it generates

From one planning brief, Teacher Studio produces:

- **Unit overview** (when more than one lesson is requested) — rationale, big ideas, lesson sequence, unit assessment
- **Lesson plans** — learning intentions, success criteria, materials, a phased lesson sequence, four-tier differentiation (support / core / extension / EAL-D), plus optional homework, extension, support and practical activities
- **Worksheets** — multi-section, with complete answer keys; produces support/core/extension versions when difficulty is set to "mixed"
- **Slide deck** — 8–18 slides with speaker notes and interaction prompts (text only; images optional and never auto-generated)
- **Assessment pack** — rubric, success criteria, learning intentions, exit ticket, formative checks, summative task with marking guide, student self-assessment, teacher observation checklist

The workflow is: **Plan → Generate → Edit → Differentiate → Assess → Export.**

---

## Architecture

```
src/
  pages/TeacherStudio.tsx        ← main page (workflow + state)
  components/studio/
    PlanForm.tsx                 ← the customisable generator (all options + voice)
    VoiceField.tsx               ← voice-to-text input with manual fallback
    PackViewer.tsx               ← renders + inline-edits the generated pack
    WorksheetEngine.tsx          ← NEW: print-grade answer zones + educational
                                    graphics (number lines, ten-frames, clocks,
                                    fractions, arrays, place-value, base-ten,
                                    coordinate grids, shapes, tables, bar graphs,
                                    thermometer) drawn as inline SVG from the AI's
                                    visual_cue / answer_space hints
    LibraryView.tsx              ← NEW: saved-resource dashboard — cards, search,
                                    type filter, open/rename/delete, magic-link sign-in
  lib/
    studioTypes.ts               ← shared TypeScript types
    generatePack.ts              ← orchestrates the 4 edge-function calls
    resourceStore.ts             ← NEW: save/library data layer + auth helpers.
                                    Talks to the Supabase `resources` table and Auth;
                                    degrades gracefully before Supabase is connected
    exportElementToPdf.ts        ← DOM → multipage A4 PDF (reused from existing app)
    exportSlidesToPptx.ts        ← slide deck → .pptx
  hooks/
    useVoiceInput.ts             ← Web Speech API hook
  data/
    acaraStandards.ts            ← aggregates all standards; exports allStandards, yearLevels, subjects
    acaraV9*.ts, mathStandards*.ts, englishStandardsF6.ts   ← ACARA v9 data
  integrations/supabase/client.ts  ← Supabase client (keep Lovable's if it exists)

supabase/functions/
  _shared/ai.ts                  ← CORS, AI gateway call, JSON parsing helpers
  generate-lesson/index.ts       ← unit overview + lesson plan(s)
  generate-worksheet/index.ts    ← worksheet(s) + answer keys
  generate-slides/index.ts       ← slide deck content
  generate-assessment/index.ts   ← rubric, exit ticket, checklists
```

Each edge function makes **one focused AI call**, so generation is reliable and degrades gracefully — if the slide call fails, you still get lessons, worksheets and assessment.

---

## Setup in Lovable

### 1. Add the files
Drop the `src/` files into your Lovable project, matching the paths above. If Lovable already created `src/integrations/supabase/client.ts`, **keep Lovable's version** and delete the one in this package.

### 2. Wire the route
In your router (e.g. `src/App.tsx`):

```tsx
import TeacherStudio from "@/pages/TeacherStudio";
// ...
<Route path="/studio" element={<TeacherStudio />} />
```

### 3. shadcn/ui components
The UI uses these shadcn components — add any you don't already have:
`button card select tabs badge separator switch input textarea label`

### 4. Dependencies
Already in the reference project's `package.json`:
`@supabase/supabase-js`, `jspdf`, `html2canvas`, `pptxgenjs`, `docx`, `lucide-react`.
If `pptxgenjs` or `docx` is missing, add it (both load on demand only when the teacher clicks Export PowerPoint / Word).

---

## Setup in Supabase

### 1. Deploy the four edge functions
```bash
supabase functions deploy generate-lesson
supabase functions deploy generate-worksheet
supabase functions deploy generate-slides
supabase functions deploy generate-assessment
supabase functions deploy regenerate-section
supabase functions deploy generate-interactives
```

The `_shared/ai.ts` file is imported by each function via the relative path `../_shared/ai.ts`. Keep the `_shared` folder alongside the functions.

### 2. Set the AI key secret
The functions call the Google Gemini API and read `GEMINI_API_KEY`. Get a free key at https://aistudio.google.com (→ "Get API key"). Then set it as a Supabase secret so it stays server-side and is never exposed to the browser:
```bash
supabase secrets set GEMINI_API_KEY=your_key_here
```

To use a different provider (OpenAI, Anthropic, OpenRouter), edit `supabase/functions/_shared/ai.ts` — swap the `callAI` fetch for your provider. Everything else stays the same.

### 3. Turn on Save & Library (accounts + saved resources)

The library screen and the **Save to library** button are already built into the app. They switch from "demo" to "live" automatically once Supabase is connected. Three steps, all in dashboards (no coding):

1. **Connect Supabase to the Lovable project** (Lovable has a one-click Supabase connection). This fills in the two env vars the app needs: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. **Create the database tables.** Run the SQL in `supabase/migrations/0001_init.sql` once (Supabase dashboard → SQL editor → paste → run). This creates the `profiles`, `resources`, `folders` tables with security rules so each teacher only ever sees their own resources.
3. **Enable Email auth.** Supabase dashboard → Authentication → Providers → turn on **Email** (magic link). That's what powers the one-tap sign-in screen.

That's it. Before these steps the app still runs — the library shows a friendly "connect me" message instead of crashing. After them, teachers sign in, hit **Save to library**, and their resources appear as cards they can reopen, rename, search and delete.

---

## Voice input

`VoiceField` uses the Web Speech API (`webkitSpeechRecognition`), set to `en-AU`. The mic button only appears where the browser supports it (Chrome/Edge desktop, some mobile). Manual typing is always available as the fallback. No additional setup required.

---

## Export

- **PDF** — Lessons, Worksheets and Assessment tabs each have an "Export … PDF" button. Uses `html2canvas` + `jsPDF` to capture the on-screen sheet into a multipage A4 PDF. On-screen-only chrome (buttons) is hidden during capture via the `.no-print` class.
- **PowerPoint** — the Slides tab has "Export PowerPoint" which builds a `.pptx` with `pptxgenjs`, including speaker notes.

All content is editable inline (click any title or text region) before exporting.

---

## Notes

- Australian English and ACARA v9 alignment throughout.
- Images are intentionally **not** auto-generated. `visual_suggestion` fields describe what to add; wire an image button later if you want optional generation.
- The generator accepts **mixed year levels** — it pitches to the middle and stretches both ways via differentiation.
