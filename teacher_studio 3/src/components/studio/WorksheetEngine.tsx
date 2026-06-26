// ──────────────────────────────────────────────────────────────────────────
// WorksheetEngine — turns the AI's free-text hints (`answer_space`, `visual_cue`)
// into REAL, print-grade worksheet elements:
//   • AnswerZone   → writing lines, boxes, grids, MCQ bubbles, working space…
//   • EduGraphic   → number lines, ten-frames, place-value charts, clocks,
//                    shapes, fraction bars, coordinate grids, tables, base-ten…
//
// Design goals:
//   1. Robust parsing of natural-language hints, with a safe labelled fallback
//      (it never throws — an unknown cue becomes a tidy "draw here" frame).
//   2. Pure SVG / CSS so it renders identically on screen and in the PDF export
//      (no canvas, no external libs, crisp at any zoom, black-ink friendly).
//   3. Self-contained — only React. Drops into PackViewer with no new deps.
//
// Both interpreters also accept an explicit structured form so the generator
// can be precise when it wants to:  e.g.  "[graphic:numberline min=0 max=20 ticks=21]"
// or  "[answer:grid rows=3 cols=4]".  Free text still works as a fallback.
// ──────────────────────────────────────────────────────────────────────────
import React from "react";

// Inject the engine's print/layout CSS once (keeps the module drop-in — no
// dependency on a global stylesheet). Ensures graphics and answer zones don't
// get split across PDF pages and render crisply in black ink.
const ENGINE_CSS_ID = "ws-engine-css";
function ensureEngineCss() {
  if (typeof document === "undefined" || document.getElementById(ENGINE_CSS_ID)) return;
  const s = document.createElement("style");
  s.id = ENGINE_CSS_ID;
  s.textContent = `
    .ws-graphic, .ws-ans { break-inside: avoid; page-break-inside: avoid; }
    .ws-graphic svg { shape-rendering: geometricPrecision; }
    [data-worksheet-sheet] .ws-item { break-inside: avoid; page-break-inside: avoid; }
    @media print {
      .ws-ans { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .ws-graphic svg { max-width: 100% !important; }
    }
  `;
  document.head.appendChild(s);
}

// ── shared ink colours (print-safe greys/blacks) ──
const INK = "#1e293b";
const FAINT = "#94a3b8";
const HAIR = "#cbd5e1";
const RULE = "#e2e8f0";

// Parse "key=value key2=value2" out of a hint string.
function parseParams(s: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /(\w+)\s*=\s*("[^"]*"|'[^']*'|[^\s\]]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) out[m[1].toLowerCase()] = m[2].replace(/^['"]|['"]$/g, "");
  return out;
}
const num = (v: string | undefined, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

// Pull an explicit "[answer:KIND ...]" or "[graphic:KIND ...]" tag if present.
function explicitTag(hint: string, kind: "answer" | "graphic") {
  const m = hint.match(new RegExp(`\\[${kind}:([a-z_]+)([^\\]]*)\\]`, "i"));
  if (!m) return null;
  return { type: m[1].toLowerCase(), params: parseParams(m[2] || "") };
}

// ════════════════════════════════════════════════════════════════════════
//  ANSWER ZONES
// ════════════════════════════════════════════════════════════════════════
export function AnswerZone({ hint }: { hint: string }) {
  ensureEngineCss();
  const raw = (hint || "").trim();
  if (!raw) return <WritingLines n={2} />;

  const tag = explicitTag(raw, "answer");
  const t = raw.toLowerCase();
  const p = tag?.params || {};

  // Multiple-choice bubbles — "Circle: A B C D" / "choose true/false"
  const mc = raw.match(/(?:circle|choose|select|tick)[:\s]+(.+)/i);
  if (tag?.type === "mcq" || mc || /\btrue\s*\/?\s*false\b/i.test(t)) {
    let options: string[];
    if (p.options) options = p.options.split(/[,/|]/).map((s) => s.trim());
    else if (/\btrue\s*\/?\s*false\b/i.test(t)) options = ["True", "False"];
    else {
      const body = mc ? mc[1] : "";
      options = body.split(/[\s,/|]+/).filter(Boolean).slice(0, 8);
      if (options.length < 2) options = ["A", "B", "C", "D"];
    }
    return <MCQ options={options} />;
  }

  // A box / draw area — "Draw in the box", "Show your working"
  if (tag?.type === "box" || /\b(draw|sketch|diagram|picture|illustrat)/i.test(t)) {
    return <AnswerBox label={pickLabel(raw, "Draw here")} h={num(p.h, 120)} />;
  }
  if (tag?.type === "working" || /\b(working|show your|method|calculate|solve)\b/i.test(t)) {
    return <AnswerBox label="Show your working" h={num(p.h, 110)} grid />;
  }

  // A grid of answer cells — "grid", "table 3x4"
  if (tag?.type === "grid" || /\bgrid\b/i.test(t)) {
    return <CellGrid rows={num(p.rows, 3)} cols={num(p.cols, 4)} />;
  }

  // Fill-in blanks on one line — "Write here: ___"
  if (tag?.type === "blank" || /_{2,}|\bfill in\b|\bwrite (the )?(word|answer|number)\b/i.test(t)) {
    return <BlankRule width={num(p.w, 220)} />;
  }

  // Explicit number of lines — "answer_space: 4 lines"
  const linesMatch = raw.match(/(\d+)\s*lines?/i);
  if (tag?.type === "lines" || linesMatch || /\b(write|explain|describe|sentence|paragraph|answer)\b/i.test(t)) {
    const n = num(p.n, linesMatch ? Number(linesMatch[1]) : /paragraph|explain|describe/i.test(t) ? 4 : 2);
    return <WritingLines n={Math.min(Math.max(n, 1), 12)} />;
  }

  // Fallback: a single labelled rule that still reads as "answer goes here".
  return <WritingLines n={2} />;
}

function pickLabel(raw: string, fallback: string) {
  const cleaned = raw.replace(/\[[^\]]*\]/g, "").trim();
  return cleaned.length > 1 && cleaned.length < 60 ? cleaned.replace(/[:.]$/, "") : fallback;
}

function WritingLines({ n }: { n: number }) {
  return (
    <div className="ws-ans" style={{ marginTop: 6 }}>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} style={{ borderBottom: `1px solid ${HAIR}`, height: 26 }} />
      ))}
    </div>
  );
}

function BlankRule({ width }: { width: number }) {
  return (
    <span style={{ display: "inline-block", borderBottom: `1.5px solid ${INK}`, width, height: 18, verticalAlign: "bottom" }} />
  );
}

function AnswerBox({ label, h, grid }: { label: string; h: number; grid?: boolean }) {
  return (
    <div
      className="ws-ans"
      style={{
        marginTop: 6, height: h, border: `1.5px solid ${HAIR}`, borderRadius: 6,
        position: "relative",
        backgroundImage: grid
          ? `linear-gradient(${RULE} 1px, transparent 1px), linear-gradient(90deg, ${RULE} 1px, transparent 1px)`
          : undefined,
        backgroundSize: grid ? "22px 22px" : undefined,
      }}
    >
      <span style={{ position: "absolute", top: 5, left: 8, fontSize: 10, color: FAINT, textTransform: "uppercase", letterSpacing: ".04em" }}>
        {label}
      </span>
    </div>
  );
}

function CellGrid({ rows, cols }: { rows: number; cols: number }) {
  return (
    <div className="ws-ans" style={{ marginTop: 6, display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, border: `1.5px solid ${HAIR}`, borderRadius: 6, overflow: "hidden" }}>
      {Array.from({ length: rows * cols }).map((_, i) => (
        <div key={i} style={{ height: 34, borderRight: `1px solid ${RULE}`, borderBottom: `1px solid ${RULE}` }} />
      ))}
    </div>
  );
}

function MCQ({ options }: { options: string[] }) {
  return (
    <div className="ws-ans" style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: "10px 22px" }}>
      {options.map((o, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, color: INK }}>
          <span style={{ width: 16, height: 16, borderRadius: "50%", border: `1.5px solid ${INK}`, display: "inline-block" }} />
          {o}
        </span>
      ))}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════
//  EDUCATIONAL GRAPHICS
// ════════════════════════════════════════════════════════════════════════
export function EduGraphic({ cue }: { cue: string }) {
  ensureEngineCss();
  const raw = (cue || "").trim();
  if (!raw) return null;

  const tag = explicitTag(raw, "graphic");
  const t = raw.toLowerCase();
  const p = tag?.params || {};
  const type = tag?.type || detectType(t);

  switch (type) {
    case "numberline": return <NumberLine min={num(p.min, firstNum(t, 0))} max={num(p.max, secondNum(t, 10))} ticks={p.ticks ? num(p.ticks, 0) : undefined} />;
    case "tenframe": return <TenFrame count={num(p.count, 0)} frames={num(p.frames, /double|twenty|20/.test(t) ? 2 : 1)} />;
    case "placevalue": return <PlaceValue cols={(p.cols || "H T O").split(/\s+/)} />;
    case "clock": return <Clock h={num(p.h, firstNum(t, 3))} m={num(p.m, /half/.test(t) ? 30 : /quarter/.test(t) ? 15 : 0)} />;
    case "fraction": return <FractionBar parts={num(p.parts, secondNum(t, 4))} shaded={num(p.shaded, firstNum(t, 1))} />;
    case "array": return <DotArray rows={num(p.rows, firstNum(t, 3))} cols={num(p.cols, secondNum(t, 4))} />;
    case "grid": return <CoordGrid size={num(p.size, 8)} />;
    case "shape": return <Shape kind={p.kind || detectShape(t)} />;
    case "table": return <DataTable rows={num(p.rows, 3)} cols={num(p.cols, 3)} caption={p.caption} />;
    case "baseten": return <BaseTen tens={num(p.tens, firstNum(t, 2))} ones={num(p.ones, secondNum(t, 3))} />;
    case "bargraph": return <BarGraph bars={num(p.bars, 4)} />;
    case "thermometer": return <Thermometer />;
    default: return <GraphicFallback label={raw} />;
  }
}

function detectType(t: string): string {
  if (/number\s*line/.test(t)) return "numberline";
  if (/ten[\s-]?frame|tens? frame/.test(t)) return "tenframe";
  if (/place[\s-]?value|hundreds.*tens.*ones|\bH\s*T\s*O\b/i.test(t)) return "placevalue";
  if (/base[\s-]?ten|mab|dienes/.test(t)) return "baseten";
  if (/clock|o'?clock|tell.*time|analog/.test(t)) return "clock";
  if (/fraction|shade.*part|pie|equal parts/.test(t)) return "fraction";
  if (/array|rows? (of|and).*column|equal groups/.test(t)) return "array";
  if (/coordinate|cartesian|x[\s-]?y|plot.*point|grid paper/.test(t)) return "grid";
  if (/bar (graph|chart)|column graph/.test(t)) return "bargraph";
  if (/thermometer|temperature/.test(t)) return "thermometer";
  if (/table|data set|tally/.test(t)) return "table";
  if (/triangle|square|rectangle|circle|hexagon|pentagon|polygon|2d shape|3d shape|cube|prism/.test(t)) return "shape";
  return "unknown";
}
const nums = (t: string) => (t.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const firstNum = (t: string, d: number) => { const n = nums(t); return n.length ? n[0] : d; };
const secondNum = (t: string, d: number) => { const n = nums(t); return n.length > 1 ? n[1] : d; };
function detectShape(t: string): string {
  const known = ["triangle", "square", "rectangle", "circle", "hexagon", "pentagon", "cube", "cylinder"];
  return known.find((k) => t.includes(k)) || "rectangle";
}

// ── SVG primitives ──
const svgWrap = (w: number, h: number, children: React.ReactNode, label?: string) => (
  <figure className="ws-graphic" style={{ margin: "8px 0 4px", maxWidth: w }}>
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ maxWidth: w, height: "auto", display: "block" }} role="img">
      {children}
    </svg>
    {label && <figcaption style={{ fontSize: 10, color: FAINT, marginTop: 2 }}>{label}</figcaption>}
  </figure>
);

function NumberLine({ min, max, ticks }: { min: number; max: number; ticks?: number }) {
  const W = 460, H = 56, pad = 22;
  const span = Math.max(1, max - min);
  const count = ticks && ticks > 1 ? ticks : Math.min(span + 1, 21);
  const step = (W - pad * 2) / (count - 1);
  const labelEvery = count > 12 ? Math.ceil(count / 11) : 1;
  return svgWrap(W, H, (
    <>
      <line x1={pad} y1={H / 2} x2={W - pad} y2={H / 2} stroke={INK} strokeWidth={1.5} />
      <polygon points={`${W - pad + 8},${H / 2} ${W - pad},${H / 2 - 4} ${W - pad},${H / 2 + 4}`} fill={INK} />
      <polygon points={`${pad - 8},${H / 2} ${pad},${H / 2 - 4} ${pad},${H / 2 + 4}`} fill={INK} />
      {Array.from({ length: count }).map((_, i) => {
        const x = pad + i * step;
        const val = min + (span * i) / (count - 1);
        const show = i % labelEvery === 0 || i === count - 1;
        return (
          <g key={i}>
            <line x1={x} y1={H / 2 - 6} x2={x} y2={H / 2 + 6} stroke={INK} strokeWidth={1} />
            {show && <text x={x} y={H / 2 + 20} fontSize={11} fill={INK} textAnchor="middle">{Number.isInteger(val) ? val : val.toFixed(1)}</text>}
          </g>
        );
      })}
    </>
  ), `Number line ${min}–${max}`);
}

function TenFrame({ count, frames }: { count: number; frames: number }) {
  const cell = 26, gap = 3, W = (cell * 5) + gap * 6, fh = (cell * 2) + gap * 3;
  const H = fh * frames + (frames - 1) * 8;
  let drawn = 0;
  return svgWrap(W, H + 2, (
    <>
      {Array.from({ length: frames }).map((_, f) => {
        const oy = f * (fh + 8);
        return (
          <g key={f}>
            {Array.from({ length: 10 }).map((__, i) => {
              const r = Math.floor(i / 5), c = i % 5;
              const x = gap + c * (cell + gap), y = oy + gap + r * (cell + gap);
              const filled = drawn < count; if (filled) drawn++;
              return (
                <g key={i}>
                  <rect x={x} y={y} width={cell} height={cell} fill="none" stroke={INK} strokeWidth={1.2} />
                  {filled && <circle cx={x + cell / 2} cy={y + cell / 2} r={cell / 2 - 5} fill={INK} />}
                </g>
              );
            })}
          </g>
        );
      })}
    </>
  ), count ? `Ten frame — ${count}` : "Ten frame");
}

function PlaceValue({ cols }: { cols: string[] }) {
  const colW = 70, H = 96, W = colW * cols.length;
  return svgWrap(W, H, (
    <>
      {cols.map((c, i) => (
        <g key={i}>
          <rect x={i * colW} y={0} width={colW} height={H} fill="none" stroke={INK} strokeWidth={1.2} />
          <rect x={i * colW} y={0} width={colW} height={22} fill="#f1f5f9" stroke={INK} strokeWidth={1.2} />
          <text x={i * colW + colW / 2} y={15} fontSize={11} fontWeight={700} fill={INK} textAnchor="middle">{c}</text>
        </g>
      ))}
    </>
  ), "Place value chart");
}

function BaseTen({ tens, ones }: { tens: number; ones: number }) {
  const rod = 10, gap = 8, W = 320, H = 92;
  return svgWrap(W, H, (
    <>
      {Array.from({ length: Math.min(tens, 9) }).map((_, i) => (
        <g key={"t" + i}>
          {Array.from({ length: 10 }).map((__, j) => (
            <rect key={j} x={6 + i * (rod + 4)} y={6 + j * 8} width={rod} height={7} fill="#dbeafe" stroke={INK} strokeWidth={0.8} />
          ))}
        </g>
      ))}
      {Array.from({ length: Math.min(ones, 9) }).map((_, i) => (
        <rect key={"o" + i} x={6 + Math.min(tens, 9) * (rod + 4) + gap + (i % 5) * 11} y={6 + Math.floor(i / 5) * 11} width={8} height={8} fill="#bfdbfe" stroke={INK} strokeWidth={0.8} />
      ))}
    </>
  ), `Base-ten blocks — ${tens} tens, ${ones} ones`);
}

function Clock({ h, m }: { h: number; m: number }) {
  const R = 52, c = R + 6, W = (R + 6) * 2, H = W;
  const ang = (deg: number) => (deg - 90) * (Math.PI / 180);
  const hourAng = (h % 12) * 30 + m * 0.5, minAng = m * 6;
  const hx = c + Math.cos(ang(hourAng)) * R * 0.5, hy = c + Math.sin(ang(hourAng)) * R * 0.5;
  const mx = c + Math.cos(ang(minAng)) * R * 0.78, my = c + Math.sin(ang(minAng)) * R * 0.78;
  return svgWrap(W, H, (
    <>
      <circle cx={c} cy={c} r={R} fill="#fff" stroke={INK} strokeWidth={2} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = ang(i * 30), x1 = c + Math.cos(a) * (R - 6), y1 = c + Math.sin(a) * (R - 6);
        const x2 = c + Math.cos(a) * R, y2 = c + Math.sin(a) * R;
        const lx = c + Math.cos(a) * (R - 16), ly = c + Math.sin(a) * (R - 16);
        return <g key={i}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={1.5} /><text x={lx} y={ly + 4} fontSize={11} fill={INK} textAnchor="middle">{i === 0 ? 12 : i}</text></g>;
      })}
      <line x1={c} y1={c} x2={hx} y2={hy} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <line x1={c} y1={c} x2={mx} y2={my} stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <circle cx={c} cy={c} r={3} fill={INK} />
    </>
  ), `Clock — ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
}

function FractionBar({ parts, shaded }: { parts: number; shaded: number }) {
  const W = 300, H = 44, pw = W / Math.max(1, parts);
  return svgWrap(W, H, (
    <>
      {Array.from({ length: parts }).map((_, i) => (
        <rect key={i} x={i * pw} y={4} width={pw} height={H - 8} fill={i < shaded ? "#93c5fd" : "#fff"} stroke={INK} strokeWidth={1.4} />
      ))}
    </>
  ), `${shaded}/${parts}`);
}

function DotArray({ rows, cols }: { rows: number; cols: number }) {
  const d = 22, gap = 8, W = cols * (d + gap) + gap, H = rows * (d + gap) + gap;
  return svgWrap(W, H, (
    <>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <circle key={`${r}-${c}`} cx={gap + c * (d + gap) + d / 2} cy={gap + r * (d + gap) + d / 2} r={d / 2} fill="#bfdbfe" stroke={INK} strokeWidth={1.2} />
        ))
      )}
    </>
  ), `${rows} × ${cols} array`);
}

function CoordGrid({ size }: { size: number }) {
  const step = 26, pad = 20, W = size * step + pad * 2, H = W;
  const x0 = pad, y0 = H - pad;
  return svgWrap(W, H, (
    <>
      {Array.from({ length: size + 1 }).map((_, i) => (
        <g key={i}>
          <line x1={pad + i * step} y1={pad} x2={pad + i * step} y2={H - pad} stroke={i === 0 ? INK : RULE} strokeWidth={i === 0 ? 1.5 : 1} />
          <line x1={pad} y1={pad + i * step} x2={W - pad} y2={pad + i * step} stroke={i === size ? INK : RULE} strokeWidth={i === size ? 1.5 : 1} />
        </g>
      ))}
      {Array.from({ length: size + 1 }).map((_, i) => (
        <g key={"l" + i}>
          <text x={x0 + i * step} y={y0 + 14} fontSize={9} fill={FAINT} textAnchor="middle">{i}</text>
          {i > 0 && <text x={x0 - 8} y={y0 - i * step + 3} fontSize={9} fill={FAINT} textAnchor="middle">{i}</text>}
        </g>
      ))}
    </>
  ), "Coordinate grid");
}

function Shape({ kind }: { kind: string }) {
  const W = 120, H = 110, cx = 60, cy = 55;
  let el: React.ReactNode;
  switch (kind) {
    case "triangle": el = <polygon points="60,12 108,98 12,98" fill="#eff6ff" stroke={INK} strokeWidth={1.6} />; break;
    case "circle": el = <circle cx={cx} cy={cy} r={44} fill="#eff6ff" stroke={INK} strokeWidth={1.6} />; break;
    case "square": el = <rect x={18} y={13} width={84} height={84} fill="#eff6ff" stroke={INK} strokeWidth={1.6} />; break;
    case "hexagon": { const pts = Array.from({ length: 6 }).map((_, i) => { const a = (i * 60 - 30) * Math.PI / 180; return `${cx + 44 * Math.cos(a)},${cy + 44 * Math.sin(a)}`; }).join(" "); el = <polygon points={pts} fill="#eff6ff" stroke={INK} strokeWidth={1.6} />; break; }
    case "pentagon": { const pts = Array.from({ length: 5 }).map((_, i) => { const a = (i * 72 - 90) * Math.PI / 180; return `${cx + 44 * Math.cos(a)},${cy + 44 * Math.sin(a)}`; }).join(" "); el = <polygon points={pts} fill="#eff6ff" stroke={INK} strokeWidth={1.6} />; break; }
    case "cube": el = <g fill="#eff6ff" stroke={INK} strokeWidth={1.5}><rect x={20} y={30} width={56} height={56} /><polygon points="20,30 40,12 96,12 76,30" /><polygon points="76,30 96,12 96,68 76,86" /></g>; break;
    case "cylinder": el = <g fill="#eff6ff" stroke={INK} strokeWidth={1.5}><ellipse cx={cx} cy={22} rx={34} ry={11} /><path d="M26,22 V88 a34,11 0 0 0 68,0 V22" fill="#eff6ff" /><ellipse cx={cx} cy={22} rx={34} ry={11} fill="#eff6ff" /></g>; break;
    default: el = <rect x={10} y={25} width={100} height={60} fill="#eff6ff" stroke={INK} strokeWidth={1.6} />;
  }
  return svgWrap(W, H, el, kind.charAt(0).toUpperCase() + kind.slice(1));
}

function DataTable({ rows, cols, caption }: { rows: number; cols: number; caption?: string }) {
  const cw = 78, ch = 28, W = cols * cw, H = (rows + 1) * ch;
  return svgWrap(W, H, (
    <>
      {Array.from({ length: rows + 1 }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <rect key={`${r}-${c}`} x={c * cw} y={r * ch} width={cw} height={ch} fill={r === 0 ? "#f1f5f9" : "#fff"} stroke={INK} strokeWidth={1} />
        ))
      )}
    </>
  ), caption || "Data table");
}

function BarGraph({ bars }: { bars: number }) {
  const W = 280, H = 150, pad = 26, bw = (W - pad * 2) / bars;
  return svgWrap(W, H, (
    <>
      <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke={INK} strokeWidth={1.5} />
      <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke={INK} strokeWidth={1.5} />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={pad - 3} y1={H - pad - i * ((H - pad * 2) / 5)} x2={pad} y2={H - pad - i * ((H - pad * 2) / 5)} stroke={INK} />
      ))}
      {Array.from({ length: bars }).map((_, i) => (
        <rect key={i} x={pad + i * bw + bw * 0.18} y={pad + 20} width={bw * 0.64} height={H - pad - (pad + 20)} fill="none" stroke={HAIR} strokeWidth={1} strokeDasharray="3 3" />
      ))}
    </>
  ), "Bar graph (students plot data)");
}

function Thermometer() {
  const W = 60, H = 160;
  return svgWrap(W, H, (
    <>
      <rect x={24} y={10} width={12} height={120} rx={6} fill="#fff" stroke={INK} strokeWidth={1.5} />
      <circle cx={30} cy={138} r={14} fill="#fff" stroke={INK} strokeWidth={1.5} />
      {Array.from({ length: 11 }).map((_, i) => (
        <g key={i}><line x1={36} y1={16 + i * 11} x2={42} y2={16 + i * 11} stroke={INK} /><text x={46} y={19 + i * 11} fontSize={8} fill={FAINT}>{100 - i * 10}</text></g>
      ))}
    </>
  ), "Thermometer");
}

function GraphicFallback({ label }: { label: string }) {
  // Unknown cue → a tidy framed "draw/insert" area that still names what's needed.
  return (
    <figure className="ws-graphic" style={{ margin: "8px 0 4px" }}>
      <div style={{ border: `1.5px dashed ${HAIR}`, borderRadius: 8, padding: "16px 14px", minHeight: 70, display: "flex", flexDirection: "column", justifyContent: "center", background: "#fafbfc" }}>
        <span style={{ fontSize: 10, color: FAINT, textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 4 }}>Visual</span>
        <span style={{ fontSize: 12.5, color: INK }}>{label}</span>
      </div>
    </figure>
  );
}
