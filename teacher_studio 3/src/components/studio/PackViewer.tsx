// ──────────────────────────────────────────────────────────────────────────
// PackViewer — renders the generated TeacherPack across tabs (Unit, Lessons,
// Worksheets, Slides, Assessment). Content is editable inline via
// contentEditable regions; edits are written back to the pack object.
// Printable "sheet" wrappers carry data attributes for PDF export.
// ──────────────────────────────────────────────────────────────────────────
import { useRef, useState } from "react";
import type {
  TeacherPack, LessonPlan, Worksheet, SlideDeck, Assessment,
} from "@/lib/studioTypes";
import { exportElementToPdf } from "@/lib/exportElementToPdf";
import { exportSlidesToPptx } from "@/lib/exportSlidesToPptx";
import { exportPackToDocx, exportPackToHtml } from "@/lib/exportPack";
import { regenerateSection, type SectionKind, type SectionTweak, type SectionContext } from "@/lib/generatePack";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  FileDown, Presentation, BookOpen, ClipboardCheck, FileText, Layers, Download, Globe, Gamepad2,
  Wand2, Loader2, ArrowDownNarrowWide, ArrowUpNarrowWide, Smile, Hammer, HelpCircle, GraduationCap,
} from "lucide-react";
import { AnswerZone, EduGraphic } from "./WorksheetEngine";
import { SlideRenderer } from "./SlideRenderer";
import { InteractivePlayer } from "./InteractivePlayer";

interface PackViewerProps {
  pack: TeacherPack;
  onChange: (pack: TeacherPack) => void;
}

// A small inline-editable text block. Writes back on blur.
function Editable({ value, onCommit, className = "", multiline = true }: {
  value: string; onCommit: (v: string) => void; className?: string; multiline?: boolean;
}) {
  return (
    <div
      contentEditable
      suppressContentEditableWarning
      className={`outline-none focus:bg-blue-50/60 rounded px-1 -mx-1 ${className}`}
      onBlur={(e) => onCommit(e.currentTarget.textContent || "")}
    >
      {value}
    </div>
  );
}

// ── One-click section regeneration toolbar ──
// Shows tweak buttons beside a lesson section; calls the regenerate-section
// edge function and hands the rewritten section back via onResult.
const TWEAK_BUTTONS: { tweak: SectionTweak; label: string; icon: typeof Wand2 }[] = [
  { tweak: "rewrite",   label: "Rewrite",       icon: Wand2 },
  { tweak: "easier",    label: "Easier",        icon: ArrowDownNarrowWide },
  { tweak: "harder",    label: "Harder",        icon: ArrowUpNarrowWide },
  { tweak: "fun",       label: "More fun",      icon: Smile },
  { tweak: "practical", label: "More practical",icon: Hammer },
  { tweak: "inquiry",   label: "More inquiry",  icon: HelpCircle },
  { tweak: "explicit",  label: "More explicit", icon: GraduationCap },
];

// Sums the phase minutes and shows whether they match the lesson length.
// Shows alternative learning-intention wordings for different year levels.
function VariantStrip({ variants }: { variants: { foundation: string; standard: string; extended: string } }) {
  const [open, setOpen] = useState(false);
  const rows: [string, string][] = [
    ["Simpler", variants.foundation],
    ["On-level", variants.standard],
    ["Stretch", variants.extended],
  ].filter(([, v]) => v) as [string, string][];
  if (rows.length === 0) return null;
  return (
    <div className="mt-2">
      <button type="button" onClick={() => setOpen(!open)} className="text-xs text-blue-600 hover:underline no-print">
        {open ? "Hide" : "Show"} wording options ({rows.length})
      </button>
      {open && (
        <div className="mt-1.5 space-y-1">
          {rows.map(([label, text]) => (
            <div key={label} className="text-xs flex gap-2">
              <span className="font-semibold text-slate-400 w-16 flex-shrink-0">{label}</span>
              <span className="text-slate-600">{text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Tabs between student / teacher / assessment versions of success criteria.
function SuccessVersions({ versions, fallback }: {
  versions: { student: string[]; teacher: string[]; assessment: string[] }; fallback: string[];
}) {
  const tabs: { key: keyof typeof versions; label: string }[] = [
    { key: "student", label: "Student" },
    { key: "teacher", label: "Teacher" },
    { key: "assessment", label: "Assessment" },
  ];
  const [tab, setTab] = useState<keyof typeof versions>("student");
  const list = (versions[tab]?.length ? versions[tab] : fallback) || [];
  return (
    <div>
      <div className="flex gap-1 mb-1.5 no-print">
        {tabs.map((t) => (
          <button key={t.key} type="button" onClick={() => setTab(t.key)}
            className={`px-2 py-0.5 rounded text-xs font-medium transition ${tab === t.key ? "bg-green-600 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
            {t.label}
          </button>
        ))}
      </div>
      <ul className="space-y-1">{list.map((x, i) => <li key={i} className="text-sm text-slate-700 flex gap-2"><span className="text-green-500">✓</span>{x}</li>)}</ul>
    </div>
  );
}

// Sums the phase minutes and shows whether they match the lesson length.
function PhaseTotal({ phases, target }: { phases: { duration_minutes: number }[]; target: number }) {
  const sum = phases.reduce((a, p) => a + (Number(p.duration_minutes) || 0), 0);
  const ok = Math.abs(sum - target) <= 2;
  return (
    <span className={`text-xs font-medium ${ok ? "text-slate-400" : "text-amber-600"}`}>
      {sum} min total{!ok && target ? ` (lesson set to ${target})` : ""}
    </span>
  );
}

function RegenBar<T>({ kind, section, context, onResult, only }: {
  kind: SectionKind;
  section: T;
  context: SectionContext;
  onResult: (next: T) => void;
  only?: SectionTweak[];   // optionally restrict which tweaks show
}) {
  const [busy, setBusy] = useState<SectionTweak | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const buttons = only ? TWEAK_BUTTONS.filter((b) => only.includes(b.tweak)) : TWEAK_BUTTONS;

  const run = async (tweak: SectionTweak) => {
    setBusy(tweak); setErr(null);
    try {
      const next = await regenerateSection<T>({ kind, tweak, section, context });
      onResult(next);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mt-2">
      <div className="flex flex-wrap items-center gap-1 no-print">
        {buttons.map(({ tweak, label, icon: Icon }) => (
          <button
            key={tweak}
            type="button"
            disabled={busy !== null}
            onClick={() => run(tweak)}
            title={label}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-50 transition"
          >
            {busy === tweak ? <Loader2 className="h-3 w-3 animate-spin" /> : <Icon className="h-3 w-3" />}
            {label}
          </button>
        ))}
      </div>
      {err && <p className="text-xs text-amber-600 mt-1 no-print">{err}</p>}
    </div>
  );
}

export default function PackViewer({ pack, onChange }: PackViewerProps) {
  const lessonRef = useRef<HTMLDivElement>(null);
  const worksheetRef = useRef<HTMLDivElement>(null);
  const assessmentRef = useRef<HTMLDivElement>(null);

  const update = (patch: Partial<TeacherPack>) => onChange({ ...pack, ...patch });

  const updateLesson = (i: number, lp: LessonPlan) => {
    const next = [...pack.lesson_plans];
    next[i] = lp;
    update({ lesson_plans: next });
  };
  const updateWorksheet = (i: number, ws: Worksheet) => {
    const next = [...pack.worksheets];
    next[i] = ws;
    update({ worksheets: next });
  };

  return (
    <Tabs defaultValue={pack.unit_overview ? "unit" : "lessons"} className="w-full">
      <div className="overflow-x-auto -mx-1 px-1">
        <TabsList className="inline-flex w-auto">
          {pack.unit_overview && <TabsTrigger value="unit" className="gap-1.5"><Layers className="h-4 w-4" />Unit</TabsTrigger>}
          <TabsTrigger value="lessons" className="gap-1.5"><BookOpen className="h-4 w-4" />Lessons</TabsTrigger>
          <TabsTrigger value="worksheets" className="gap-1.5"><FileText className="h-4 w-4" />Worksheets</TabsTrigger>
          {pack.slide_deck && <TabsTrigger value="slides" className="gap-1.5"><Presentation className="h-4 w-4" />Slides</TabsTrigger>}
          {pack.assessment && <TabsTrigger value="assessment" className="gap-1.5"><ClipboardCheck className="h-4 w-4" />Assessment</TabsTrigger>}
          {pack.interactives && pack.interactives.length > 0 && <TabsTrigger value="interactives" className="gap-1.5"><Gamepad2 className="h-4 w-4" />Activities</TabsTrigger>}
        </TabsList>
      </div>

      {/* ── UNIT OVERVIEW ── */}
      {pack.unit_overview && (
        <TabsContent value="unit" className="mt-4">
          <Card className="p-5 sm:p-7" data-resource-sheet>
            <h2 className="text-xl font-semibold text-slate-900">{pack.unit_overview.unit_title}</h2>
            <p className="mt-2 text-sm text-slate-600">{pack.unit_overview.rationale}</p>
            <p className="mt-1 text-xs text-slate-400">{pack.unit_overview.duration}</p>

            <h3 className="mt-5 text-sm font-semibold text-slate-700">Big ideas</h3>
            <ul className="mt-1.5 space-y-1">
              {pack.unit_overview.big_ideas.map((b, i) => (
                <li key={i} className="text-sm text-slate-700 flex gap-2"><span className="text-blue-500">•</span>{b}</li>
              ))}
            </ul>

            <h3 className="mt-5 text-sm font-semibold text-slate-700">Lesson sequence</h3>
            <div className="mt-2 space-y-2">
              {pack.unit_overview.lesson_sequence.map((l) => (
                <div key={l.lesson_number} className="flex gap-3 text-sm">
                  <Badge variant="outline" className="h-6 flex-shrink-0">L{l.lesson_number}</Badge>
                  <div><span className="font-medium text-slate-800">{l.focus}</span><span className="text-slate-500"> — {l.outcome}</span></div>
                </div>
              ))}
            </div>

            <h3 className="mt-5 text-sm font-semibold text-slate-700">Unit assessment</h3>
            <p className="mt-1 text-sm text-slate-700">{pack.unit_overview.unit_assessment}</p>
          </Card>
        </TabsContent>
      )}

      {/* ── LESSON PLANS ── */}
      <TabsContent value="lessons" className="mt-4 space-y-4">
        <div className="flex justify-end gap-2 flex-wrap no-print">
          <Button variant="outline" size="sm" className="gap-1.5"
            onClick={() => lessonRef.current && exportElementToPdf(lessonRef.current, { filename: "lesson-plans" })}>
            <FileDown className="h-4 w-4" /> PDF
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5" onClick={() => exportPackToDocx(pack)}>
            <FileText className="h-4 w-4" /> Word
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5" onClick={() => exportPackToHtml(pack)}>
            <Globe className="h-4 w-4" /> Interactive web
          </Button>
        </div>
        <div ref={lessonRef} className="space-y-5">
          {pack.lesson_plans.map((lp, i) => (
            <LessonView key={i} lp={lp} index={i} meta={pack.meta} onChange={(next) => updateLesson(i, next)} />
          ))}
        </div>
      </TabsContent>

      {/* ── WORKSHEETS ── */}
      <TabsContent value="worksheets" className="mt-4 space-y-4">
        <div className="flex justify-end no-print">
          <Button variant="outline" size="sm" className="gap-1.5"
            onClick={() => worksheetRef.current && exportElementToPdf(worksheetRef.current, { filename: "worksheets" })}>
            <FileDown className="h-4 w-4" /> Export worksheets PDF
          </Button>
        </div>
        <div ref={worksheetRef} className="space-y-5">
          {pack.worksheets.map((ws, i) => (
            <WorksheetView key={i} ws={ws} onChange={(next) => updateWorksheet(i, next)} />
          ))}
          {pack.worksheets.length === 0 && (
            <p className="text-sm text-slate-500 p-4">No worksheets were generated.</p>
          )}
        </div>
      </TabsContent>

      {/* ── SLIDES ── */}
      {pack.slide_deck && (
        <TabsContent value="slides" className="mt-4 space-y-4">
          <div className="flex justify-end no-print">
            <Button variant="outline" size="sm" className="gap-1.5"
              onClick={() => exportSlidesToPptx(pack.slide_deck!)}>
              <Download className="h-4 w-4" /> Export PowerPoint
            </Button>
          </div>
          <SlidesView deck={pack.slide_deck} />
        </TabsContent>
      )}

      {/* ── ASSESSMENT ── */}
      {pack.assessment && (
        <TabsContent value="assessment" className="mt-4 space-y-4">
          <div className="flex justify-end no-print">
            <Button variant="outline" size="sm" className="gap-1.5"
              onClick={() => assessmentRef.current && exportElementToPdf(assessmentRef.current, { filename: "assessment" })}>
              <FileDown className="h-4 w-4" /> Export assessment PDF
            </Button>
          </div>
          <div ref={assessmentRef}>
            <AssessmentView a={pack.assessment} />
          </div>
        </TabsContent>
      )}

      {pack.interactives && pack.interactives.length > 0 && (
        <TabsContent value="interactives" className="mt-4 space-y-4">
          <p className="text-sm text-slate-500">Playable, self-marking activities — try them here, or use them on the board or student devices.</p>
          <div className="grid gap-4 lg:grid-cols-2">
            {pack.interactives.map((act) => (
              <InteractivePlayer key={act.id} activity={act} />
            ))}
          </div>
        </TabsContent>
      )}
    </Tabs>
  );
}

// ── Lesson plan view ──
function LessonView({ lp, index, meta, onChange }: { lp: LessonPlan; index: number; meta: TeacherPack["meta"]; onChange: (lp: LessonPlan) => void }) {
  const ctx: SectionContext = {
    subject: meta?.subject,
    yearLevel: lp.year_level || (meta?.year_levels || []).join(", "),
    topic: meta?.topic,
    pedagogy: (meta as { pedagogy?: string })?.pedagogy,
    lessonTitle: lp.title,
    duration_minutes: lp.duration_minutes,
  };
  return (
    <Card className="p-5 sm:p-7" data-resource-sheet>
      <div className="flex items-center gap-2 mb-1">
        <Badge className="bg-blue-600">Lesson {index + 1}</Badge>
        <span className="text-xs text-slate-400">{lp.duration_minutes} min · {lp.year_level}</span>
      </div>
      <Editable className="text-xl font-semibold text-slate-900" value={lp.title} onCommit={(v) => onChange({ ...lp, title: v })} />

      <div className="grid gap-5 sm:grid-cols-2 mt-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Learning intentions</h3>
          <ul className="space-y-1">{lp.learning_intentions.map((x, i) => <li key={i} className="text-sm text-slate-700 flex gap-2"><span className="text-blue-500">•</span>{x}</li>)}</ul>
          {lp.learning_intention_variants && <VariantStrip variants={lp.learning_intention_variants} />}
          <RegenBar
            kind="intentions"
            section={{ learning_intentions: lp.learning_intentions }}
            context={ctx}
            only={["rewrite", "easier", "harder"]}
            onResult={(r: { learning_intentions: string[] }) => onChange({ ...lp, learning_intentions: r.learning_intentions || lp.learning_intentions })}
          />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Success criteria</h3>
          {lp.success_criteria_versions
            ? <SuccessVersions versions={lp.success_criteria_versions} fallback={lp.success_criteria} />
            : <ul className="space-y-1">{lp.success_criteria.map((x, i) => <li key={i} className="text-sm text-slate-700 flex gap-2"><span className="text-green-500">✓</span>{x}</li>)}</ul>}
          <RegenBar
            kind="success_criteria"
            section={{ success_criteria: lp.success_criteria }}
            context={ctx}
            only={["rewrite", "easier", "harder"]}
            onResult={(r: { success_criteria: string[] }) => onChange({ ...lp, success_criteria: r.success_criteria || lp.success_criteria })}
          />
        </div>
      </div>

      {lp.materials?.length > 0 && (
        <div className="mt-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Materials</h3>
          <div className="grid gap-1 sm:grid-cols-2">
            {lp.materials.map((m, i) => (
              <div key={i} className="text-sm text-slate-700"><span className="font-medium">{m.item}</span> <span className="text-slate-400">· {m.quantity}</span>{m.notes && <span className="text-slate-400"> · {m.notes}</span>}</div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-2 mt-5">
        <h3 className="text-sm font-semibold text-slate-700">Lesson sequence</h3>
        <PhaseTotal phases={lp.lesson_structure} target={lp.duration_minutes} />
      </div>
      <div className="space-y-3">
        {lp.lesson_structure.map((ph, i) => (
          <div key={i} className="rounded-lg border p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-semibold text-slate-800">{ph.phase}</span>
              <span className="text-xs text-slate-400">{ph.duration_minutes} min</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><p className="text-xs font-medium text-slate-500 mb-1">Teacher</p><ul className="space-y-0.5">{ph.teacher_actions.map((a, j) => <li key={j} className="text-sm text-slate-700">{a}</li>)}</ul></div>
              <div><p className="text-xs font-medium text-slate-500 mb-1">Students</p><ul className="space-y-0.5">{ph.student_actions.map((a, j) => <li key={j} className="text-sm text-slate-700">{a}</li>)}</ul></div>
            </div>
            {ph.key_questions?.length > 0 && (
              <div className="mt-2"><p className="text-xs font-medium text-slate-500 mb-1">Key questions</p><ul className="space-y-0.5">{ph.key_questions.map((q, j) => <li key={j} className="text-sm text-slate-600 italic">{q}</li>)}</ul></div>
            )}
            {ph.formative_assessment && <p className="mt-2 text-xs text-blue-600">Check: {ph.formative_assessment}</p>}
            <RegenBar
              kind="phase"
              section={ph}
              context={ctx}
              onResult={(next) => {
                const phases = [...lp.lesson_structure];
                phases[i] = next;
                onChange({ ...lp, lesson_structure: phases });
              }}
            />
          </div>
        ))}
      </div>

      {/* Differentiation */}
      <h3 className="text-sm font-semibold text-slate-700 mb-2 mt-5">Differentiation</h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {([["below", "Support", "amber"], ["at", "Core", "blue"], ["above", "Extension", "green"], ["eald", "EAL/D", "purple"]] as const).map(([key, label, color]) => (
          <div key={key} className={`rounded-lg border p-3 bg-${color}-50/40`}>
            <p className="text-xs font-semibold text-slate-700 mb-1">{label}</p>
            <ul className="space-y-1">{(lp.differentiation[key] || []).map((x, i) => <li key={i} className="text-xs text-slate-600">{x}</li>)}</ul>
          </div>
        ))}
      </div>

      {/* Extras */}
      <div className="grid gap-3 sm:grid-cols-2 mt-5">
        {lp.practical_activity && <ExtraBlock label="Practical activity" value={lp.practical_activity} />}
        {lp.homework && <ExtraBlock label="Homework" value={lp.homework} />}
        {lp.extension_task && <ExtraBlock label="Extension" value={lp.extension_task} />}
        {lp.support_task && <ExtraBlock label="Support" value={lp.support_task} />}
      </div>

      {lp.teacher_notes && <div className="mt-4 rounded-lg bg-slate-50 p-3"><p className="text-xs font-semibold text-slate-600 mb-1">Teacher notes</p><p className="text-sm text-slate-700">{lp.teacher_notes}</p></div>}
      {lp.safety_considerations && <p className="mt-2 text-xs text-red-600">⚠ {lp.safety_considerations}</p>}

      {/* Starter options */}
      {lp.starter_options && lp.starter_options.length > 0 && (
        <div className="mt-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Starter options <span className="text-slate-400 font-normal">— pick one</span></h3>
          <ul className="grid gap-1 sm:grid-cols-2">
            {lp.starter_options.map((s, i) => (
              <li key={i} className="text-sm text-slate-700 flex gap-2 rounded-md border border-slate-100 bg-slate-50/60 px-2.5 py-1.5"><span className="text-blue-500">▸</span>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Exit ticket */}
      {lp.exit_ticket && (
        <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50/50 p-3">
          <p className="text-xs font-semibold text-blue-700 mb-0.5">Exit ticket</p>
          <p className="text-sm text-slate-700">{lp.exit_ticket}</p>
        </div>
      )}

      {/* Suggested resources */}
      {lp.suggested_resources && lp.suggested_resources.length > 0 && (
        <div className="mt-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Suggested resources</h3>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {lp.suggested_resources.map((r, i) => (
              <div key={i} className="flex gap-2 text-sm rounded-md border border-slate-100 px-2.5 py-1.5">
                <span className="text-[10px] font-semibold uppercase text-slate-400 mt-1 w-16 flex-shrink-0">{r.type}</span>
                <div><span className="font-medium text-slate-800">{r.title}</span><span className="text-slate-500"> — {r.detail}</span></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}

function ExtraBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border p-3">
      <p className="text-xs font-semibold text-slate-600 mb-1">{label}</p>
      <p className="text-sm text-slate-700">{value}</p>
    </div>
  );
}

// ── Worksheet view ──
function WorksheetView({ ws, onChange }: { ws: Worksheet; onChange: (ws: Worksheet) => void }) {
  return (
    <Card className="p-5 sm:p-7" data-worksheet-sheet>
      <div className="flex items-center justify-between">
        <Editable className="text-lg font-semibold text-slate-900" value={ws.title} onCommit={(v) => onChange({ ...ws, title: v })} />
        <Badge variant="outline" className="capitalize">{ws.version}</Badge>
      </div>
      <p className="text-sm text-slate-400 mt-1">{ws.subtitle}</p>
      <p className="text-sm text-slate-600 mt-2">{ws.instructions_to_student}</p>

      {ws.sections.map((sec) => (
        <div key={sec.section_number} className="mt-5">
          <div className="flex items-center justify-between border-b pb-1 mb-2">
            <h3 className="text-sm font-semibold text-slate-800">{sec.section_number}. {sec.section_title}</h3>
            <span className="text-xs text-slate-400">{sec.total_marks} marks</span>
          </div>
          <p className="text-xs text-slate-500 mb-2">{sec.instructions}</p>
          <div className="space-y-3">
            {sec.items.map((it) => (
              <div key={it.item_number} className="text-sm ws-item">
                <div className="flex gap-2">
                  <span className="font-medium text-slate-500">{it.item_number}.</span>
                  <div className="flex-1">
                    <p className="text-slate-800">{it.question}</p>
                    {it.visual_cue && <EduGraphic cue={it.visual_cue} />}
                    <AnswerZone hint={it.answer_space} />
                  </div>
                  <span className="text-xs text-slate-400 flex-shrink-0">{it.marks}m</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-5 rounded-lg bg-amber-50/60 border border-amber-100 p-3">
        <p className="text-xs font-semibold text-amber-800 mb-1">Answer key (teacher copy)</p>
        <div className="space-y-1">
          {ws.sections.flatMap((s) => s.items).map((it) => (
            <p key={it.item_number} className="text-xs text-slate-600"><span className="font-medium">{it.item_number}.</span> {it.answer_key}</p>
          ))}
        </div>
        {ws.answer_key_notes && <p className="text-xs text-slate-500 mt-2">{ws.answer_key_notes}</p>}
      </div>

      {ws.extension_task?.prompt && (
        <div className="mt-3 rounded-lg border p-3">
          <p className="text-xs font-semibold text-slate-600 mb-1">Extension: {ws.extension_task.title}</p>
          <p className="text-sm text-slate-700">{ws.extension_task.prompt}</p>
        </div>
      )}
    </Card>
  );
}

// ── Slides view ──
function SlidesView({ deck }: { deck: SlideDeck }) {
  return (
    <div className="space-y-3">
      <div className="text-sm text-slate-500">{deck.title} · {deck.slides.length} slides</div>
      {deck.key_vocabulary && deck.key_vocabulary.length > 0 && (
        <Card className="p-4">
          <p className="text-xs font-semibold text-slate-600 mb-2">Key vocabulary</p>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {deck.key_vocabulary.map((v, i) => (
              <p key={i} className="text-sm text-slate-700"><span className="font-medium">{v.term}:</span> <span className="text-slate-600">{v.definition}</span></p>
            ))}
          </div>
        </Card>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {deck.slides.map((s, i) => (
          <div key={s.slide_number}>
            <SlideRenderer slide={s} index={i} />
            <div className="flex items-center gap-2 mt-1.5 px-1 no-print">
              {s.interaction_type && s.interaction_type !== "none" && (
                <Badge variant="secondary" className="text-xs">{s.interaction_type.replace(/_/g, " ")}</Badge>
              )}
              {s.speaker_notes && (
                <details className="text-xs"><summary className="text-slate-500 cursor-pointer">Speaker notes</summary><p className="text-slate-600 mt-1">{s.speaker_notes}</p></details>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Assessment view ──
function AssessmentView({ a }: { a: Assessment }) {
  return (
    <Card className="p-5 sm:p-7 space-y-5" data-resource-sheet>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Learning intentions</h3>
          <ul className="space-y-1">{a.learning_intentions.map((x, i) => <li key={i} className="text-sm text-slate-700 flex gap-2"><span className="text-blue-500">•</span>{x}</li>)}</ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Success criteria</h3>
          <ul className="space-y-1">{a.success_criteria.map((x, i) => <li key={i} className="text-sm text-slate-700 flex gap-2"><span className="text-green-500">✓</span>{x}</li>)}</ul>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-700 mb-2">Rubric</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2 font-semibold text-slate-600">Criterion</th>
                <th className="text-left p-2 font-semibold text-amber-700">Working towards</th>
                <th className="text-left p-2 font-semibold text-blue-700">At standard</th>
                <th className="text-left p-2 font-semibold text-green-700">Above</th>
              </tr>
            </thead>
            <tbody>
              {a.rubric.map((r, i) => (
                <tr key={i} className="border-b align-top">
                  <td className="p-2 font-medium text-slate-700">{r.criterion}<div className="text-slate-400 font-normal">{r.weighting}</div></td>
                  <td className="p-2 text-slate-600">{r.below}</td>
                  <td className="p-2 text-slate-600">{r.at}</td>
                  <td className="p-2 text-slate-600">{r.above}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Exit ticket</h3>
          <p className="text-sm text-slate-700">{a.exit_ticket.prompt}</p>
          <p className="text-xs text-slate-400 mt-1">Look for: {a.exit_ticket.look_for}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Formative checks</h3>
          <ul className="space-y-1">{a.formative_checks.map((x, i) => <li key={i} className="text-sm text-slate-700 flex gap-2"><span className="text-blue-500">•</span>{x}</li>)}</ul>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Summative task: {a.summative_task.title}</h3>
        <p className="text-sm text-slate-700">{a.summative_task.description}</p>
        <p className="text-xs text-slate-500 mt-1">Marking: {a.summative_task.marking_guide}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Student self-assessment</h3>
          <ul className="space-y-1">{a.self_assessment.map((x, i) => <li key={i} className="text-sm text-slate-700 flex gap-2"><span className="text-slate-400">○</span>{x}</li>)}</ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-1.5">Teacher observation checklist</h3>
          <ul className="space-y-1">{a.observation_checklist.map((x, i) => <li key={i} className="text-sm text-slate-700 flex gap-2"><span className="text-slate-400">☐</span>{x}</li>)}</ul>
        </div>
      </div>
    </Card>
  );
}
