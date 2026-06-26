// ──────────────────────────────────────────────────────────────────────────
// exportPack — additional export formats beyond PDF/PPTX.
//
//   exportPackToDocx(pack)  → a real .docx (Word) file
//   exportPackToHtml(pack)  → a self-contained interactive .html file
//
// Word uses the `docx` npm package (add it in Lovable: it's a standard, widely
// used library). The HTML export has NO dependencies — it builds a styled,
// self-contained page with collapsible lessons that opens in any browser and
// prints cleanly. Both run fully client-side.
// ──────────────────────────────────────────────────────────────────────────
import type { TeacherPack, LessonPlan } from "./studioTypes";

// ── small helpers ──
function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500);
}
function esc(s: unknown): string {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function packTitle(pack: TeacherPack): string {
  return pack?.unit_overview?.unit_title || pack?.meta?.topic || pack?.meta?.subject || "Teacher pack";
}

// ════════════════════════════════════════════════════════════════════════
//  WORD (.docx)
// ════════════════════════════════════════════════════════════════════════
export async function exportPackToDocx(pack: TeacherPack): Promise<void> {
  // Dynamic import so the app only loads the (sizeable) docx lib on demand.
  const docx = await import("docx");
  const { Document, Packer, Paragraph, HeadingLevel, TextRun } = docx;

  const children: InstanceType<typeof Paragraph>[] = [];
  const H = (text: string, level: (typeof HeadingLevel)[keyof typeof HeadingLevel]) =>
    new Paragraph({ text, heading: level });
  const P = (text: string, opts?: { bold?: boolean; italics?: boolean; bullet?: boolean }) =>
    new Paragraph({
      children: [new TextRun({ text, bold: opts?.bold, italics: opts?.italics })],
      bullet: opts?.bullet ? { level: 0 } : undefined,
    });

  children.push(H(packTitle(pack), HeadingLevel.TITLE));
  const meta = pack.meta;
  if (meta) children.push(P(`${meta.subject || ""} · ${(meta.year_levels || []).join(", ")}${meta.topic ? " · " + meta.topic : ""}`, { italics: true }));

  // Unit overview
  if (pack.unit_overview) {
    const u = pack.unit_overview;
    children.push(H("Unit overview", HeadingLevel.HEADING_1));
    if (u.rationale) children.push(P(u.rationale));
    if (u.big_ideas?.length) { children.push(P("Big ideas", { bold: true })); u.big_ideas.forEach((b) => children.push(P(b, { bullet: true }))); }
    if (u.lesson_sequence?.length) {
      children.push(P("Lesson sequence", { bold: true }));
      u.lesson_sequence.forEach((l) => children.push(P(`Lesson ${l.lesson_number}: ${l.focus} — ${l.outcome}`, { bullet: true })));
    }
  }

  // Lessons
  (pack.lesson_plans || []).forEach((lp, i) => {
    children.push(H(`Lesson ${i + 1}: ${lp.title}`, HeadingLevel.HEADING_1));
    children.push(P(`${lp.duration_minutes} min · ${lp.year_level}`, { italics: true }));

    children.push(H("Learning intentions", HeadingLevel.HEADING_2));
    (lp.learning_intentions || []).forEach((x) => children.push(P(x, { bullet: true })));
    children.push(H("Success criteria", HeadingLevel.HEADING_2));
    (lp.success_criteria || []).forEach((x) => children.push(P(x, { bullet: true })));

    if (lp.materials?.length) {
      children.push(H("Materials", HeadingLevel.HEADING_2));
      lp.materials.forEach((m) => children.push(P(`${m.item} — ${m.quantity}${m.notes ? " (" + m.notes + ")" : ""}`, { bullet: true })));
    }

    children.push(H("Lesson sequence", HeadingLevel.HEADING_2));
    (lp.lesson_structure || []).forEach((ph) => {
      children.push(P(`${ph.phase} (${ph.duration_minutes} min)`, { bold: true }));
      if (ph.teacher_actions?.length) { children.push(P("Teacher:", { italics: true })); ph.teacher_actions.forEach((a) => children.push(P(a, { bullet: true }))); }
      if (ph.student_actions?.length) { children.push(P("Students:", { italics: true })); ph.student_actions.forEach((a) => children.push(P(a, { bullet: true }))); }
      if (ph.key_questions?.length) { children.push(P("Key questions:", { italics: true })); ph.key_questions.forEach((q) => children.push(P(q, { bullet: true }))); }
      if (ph.formative_assessment) children.push(P(`Check: ${ph.formative_assessment}`, { italics: true }));
    });

    children.push(H("Differentiation", HeadingLevel.HEADING_2));
    ([["below", "Support"], ["at", "Core"], ["above", "Extension"], ["eald", "EAL/D"]] as const).forEach(([k, label]) => {
      const arr = (lp.differentiation as unknown as Record<string, string[]>)?.[k] || [];
      if (arr.length) { children.push(P(label, { bold: true })); arr.forEach((x) => children.push(P(x, { bullet: true }))); }
    });

    const extras: [string, string | undefined][] = [
      ["Practical activity", lp.practical_activity], ["Homework", lp.homework],
      ["Extension", lp.extension_task], ["Support", lp.support_task], ["Exit ticket", lp.exit_ticket],
    ];
    extras.forEach(([label, val]) => { if (val) { children.push(H(label, HeadingLevel.HEADING_2)); children.push(P(val)); } });

    if (lp.suggested_resources?.length) {
      children.push(H("Suggested resources", HeadingLevel.HEADING_2));
      lp.suggested_resources.forEach((r) => children.push(P(`[${r.type}] ${r.title} — ${r.detail}`, { bullet: true })));
    }
    if (lp.teacher_notes) { children.push(H("Teacher notes", HeadingLevel.HEADING_2)); children.push(P(lp.teacher_notes)); }
  });

  const doc = new Document({ sections: [{ children }] });
  const blob = await Packer.toBlob(doc);
  downloadBlob(blob, `${slug(packTitle(pack))}.docx`);
}

function slug(s: string) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "teacher-pack"; }

// ════════════════════════════════════════════════════════════════════════
//  INTERACTIVE HTML (self-contained, no deps)
// ════════════════════════════════════════════════════════════════════════
export function exportPackToHtml(pack: TeacherPack): void {
  const lessons = (pack.lesson_plans || []).map((lp, i) => lessonHtml(lp, i)).join("\n");
  const u = pack.unit_overview;
  const unitHtml = u ? `
    <section class="card">
      <h2>Unit overview</h2>
      ${u.rationale ? `<p>${esc(u.rationale)}</p>` : ""}
      ${u.big_ideas?.length ? `<h3>Big ideas</h3><ul>${u.big_ideas.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
      ${u.lesson_sequence?.length ? `<h3>Lesson sequence</h3><ol>${u.lesson_sequence.map((l) => `<li><b>${esc(l.focus)}</b> — ${esc(l.outcome)}</li>`).join("")}</ol>` : ""}
    </section>` : "";

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(packTitle(pack))}</title>
<style>
  :root{--blue:#2563eb;--ink:#1e293b;--slate:#64748b;--line:#e2e8f0;--bg:#f8fafc}
  *{box-sizing:border-box}
  body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:var(--ink);margin:0;background:var(--bg);line-height:1.55}
  .wrap{max-width:820px;margin:0 auto;padding:32px 20px 80px}
  header{border-bottom:3px solid var(--blue);padding-bottom:14px;margin-bottom:22px}
  h1{font-size:26px;margin:0 0 4px} .sub{color:var(--slate);font-size:14px}
  .card{background:#fff;border:1px solid var(--line);border-radius:12px;padding:18px 20px;margin-bottom:16px}
  h2{font-size:18px;margin:0 0 6px;color:var(--blue)} h3{font-size:14px;margin:14px 0 4px;color:#334155}
  ul,ol{margin:6px 0;padding-left:20px} li{margin:2px 0;font-size:14px}
  .lesson-head{display:flex;align-items:center;justify-content:space-between;cursor:pointer;gap:10px}
  .lesson-head:hover h2{text-decoration:underline}
  .badge{display:inline-block;background:var(--blue);color:#fff;font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px}
  .meta{color:var(--slate);font-size:12px}
  .phase{border:1px solid var(--line);border-radius:8px;padding:10px 12px;margin:8px 0}
  .phase b{font-size:14px} .grid{display:grid;gap:14px} @media(min-width:560px){.grid.two{grid-template-columns:1fr 1fr}}
  .pill{display:inline-block;font-size:11px;font-weight:600;color:#fff;border-radius:99px;padding:1px 8px;margin-right:4px}
  .body{display:none} .open .body{display:block}
  .chev{transition:transform .15s} .open .chev{transform:rotate(90deg)}
  .res{font-size:13px;border:1px solid var(--line);border-radius:7px;padding:6px 9px;margin:4px 0}
  .restype{font-size:10px;text-transform:uppercase;color:var(--slate);font-weight:700;margin-right:6px}
  @media print{.body{display:block!important}.chev{display:none}body{background:#fff}.card{break-inside:avoid}}
  .toolbar{display:flex;gap:8px;margin-bottom:16px}
  .btn{font:inherit;font-size:13px;font-weight:600;border:1px solid var(--line);background:#fff;border-radius:8px;padding:7px 12px;cursor:pointer}
  .btn:hover{background:#fff}
</style></head>
<body><div class="wrap">
  <header>
    <h1>${esc(packTitle(pack))}</h1>
    <div class="sub">${esc(pack.meta?.subject || "")} · ${esc((pack.meta?.year_levels || []).join(", "))}${pack.meta?.topic ? " · " + esc(pack.meta.topic) : ""}</div>
  </header>
  <div class="toolbar no-print">
    <button class="btn" onclick="document.querySelectorAll('.lesson').forEach(e=>e.classList.add('open'))">Expand all</button>
    <button class="btn" onclick="document.querySelectorAll('.lesson').forEach(e=>e.classList.remove('open'))">Collapse all</button>
    <button class="btn" onclick="window.print()">Print / PDF</button>
  </div>
  ${unitHtml}
  ${lessons}
  <p class="meta" style="text-align:center;margin-top:30px">Generated by Teacher Studio · interactive export</p>
</div>
<script>
  document.querySelectorAll('.lesson-head').forEach(h=>h.addEventListener('click',()=>h.parentElement.classList.toggle('open')));
  // open the first lesson by default
  var first=document.querySelector('.lesson'); if(first) first.classList.add('open');
</script>
</body></html>`;

  downloadBlob(new Blob([html], { type: "text/html;charset=utf-8" }), `${slug(packTitle(pack))}.html`);
}

function lessonHtml(lp: LessonPlan, i: number): string {
  const diff = ([["below", "Support", "#f59e0b"], ["at", "Core", "#2563eb"], ["above", "Extension", "#16a34a"], ["eald", "EAL/D", "#7c3aed"]] as const)
    .map(([k, label, color]) => {
      const arr = (lp.differentiation as unknown as Record<string, string[]>)?.[k] || [];
      return arr.length ? `<div><span class="pill" style="background:${color}">${label}</span><ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";
    }).join("");

  const phases = (lp.lesson_structure || []).map((ph) => `
    <div class="phase">
      <b>${esc(ph.phase)}</b> <span class="meta">${ph.duration_minutes} min</span>
      <div class="grid two" style="margin-top:6px">
        ${ph.teacher_actions?.length ? `<div><div class="meta">Teacher</div><ul>${ph.teacher_actions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>` : ""}
        ${ph.student_actions?.length ? `<div><div class="meta">Students</div><ul>${ph.student_actions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>` : ""}
      </div>
      ${ph.key_questions?.length ? `<div class="meta" style="margin-top:6px">Key questions</div><ul>${ph.key_questions.map((q) => `<li><i>${esc(q)}</i></li>`).join("")}</ul>` : ""}
      ${ph.formative_assessment ? `<div style="color:var(--blue);font-size:13px;margin-top:4px">Check: ${esc(ph.formative_assessment)}</div>` : ""}
    </div>`).join("");

  const resources = lp.suggested_resources?.length
    ? `<h3>Suggested resources</h3>${lp.suggested_resources.map((r) => `<div class="res"><span class="restype">${esc(r.type)}</span>${esc(r.title)} — ${esc(r.detail)}</div>`).join("")}`
    : "";

  return `
  <section class="card lesson">
    <div class="lesson-head">
      <div><span class="badge">Lesson ${i + 1}</span> <span class="meta">${lp.duration_minutes} min · ${esc(lp.year_level)}</span><h2 style="margin-top:4px">${esc(lp.title)}</h2></div>
      <span class="chev">▶</span>
    </div>
    <div class="body">
      <div class="grid two">
        <div><h3>Learning intentions</h3><ul>${(lp.learning_intentions || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div><h3>Success criteria</h3><ul>${(lp.success_criteria || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
      </div>
      ${lp.materials?.length ? `<h3>Materials</h3><ul>${lp.materials.map((m) => `<li>${esc(m.item)} — ${esc(m.quantity)}${m.notes ? " (" + esc(m.notes) + ")" : ""}</li>`).join("")}</ul>` : ""}
      <h3>Lesson sequence</h3>${phases}
      <h3>Differentiation</h3><div class="grid two">${diff}</div>
      ${lp.exit_ticket ? `<h3>Exit ticket</h3><p>${esc(lp.exit_ticket)}</p>` : ""}
      ${resources}
      ${lp.teacher_notes ? `<h3>Teacher notes</h3><p>${esc(lp.teacher_notes)}</p>` : ""}
    </div>
  </section>`;
}
