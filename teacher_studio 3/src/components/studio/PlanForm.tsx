// ──────────────────────────────────────────────────────────────────────────
// PlanForm — the "Plan" stage. Captures the full PlanBrief: subject, year
// levels (mixed allowed), ACARA standards, topic/aim (voice), and all the
// customisation toggles. Fully responsive (1 col mobile, 2 col desktop).
// ──────────────────────────────────────────────────────────────────────────
import { useMemo, useState } from "react";
import {
  allStandards, yearLevels, subjects,
} from "@/data/acaraStandards";
import type { PlanBrief, Subject } from "@/lib/studioTypes";
import VoiceField from "./VoiceField";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Sparkles, Check, Search, X,
  GraduationCap, Compass, Blocks, LayoutGrid, Hammer, FlipVertical,
  FlaskConical, Dices, MessagesSquare, PersonStanding, Puzzle, BookText, Telescope,
} from "lucide-react";

// ── Pedagogy-first: the lead design choice ──
// Each approach restructures the whole lesson (see generate-lesson prompt).
const PEDAGOGIES: { value: PlanBrief["pedagogy"]; label: string; blurb: string; icon: typeof GraduationCap }[] = [
  { value: "explicit",        label: "Explicit teaching",  blurb: "I do, we do, you do", icon: GraduationCap },
  { value: "inquiry",         label: "Inquiry",            blurb: "Provocation → investigate → share", icon: Compass },
  { value: "play",            label: "Play-based",         blurb: "Invitation → guided play → extend", icon: Blocks },
  { value: "problem_solving", label: "Problem-solving",    blurb: "Launch → grapple → connect", icon: Puzzle },
  { value: "games",           label: "Game-based",         blurb: "Learn through a game + debrief", icon: Dices },
  { value: "experiments",     label: "Experiments",        blurb: "Predict → test → conclude", icon: FlaskConical },
  { value: "discussion",      label: "Discussion",         blurb: "Structured talk & dialogue", icon: MessagesSquare },
  { value: "movement",        label: "Movement",           blurb: "Kinaesthetic, body-based", icon: PersonStanding },
  { value: "storytelling",    label: "Storytelling",       blurb: "Content carried by a story arc", icon: BookText },
  { value: "investigation",   label: "Investigation",      blurb: "Pose → plan → analyse → present", icon: Telescope },
  { value: "stations",        label: "Station rotation",   blurb: "Small-group rotations", icon: LayoutGrid },
  { value: "project",         label: "Project-based",      blurb: "Driving question → create", icon: Hammer },
  { value: "flipped",         label: "Flipped classroom",  blurb: "Pre-learn → apply in class", icon: FlipVertical },
];

// ── Activity library: named strategies teachers already know ──
const ACTIVITY_LIBRARY: { group: string; items: { value: string; label: string }[] }[] = [
  { group: "Discussion & talk", items: [
    { value: "think_pair_share", label: "Think-Pair-Share" },
    { value: "gallery_walk", label: "Gallery Walk" },
    { value: "socratic_seminar", label: "Socratic Seminar" },
    { value: "fishbowl", label: "Fishbowl" },
    { value: "hot_seat", label: "Hot Seat" },
    { value: "concept_cartoon", label: "Concept Cartoon" },
  ]},
  { group: "Collaborative", items: [
    { value: "jigsaw", label: "Jigsaw" },
    { value: "stations", label: "Learning Stations" },
    { value: "carousel", label: "Carousel / Rotation" },
    { value: "placemat", label: "Placemat Consensus" },
    { value: "numbered_heads", label: "Numbered Heads" },
  ]},
  { group: "Active & game-based", items: [
    { value: "escape_room", label: "Escape Room" },
    { value: "scavenger_hunt", label: "Scavenger Hunt" },
    { value: "board_game", label: "Board Game" },
    { value: "card_sort", label: "Card Sort" },
    { value: "four_corners", label: "Four Corners" },
    { value: "quiz_show", label: "Quiz / Game Show" },
  ]},
  { group: "Thinking & retrieval", items: [
    { value: "retrieval_practice", label: "Retrieval Practice" },
    { value: "brain_dump", label: "Brain Dump" },
    { value: "exit_ticket", label: "Exit Ticket" },
    { value: "graphic_organiser", label: "Graphic Organiser" },
    { value: "see_think_wonder", label: "See-Think-Wonder" },
    { value: "frayer_model", label: "Frayer Model" },
  ]},
];

const ENGAGEMENT_LEVELS: { value: PlanBrief["engagement"]; label: string }[] = [
  { value: "calm", label: "Calm" },
  { value: "standard", label: "Standard" },
  { value: "active", label: "Active" },
  { value: "high", label: "Highly engaging" },
  { value: "game", label: "Game-based" },
];

const STUDENT_PROFILES: { value: string; label: string }[] = [
  { value: "mixed", label: "Mixed ability" },
  { value: "high_ability", label: "High ability" },
  { value: "eald", label: "EAL/D" },
  { value: "adhd", label: "ADHD" },
  { value: "asd", label: "ASD" },
  { value: "learning_difficulties", label: "Learning difficulties" },
];

// ── Framework reference data ──
const FRAMEWORKS: Record<string, { label: string; subjects: string[] }> = {
  acara: { label: "Australian Curriculum (ACARA v9)", subjects: ["Mathematics", "English", "Science", "HASS", "The Arts", "Health & PE", "Technologies", "Languages"] },
  pyp: { label: "IB Primary Years Programme (PYP)", subjects: ["Language", "Mathematics", "Science", "Social Studies", "Arts", "PSPE"] },
  myp: { label: "IB Middle Years Programme (MYP)", subjects: ["Language & Literature", "Language Acquisition", "Individuals & Societies", "Sciences", "Mathematics", "Arts", "Physical & Health Ed", "Design"] },
  none: { label: "No framework — just a topic", subjects: ["Mathematics", "English", "Science", "HASS", "The Arts", "Health & PE", "Technologies", "Languages", "General"] },
};
const PYP_THEMES = ["Who we are", "Where we are in place and time", "How we express ourselves", "How the world works", "How we organise ourselves", "Sharing the planet"];
const PYP_CONCEPTS = ["Form", "Function", "Causation", "Change", "Connection", "Perspective", "Responsibility", "Reflection"];
const MYP_KEY_CONCEPTS = ["Aesthetics", "Change", "Communication", "Communities", "Connections", "Creativity", "Culture", "Development", "Form", "Global interactions", "Identity", "Logic", "Perspective", "Relationships", "Systems", "Time, place & space"];
const MYP_GLOBAL_CONTEXTS = ["Identities and relationships", "Orientation in space and time", "Personal and cultural expression", "Scientific and technical innovation", "Globalisation and sustainability", "Fairness and development"];

const DEFAULT_BRIEF: PlanBrief = {
  framework: "acara",
  subject: "Mathematics",
  yearLevels: ["Year 3"],
  acaraCodes: [],
  topic: "",
  lessonAim: "",
  customInstructions: "",
  locale: "Australian English",
  pypTheme: "",
  pypConcepts: [],
  mypGroup: "",
  mypKeyConcept: "",
  mypGlobalContext: "",
  numberOfLessons: 1,
  lessonLengthMinutes: 60,
  unitTimeframe: "1 week",
  difficulty: "mixed",
  differentiation: "standard",
  literacySupport: "some",
  worksheetType: "mixed",
  numberOfWorksheets: 1,
  includeSlides: true,
  numberOfSlides: 10,
  includeAssessment: true,
  includeHomework: false,
  includeExtension: true,
  includeSupport: true,
  includePractical: true,
  includeInteractives: false,
  interactiveTypes: [],
  pedagogy: "explicit",
  activities: [],
  engagement: "standard",
  studentProfiles: [],
  assessmentTools: {
    rubric: true, success_criteria: true, exit_ticket: true, formative: true,
    summative: true, quiz: false, self: true, peer: false, observation: true, portfolio: false,
  },
  rubricStyle: "wt_at_above",
  differentiationOptions: {
    support: true, core: true, extension: true, eald: true,
    reading_level: false, visual_low_text: false, iep_notes: false,
    early_finishers: false, grouping: false,
  },
};

interface PlanFormProps {
  onGenerate: (brief: PlanBrief) => void;
  isGenerating: boolean;
}

export default function PlanForm({ onGenerate, isGenerating }: PlanFormProps) {
  const [brief, setBrief] = useState<PlanBrief>(DEFAULT_BRIEF);
  const [search, setSearch] = useState("");

  const set = <K extends keyof PlanBrief>(key: K, value: PlanBrief[K]) =>
    setBrief((b) => ({ ...b, [key]: value }));

  const toggleTool = (key: keyof PlanBrief["assessmentTools"]) =>
    setBrief((b) => ({ ...b, assessmentTools: { ...b.assessmentTools, [key]: !b.assessmentTools[key] } }));
  const toggleDiff = (key: keyof PlanBrief["differentiationOptions"]) =>
    setBrief((b) => ({ ...b, differentiationOptions: { ...b.differentiationOptions, [key]: !b.differentiationOptions[key] } }));

  const toggleYear = (yl: string) => {
    setBrief((b) => {
      const has = b.yearLevels.includes(yl);
      return { ...b, yearLevels: has ? b.yearLevels.filter((y) => y !== yl) : [...b.yearLevels, yl] };
    });
  };

  const toggleCode = (code: string) => {
    setBrief((b) => {
      const has = b.acaraCodes.includes(code);
      return { ...b, acaraCodes: has ? b.acaraCodes.filter((c) => c !== code) : [...b.acaraCodes, code] };
    });
  };

  // Filter the standards list by chosen subject, year levels and search text
  const filteredStandards = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allStandards.filter((s) => {
      if (s.subject !== brief.subject) return false;
      if (brief.yearLevels.length && !brief.yearLevels.includes(s.yearLevel)) return false;
      if (q && !(`${s.code} ${s.title} ${s.description} ${s.strand}`.toLowerCase().includes(q)))
        return false;
      return true;
    }).slice(0, 60);
  }, [brief.subject, brief.yearLevels, search]);

  const canGenerate = brief.acaraCodes.length > 0 || brief.topic.trim().length > 0;

  return (
    <div className="space-y-5">
      {/* ── Pedagogy-first: how do you want students to learn this? ── */}
      <Card className="border-blue-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            How do you want students to learn this?
          </CardTitle>
          <p className="text-sm text-slate-500 mt-1">Pick a teaching approach — the whole lesson is built around it.</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {PEDAGOGIES.map((p) => {
              const Icon = p.icon;
              const on = brief.pedagogy === p.value;
              return (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => set("pedagogy", p.value)}
                  className={`text-left rounded-lg border p-3 transition ${
                    on ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <Icon className={`h-4.5 w-4.5 mb-1.5 ${on ? "text-blue-600" : "text-slate-400"}`} />
                  <div className={`text-sm font-medium ${on ? "text-blue-900" : "text-slate-700"}`}>{p.label}</div>
                  <div className="text-xs text-slate-400 leading-tight mt-0.5">{p.blurb}</div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* ── Engagement, student profile & activity library ── */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">2. How it runs</CardTitle>
          <p className="text-sm text-slate-500 mt-1">Set the energy level, who it's for, and any specific activities to use.</p>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Engagement slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">Engagement</Label>
              <span className="text-xs font-medium text-blue-600">{ENGAGEMENT_LEVELS.find((e) => e.value === brief.engagement)?.label}</span>
            </div>
            <input
              type="range" min={0} max={ENGAGEMENT_LEVELS.length - 1} step={1}
              value={ENGAGEMENT_LEVELS.findIndex((e) => e.value === brief.engagement)}
              onChange={(e) => set("engagement", ENGAGEMENT_LEVELS[Number(e.target.value)].value)}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between mt-1">
              {ENGAGEMENT_LEVELS.map((e) => (
                <span key={e.value} className="text-[10px] text-slate-400">{e.label}</span>
              ))}
            </div>
          </div>

          {/* Student profile */}
          <div>
            <Label className="text-sm font-medium">Designed for</Label>
            <p className="text-xs text-slate-400 mb-2">Pick any that apply — the lesson adapts automatically.</p>
            <div className="flex flex-wrap gap-1.5">
              {STUDENT_PROFILES.map((p) => {
                const on = brief.studentProfiles.includes(p.value);
                return (
                  <button
                    key={p.value} type="button"
                    onClick={() => set("studentProfiles", on ? brief.studentProfiles.filter((x) => x !== p.value) : [...brief.studentProfiles, p.value])}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      on ? "border-blue-500 bg-blue-50 text-blue-700" : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {on && <Check className="inline h-3 w-3 mr-1 -mt-0.5" />}{p.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Activity library */}
          <div>
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Activity library <span className="text-slate-400 font-normal">(optional)</span></Label>
              {brief.activities.length > 0 && (
                <button type="button" className="text-xs text-slate-400 hover:text-slate-600" onClick={() => set("activities", [])}>Clear ({brief.activities.length})</button>
              )}
            </div>
            <p className="text-xs text-slate-400 mb-2">Choose specific strategies to build the lesson around, or leave blank to let the AI decide.</p>
            <div className="space-y-3">
              {ACTIVITY_LIBRARY.map((grp) => (
                <div key={grp.group}>
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-1.5">{grp.group}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {grp.items.map((a) => {
                      const on = brief.activities.includes(a.value);
                      return (
                        <button
                          key={a.value} type="button"
                          onClick={() => set("activities", on ? brief.activities.filter((x) => x !== a.value) : [...brief.activities, a.value])}
                          className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                            on ? "border-blue-500 bg-blue-600 text-white" : "border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {a.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── Framework & curriculum selection ── */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">3. Framework &amp; curriculum</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Curriculum framework</Label>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(FRAMEWORKS).map(([k, v]) => {
                const active = brief.framework === k;
                const label = k === "acara" ? "ACARA" : k === "pyp" ? "IB PYP" : k === "myp" ? "IB MYP" : "Just a topic";
                return (
                  <button key={k} type="button"
                    onClick={() => {
                      const subs = FRAMEWORKS[k].subjects;
                      setBrief((b) => ({ ...b, framework: k as PlanBrief["framework"], subject: subs.includes(b.subject) ? b.subject : subs[0], acaraCodes: k === "acara" ? b.acaraCodes : [] }));
                    }}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${active ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}>
                    {label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-400">{FRAMEWORKS[brief.framework].label}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">Subject {brief.framework === "acara" ? "" : "/ area"}</Label>
              <Select value={brief.subject} onValueChange={(v) => { set("subject", v as Subject); set("acaraCodes", []); }}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {FRAMEWORKS[brief.framework].subjects.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">Year level(s) — tap to mix</Label>
              <div className="flex flex-wrap gap-1.5">
                {yearLevels.map((yl) => {
                  const active = brief.yearLevels.includes(yl);
                  return (
                    <button
                      key={yl}
                      type="button"
                      onClick={() => toggleYear(yl)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                        active ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {yl.replace("Year ", "Y").replace("Foundation", "F")}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Standards picker — ACARA only */}
          {brief.framework === "acara" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">ACARA standards <span className="text-slate-400 font-normal">(optional — or just use a topic)</span></Label>
              {brief.acaraCodes.length > 0 && (
                <span className="text-xs text-slate-500">{brief.acaraCodes.length} selected</span>
              )}
            </div>
            {brief.acaraCodes.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {brief.acaraCodes.map((c) => (
                  <Badge key={c} variant="secondary" className="gap-1 cursor-pointer" onClick={() => toggleCode(c)}>
                    {c} <X className="h-3 w-3" />
                  </Badge>
                ))}
              </div>
            )}
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search standards by code, title or keyword…"
                className="pl-8"
              />
            </div>
            <div className="max-h-56 overflow-y-auto rounded-md border divide-y">
              {filteredStandards.length === 0 && (
                <p className="p-3 text-sm text-slate-500">No standards match. Adjust subject, year or search.</p>
              )}
              {filteredStandards.map((s) => {
                const active = brief.acaraCodes.includes(s.code);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => toggleCode(s.code)}
                    className={`w-full text-left p-2.5 flex items-start gap-2 hover:bg-slate-50 transition-colors ${active ? "bg-blue-50" : ""}`}
                  >
                    <div className={`mt-0.5 h-4 w-4 rounded border flex items-center justify-center flex-shrink-0 ${active ? "bg-blue-600 border-blue-600" : "border-slate-300"}`}>
                      {active && <Check className="h-3 w-3 text-white" />}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-medium text-blue-700">{s.code}</span>
                        <span className="text-xs text-slate-400">{s.yearLevel} · {s.strand}</span>
                      </div>
                      <p className="text-sm text-slate-700 line-clamp-2">{s.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          )}

          {/* PYP fields */}
          {brief.framework === "pyp" && (
            <div className="rounded-lg bg-slate-50 p-3 space-y-3">
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Transdisciplinary theme</Label>
                <Select value={brief.pypTheme || ""} onValueChange={(v) => set("pypTheme", v)}>
                  <SelectTrigger><SelectValue placeholder="Choose a theme…" /></SelectTrigger>
                  <SelectContent>{PYP_THEMES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Key concepts</Label>
                <div className="flex flex-wrap gap-1.5">
                  {PYP_CONCEPTS.map((c) => {
                    const on = (brief.pypConcepts || []).includes(c);
                    return (
                      <button key={c} type="button"
                        onClick={() => setBrief((b) => ({ ...b, pypConcepts: on ? (b.pypConcepts || []).filter((x) => x !== c) : [...(b.pypConcepts || []), c] }))}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border ${on ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}>
                        {on ? "✓ " : ""}{c}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* MYP fields */}
          {brief.framework === "myp" && (
            <div className="rounded-lg bg-slate-50 p-3 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium">Subject group</Label>
                  <Select value={brief.mypGroup || ""} onValueChange={(v) => set("mypGroup", v)}>
                    <SelectTrigger><SelectValue placeholder="Choose…" /></SelectTrigger>
                    <SelectContent>{FRAMEWORKS.myp.subjects.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium">Key concept</Label>
                  <Select value={brief.mypKeyConcept || ""} onValueChange={(v) => set("mypKeyConcept", v)}>
                    <SelectTrigger><SelectValue placeholder="Choose…" /></SelectTrigger>
                    <SelectContent>{MYP_KEY_CONCEPTS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Global context</Label>
                <Select value={brief.mypGlobalContext || ""} onValueChange={(v) => set("mypGlobalContext", v)}>
                  <SelectTrigger><SelectValue placeholder="Choose a global context…" /></SelectTrigger>
                  <SelectContent>{MYP_GLOBAL_CONTEXTS.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── Topic & aim (voice) ── */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">4. Topic & aim</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <VoiceField
            id="topic" label="Topic / focus"
            value={brief.topic} onChange={(v) => set("topic", v)}
            placeholder="e.g. The water cycle and human impact on water quality"
          />
          <VoiceField
            id="aim" label="Lesson aim"
            value={brief.lessonAim} onChange={(v) => set("lessonAim", v)}
            placeholder="e.g. Students explain how urbanisation affects runoff"
          />
          <VoiceField
            id="custom" label="Custom instructions (optional)" multiline rows={2}
            value={brief.customInstructions} onChange={(v) => set("customInstructions", v)}
            placeholder="e.g. Include an outdoor activity. Avoid group work. Use the school garden."
          />
        </CardContent>
      </Card>

      {/* ── Structure ── */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">5. Unit & lesson structure</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Number of lessons" value={brief.numberOfLessons} min={1} max={10} onChange={(n) => set("numberOfLessons", n)} />
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Lesson length</Label>
              <span className="text-xs font-medium text-blue-600">{brief.lessonLengthMinutes} min</span>
            </div>
            <input
              type="range" min={15} max={120} step={5}
              value={brief.lessonLengthMinutes}
              onChange={(e) => set("lessonLengthMinutes", Number(e.target.value))}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between">
              {[15, 30, 45, 60, 90, 120].map((m) => (
                <button key={m} type="button" onClick={() => set("lessonLengthMinutes", m)}
                  className={`text-[10px] ${brief.lessonLengthMinutes === m ? "text-blue-600 font-semibold" : "text-slate-400 hover:text-slate-600"}`}>
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Unit timeframe</Label>
            <Select value={brief.unitTimeframe} onValueChange={(v) => set("unitTimeframe", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {["1 lesson", "1 week", "2 weeks", "3 weeks", "4 weeks", "1 term"].map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Difficulty focus</Label>
            <Select value={brief.difficulty} onValueChange={(v) => set("difficulty", v as PlanBrief["difficulty"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="support">Support</SelectItem>
                <SelectItem value="core">Core</SelectItem>
                <SelectItem value="extension">Extension</SelectItem>
                <SelectItem value="mixed">Mixed (all three)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* ── Differentiation & literacy ── */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">6. Differentiation & literacy</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Differentiation level</Label>
            <Select value={brief.differentiation} onValueChange={(v) => set("differentiation", v as PlanBrief["differentiation"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="standard">Standard</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium">Literacy / EAL-D support</Label>
            <Select value={brief.literacySupport} onValueChange={(v) => set("literacySupport", v as PlanBrief["literacySupport"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="some">Some scaffolding</SelectItem>
                <SelectItem value="high">High scaffolding</SelectItem>
                <SelectItem value="eald">EAL/D focus</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="sm:col-span-2 space-y-2">
            <Label className="text-sm font-medium">Include these differentiation supports</Label>
            <ChipGroup
              value={brief.differentiationOptions}
              onToggle={toggleDiff}
              items={[
                { key: "support", label: "Support tier" },
                { key: "core", label: "Core tier" },
                { key: "extension", label: "Extension tier" },
                { key: "eald", label: "EAL/D version" },
                { key: "reading_level", label: "Adjusted reading level" },
                { key: "visual_low_text", label: "Visual / low-text" },
                { key: "iep_notes", label: "IEP / accommodation notes" },
                { key: "early_finishers", label: "Early-finisher tasks" },
                { key: "grouping", label: "Grouping suggestions" },
              ]}
            />
          </div>
        </CardContent>
      </Card>

      {/* ── Resources ── */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">7. Resources to generate</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium">Worksheet style</Label>
              <Select value={brief.worksheetType} onValueChange={(v) => set("worksheetType", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {[
                    "mixed", "investigation", "challenge", "project", "revision",
                    "homework", "intervention", "multiple_choice", "short_answer",
                    "calculation", "fill_in_the_blank", "open_response",
                  ].map((t) => (
                    <SelectItem key={t} value={t}>{t.replace(/_/g, " ")}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <NumberField label="Number of worksheets" value={brief.numberOfWorksheets} min={1} max={5} onChange={(n) => set("numberOfWorksheets", n)} />
          </div>

          <ToggleRow label="Slide deck" checked={brief.includeSlides} onChange={(v) => set("includeSlides", v)} />
          {brief.includeSlides && (
            <div className="pl-1">
              <NumberField label="Number of slides" value={brief.numberOfSlides} min={8} max={18} onChange={(n) => set("numberOfSlides", n)} />
            </div>
          )}
          <ToggleRow label="Assessment pack" checked={brief.includeAssessment} onChange={(v) => set("includeAssessment", v)} />
          {brief.includeAssessment && (
            <div className="rounded-lg bg-slate-50 p-3 space-y-3">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Assessment tools to include</Label>
                <ChipGroup
                  value={brief.assessmentTools}
                  onToggle={toggleTool}
                  items={[
                    { key: "rubric", label: "Rubric" },
                    { key: "success_criteria", label: "Success criteria" },
                    { key: "exit_ticket", label: "Exit ticket" },
                    { key: "formative", label: "Formative checks" },
                    { key: "summative", label: "Summative task" },
                    { key: "quiz", label: "Quiz / test" },
                    { key: "self", label: "Self-assessment" },
                    { key: "peer", label: "Peer assessment" },
                    { key: "observation", label: "Observation checklist" },
                    { key: "portfolio", label: "Portfolio checklist" },
                  ]}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Rubric style</Label>
                <Select value={brief.rubricStyle} onValueChange={(v) => set("rubricStyle", v as PlanBrief["rubricStyle"])}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="wt_at_above">Working towards / At / Above</SelectItem>
                    <SelectItem value="ae">A–E grades</SelectItem>
                    <SelectItem value="four_point">4-point scale (1–4)</SelectItem>
                    <SelectItem value="holistic">Holistic (single descriptor)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <ToggleRow label="Practical / hands-on activity" checked={brief.includePractical} onChange={(v) => set("includePractical", v)} />
          <ToggleRow label="Homework task" checked={brief.includeHomework} onChange={(v) => set("includeHomework", v)} />
          <ToggleRow label="Extension task" checked={brief.includeExtension} onChange={(v) => set("includeExtension", v)} />
          <ToggleRow label="Support task" checked={brief.includeSupport} onChange={(v) => set("includeSupport", v)} />

          <ToggleRow label="Interactive activities (playable games)" checked={brief.includeInteractives} onChange={(v) => set("includeInteractives", v)} />
          {brief.includeInteractives && (
            <div className="pl-1">
              <p className="text-xs text-slate-400 mb-1.5">Pick types (or leave all off for a full set):</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  ["matching", "Matching"], ["sorting", "Sorting"], ["sequencing", "Put in order"],
                  ["quiz", "Quiz"], ["flashcards", "Flashcards"], ["fill_blank", "Fill the gaps"],
                ].map(([val, label]) => {
                  const on = brief.interactiveTypes.includes(val);
                  return (
                    <button key={val} type="button"
                      onClick={() => set("interactiveTypes", on ? brief.interactiveTypes.filter((x) => x !== val) : [...brief.interactiveTypes, val])}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${on ? "border-blue-500 bg-blue-600 text-white" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── Generate ── */}
      <div className="sticky bottom-3 z-10">
        <Button
          size="lg"
          className="w-full h-14 text-base gap-2 shadow-lg"
          disabled={!canGenerate || isGenerating}
          onClick={() => onGenerate(brief)}
        >
          <Sparkles className="h-5 w-5" />
          {isGenerating ? "Generating…" : "Generate teacher pack"}
        </Button>
        {!canGenerate && (
          <p className="text-center text-xs text-slate-500 mt-2">
            Select at least one ACARA standard or enter a topic to begin.
          </p>
        )}
      </div>
    </div>
  );
}

// ── Small helpers ──
function NumberField({ label, value, onChange, min, max, step = 1 }: {
  label: string; value: number; onChange: (n: number) => void; min: number; max: number; step?: number;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="flex items-center gap-2">
        <Button type="button" variant="outline" size="icon" className="h-9 w-9 flex-shrink-0"
          onClick={() => onChange(Math.max(min, value - step))}>–</Button>
        <Input type="number" value={value} min={min} max={max} step={step}
          onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value) || min)))}
          className="text-center" />
        <Button type="button" variant="outline" size="icon" className="h-9 w-9 flex-shrink-0"
          onClick={() => onChange(Math.min(max, value + step))}>+</Button>
      </div>
    </div>
  );
}

function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-1">
      <Label className="text-sm font-normal cursor-pointer">{label}</Label>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

// Chip-style multi-select over a record of booleans
function ChipGroup<T extends Record<string, boolean>>({ value, items, onToggle }: {
  value: T; items: { key: keyof T; label: string }[]; onToggle: (key: keyof T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map(({ key, label }) => {
        const on = value[key];
        return (
          <button
            key={String(key)}
            type="button"
            onClick={() => onToggle(key)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors border ${
              on ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
          >
            {on ? "✓ " : ""}{label}
          </button>
        );
      })}
    </div>
  );
}
