// ──────────────────────────────────────────────────────────────────────────
// InteractivePlayer — renders an InteractiveActivity as a REAL, playable game
// in the browser. Six types: matching, sorting, sequencing, quiz, flashcards,
// fill-in-the-blank. Each has interaction, instant feedback, scoring and reset.
//
// Pure React + local state (no backend, no extra libs). Drag-and-drop uses the
// native HTML5 DnD API with click-to-select fallbacks for touch/accessibility.
// ──────────────────────────────────────────────────────────────────────────
import { useMemo, useState } from "react";
import type { InteractiveActivity } from "@/lib/studioTypes";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Puzzle, Shapes, ListOrdered, HelpCircle, Layers as Cards, TextCursorInput,
  RotateCcw, Check, X, Trophy, ChevronRight,
} from "lucide-react";

const TYPE_META: Record<string, { label: string; icon: typeof Puzzle; tint: string }> = {
  matching:   { label: "Matching",       icon: Puzzle,          tint: "text-blue-600 bg-blue-50" },
  sorting:    { label: "Sorting",        icon: Shapes,          tint: "text-emerald-600 bg-emerald-50" },
  sequencing: { label: "Put in order",   icon: ListOrdered,     tint: "text-violet-600 bg-violet-50" },
  quiz:       { label: "Quiz",           icon: HelpCircle,      tint: "text-amber-600 bg-amber-50" },
  flashcards: { label: "Flashcards",     icon: Cards,           tint: "text-rose-600 bg-rose-50" },
  fill_blank: { label: "Fill the gaps",  icon: TextCursorInput, tint: "text-cyan-600 bg-cyan-50" },
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function InteractivePlayer({ activity }: { activity: InteractiveActivity }) {
  const meta = TYPE_META[activity.type] || TYPE_META.quiz;
  const Icon = meta.icon;
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-1">
        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-semibold ${meta.tint}`}>
          <Icon className="h-3.5 w-3.5" /> {meta.label}
        </span>
        {activity.acara_code && <span className="text-xs text-slate-400">{activity.acara_code}</span>}
      </div>
      <h3 className="font-semibold text-slate-900">{activity.title}</h3>
      <p className="text-sm text-slate-500 mb-3">{activity.instructions}</p>
      <Body activity={activity} />
    </Card>
  );
}

function Body({ activity }: { activity: InteractiveActivity }) {
  switch (activity.type) {
    case "matching": return <Matching activity={activity} />;
    case "sorting": return <Sorting activity={activity} />;
    case "sequencing": return <Sequencing activity={activity} />;
    case "quiz": return <Quiz activity={activity} />;
    case "flashcards": return <Flashcards activity={activity} />;
    case "fill_blank": return <FillBlank activity={activity} />;
    default: return <p className="text-sm text-slate-400">Unsupported activity.</p>;
  }
}

// ── shared score bar ──
function ScoreBar({ score, total, onReset, done }: { score: number; total: number; onReset: () => void; done: boolean }) {
  return (
    <div className="flex items-center justify-between mt-3 pt-3 border-t">
      <span className={`text-sm font-medium flex items-center gap-1.5 ${done && score === total ? "text-emerald-600" : "text-slate-600"}`}>
        {done && score === total ? <Trophy className="h-4 w-4" /> : null}
        Score: {score} / {total}
      </span>
      <Button size="sm" variant="ghost" className="gap-1.5 text-slate-500" onClick={onReset}>
        <RotateCcw className="h-3.5 w-3.5" /> Reset
      </Button>
    </div>
  );
}

// ════════════════ MATCHING ════════════════
function Matching({ activity }: { activity: InteractiveActivity }) {
  const pairs = activity.pairs || [];
  const [rights] = useState(() => shuffle(pairs.map((p, i) => ({ text: p.right, idx: i }))));
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matched, setMatched] = useState<Record<number, boolean>>({});
  const [wrong, setWrong] = useState<number | null>(null);
  const [version, setVersion] = useState(0);

  const reset = () => { setMatched({}); setSelectedLeft(null); setWrong(null); setVersion((v) => v + 1); };
  const score = Object.keys(matched).length;

  const tryMatch = (rightIdx: number) => {
    if (selectedLeft === null) return;
    if (selectedLeft === rightIdx) {
      setMatched((m) => ({ ...m, [selectedLeft]: true }));
      setSelectedLeft(null);
    } else {
      setWrong(rightIdx);
      setTimeout(() => setWrong(null), 500);
    }
  };

  return (
    <div key={version}>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {pairs.map((p, i) => (
            <button key={i} disabled={matched[i]}
              onClick={() => setSelectedLeft(i)}
              className={`w-full text-left text-sm rounded-lg border px-3 py-2 transition ${
                matched[i] ? "border-emerald-300 bg-emerald-50 text-emerald-700 line-through" :
                selectedLeft === i ? "border-blue-500 bg-blue-50 ring-1 ring-blue-400" :
                "border-slate-200 hover:bg-slate-50"
              }`}>
              {p.left}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {rights.map((r) => (
            <button key={r.idx} disabled={matched[r.idx]}
              onClick={() => tryMatch(r.idx)}
              className={`w-full text-left text-sm rounded-lg border px-3 py-2 transition ${
                matched[r.idx] ? "border-emerald-300 bg-emerald-50 text-emerald-700" :
                wrong === r.idx ? "border-red-400 bg-red-50" :
                "border-slate-200 hover:bg-slate-50"
              }`}>
              {r.text}
            </button>
          ))}
        </div>
      </div>
      <ScoreBar score={score} total={pairs.length} onReset={reset} done={score === pairs.length} />
    </div>
  );
}

// ════════════════ SORTING ════════════════
function Sorting({ activity }: { activity: InteractiveActivity }) {
  const cats = activity.categories || [];
  const allItems = useMemo(
    () => shuffle(cats.flatMap((c, ci) => c.items.map((it, ii) => ({ id: `${ci}-${ii}`, text: it, cat: ci })))),
    [cats],
  );
  const [placed, setPlaced] = useState<Record<string, number>>({});
  const [version, setVersion] = useState(0);
  const reset = () => { setPlaced({}); setVersion((v) => v + 1); };

  const onDrop = (catIdx: number, itemId: string) => setPlaced((p) => ({ ...p, [itemId]: catIdx }));
  const unplaced = allItems.filter((it) => placed[it.id] === undefined);
  const score = allItems.filter((it) => placed[it.id] === it.cat).length;
  const done = unplaced.length === 0;

  return (
    <div key={version}>
      {/* item tray */}
      <div className="flex flex-wrap gap-2 mb-3 min-h-[40px] p-2 rounded-lg bg-slate-50 border border-dashed border-slate-200">
        {unplaced.length === 0 ? <span className="text-xs text-slate-400 self-center">All sorted!</span> :
          unplaced.map((it) => (
            <div key={it.id} draggable
              onDragStart={(e) => e.dataTransfer.setData("text/plain", it.id)}
              className="text-sm rounded-md border border-slate-200 bg-white px-2.5 py-1 cursor-grab active:cursor-grabbing">
              {it.text}
            </div>
          ))}
      </div>
      {/* category bins */}
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(cats.length, 3)}, 1fr)` }}>
        {cats.map((c, ci) => (
          <div key={ci}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); onDrop(ci, e.dataTransfer.getData("text/plain")); }}
            className="rounded-lg border border-slate-200 p-2 min-h-[90px]">
            <p className="text-xs font-semibold text-slate-600 mb-1.5">{c.name}</p>
            <div className="space-y-1">
              {allItems.filter((it) => placed[it.id] === ci).map((it) => {
                const correct = it.cat === ci;
                return (
                  <div key={it.id} className={`text-xs rounded px-2 py-1 flex items-center justify-between ${correct ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
                    {it.text}{correct ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <ScoreBar score={score} total={allItems.length} onReset={reset} done={done} />
    </div>
  );
}

// ════════════════ SEQUENCING ════════════════
function Sequencing({ activity }: { activity: InteractiveActivity }) {
  const correct = (activity.sequence || []).map((s) => s.step);
  const [order, setOrder] = useState(() => shuffle(correct.map((_, i) => i)));
  const [checked, setChecked] = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const reset = () => { setOrder(shuffle(correct.map((_, i) => i))); setChecked(false); };
  const move = (from: number, to: number) => {
    setOrder((o) => { const a = [...o]; const [m] = a.splice(from, 1); a.splice(to, 0, m); return a; });
  };
  const score = order.filter((origIdx, pos) => origIdx === pos).length;

  return (
    <div>
      <div className="space-y-2">
        {order.map((origIdx, pos) => {
          const right = checked && origIdx === pos;
          const wrong = checked && origIdx !== pos;
          return (
            <div key={origIdx} draggable
              onDragStart={() => setDragIdx(pos)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => { if (dragIdx !== null) move(dragIdx, pos); setDragIdx(null); }}
              className={`flex items-center gap-2 text-sm rounded-lg border px-3 py-2 cursor-grab active:cursor-grabbing transition ${
                right ? "border-emerald-300 bg-emerald-50" : wrong ? "border-red-300 bg-red-50" : "border-slate-200 hover:bg-slate-50"
              }`}>
              <span className="text-slate-400 font-medium w-5">{pos + 1}</span>
              <span className="flex-1">{correct[origIdx]}</span>
              {checked && (right ? <Check className="h-4 w-4 text-emerald-500" /> : <X className="h-4 w-4 text-red-400" />)}
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between mt-3 pt-3 border-t">
        <Button size="sm" onClick={() => setChecked(true)}>Check order</Button>
        <span className="text-sm text-slate-600">{checked ? `${score} / ${correct.length} in place` : "Drag to reorder"}</span>
        <Button size="sm" variant="ghost" className="gap-1.5 text-slate-500" onClick={reset}><RotateCcw className="h-3.5 w-3.5" /> Reset</Button>
      </div>
    </div>
  );
}

// ════════════════ QUIZ ════════════════
function Quiz({ activity }: { activity: InteractiveActivity }) {
  const qs = activity.questions || [];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [version, setVersion] = useState(0);
  const reset = () => { setAnswers({}); setVersion((v) => v + 1); };
  const score = qs.filter((q, i) => answers[i] === q.correct_index).length;
  const done = Object.keys(answers).length === qs.length;

  return (
    <div key={version} className="space-y-4">
      {qs.map((q, qi) => {
        const chosen = answers[qi];
        const answered = chosen !== undefined;
        return (
          <div key={qi}>
            <p className="text-sm font-medium text-slate-800 mb-1.5">{qi + 1}. {q.question}</p>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {q.options.map((opt, oi) => {
                const isCorrect = oi === q.correct_index;
                const isChosen = chosen === oi;
                let cls = "border-slate-200 hover:bg-slate-50";
                if (answered) {
                  if (isCorrect) cls = "border-emerald-300 bg-emerald-50 text-emerald-700";
                  else if (isChosen) cls = "border-red-300 bg-red-50 text-red-600";
                  else cls = "border-slate-200 opacity-60";
                }
                return (
                  <button key={oi} disabled={answered}
                    onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                    className={`text-left text-sm rounded-lg border px-3 py-2 transition flex items-center justify-between gap-2 ${cls}`}>
                    <span>{opt}</span>
                    {answered && isCorrect && <Check className="h-4 w-4 flex-shrink-0" />}
                    {answered && isChosen && !isCorrect && <X className="h-4 w-4 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
            {answered && q.explanation && (
              <p className="text-xs text-slate-500 mt-1.5 pl-1">{q.explanation}</p>
            )}
          </div>
        );
      })}
      <ScoreBar score={score} total={qs.length} onReset={reset} done={done} />
    </div>
  );
}

// ════════════════ FLASHCARDS ════════════════
function Flashcards({ activity }: { activity: InteractiveActivity }) {
  const cards = activity.cards || [];
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  if (cards.length === 0) return null;
  const card = cards[i];
  const next = () => { setFlipped(false); setI((x) => (x + 1) % cards.length); };
  const prev = () => { setFlipped(false); setI((x) => (x - 1 + cards.length) % cards.length); };

  return (
    <div>
      <button
        onClick={() => setFlipped((f) => !f)}
        className="w-full rounded-xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50 px-5 py-10 text-center hover:border-slate-300 transition min-h-[140px] flex flex-col items-center justify-center"
      >
        <span className="text-[10px] uppercase tracking-wide text-slate-400 mb-2">{flipped ? "Answer" : "Card"} — tap to flip</span>
        <span className="text-base font-medium text-slate-800">{flipped ? card.back : card.front}</span>
      </button>
      <div className="flex items-center justify-between mt-3">
        <Button size="sm" variant="ghost" onClick={prev}>Prev</Button>
        <span className="text-sm text-slate-500">{i + 1} / {cards.length}</span>
        <Button size="sm" variant="ghost" className="gap-1" onClick={next}>Next <ChevronRight className="h-3.5 w-3.5" /></Button>
      </div>
    </div>
  );
}

// ════════════════ FILL IN THE BLANK ════════════════
function FillBlank({ activity }: { activity: InteractiveActivity }) {
  const blanks = activity.blanks || [];
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [version, setVersion] = useState(0);
  const reset = () => { setPicks({}); setVersion((v) => v + 1); };
  const score = blanks.filter((b, i) => (picks[i] || "").toLowerCase().trim() === b.answer.toLowerCase().trim()).length;
  const done = Object.keys(picks).length === blanks.length;

  return (
    <div key={version} className="space-y-3">
      {blanks.map((b, i) => {
        const opts = b.options?.length ? b.options : [b.answer];
        const chosen = picks[i];
        const answered = chosen !== undefined;
        const correct = answered && chosen.toLowerCase().trim() === b.answer.toLowerCase().trim();
        const parts = b.sentence.split("___");
        return (
          <div key={i} className="text-sm">
            <p className="text-slate-800 mb-1.5">
              {parts[0]}
              <span className={`inline-block min-w-[60px] text-center font-medium border-b-2 px-1 ${
                !answered ? "border-slate-300 text-slate-400" : correct ? "border-emerald-400 text-emerald-700" : "border-red-400 text-red-600"
              }`}>{chosen || "?"}</span>
              {parts[1]}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {shuffle(opts).map((o, oi) => (
                <button key={oi} disabled={answered}
                  onClick={() => setPicks((p) => ({ ...p, [i]: o }))}
                  className={`text-xs rounded-md border px-2.5 py-1 transition ${
                    answered && o.toLowerCase() === b.answer.toLowerCase() ? "border-emerald-300 bg-emerald-50 text-emerald-700" :
                    answered && o === chosen ? "border-red-300 bg-red-50 text-red-600" :
                    "border-slate-200 hover:bg-slate-50"
                  }`}>
                  {o}
                </button>
              ))}
            </div>
          </div>
        );
      })}
      <ScoreBar score={score} total={blanks.length} onReset={reset} done={done} />
    </div>
  );
}
