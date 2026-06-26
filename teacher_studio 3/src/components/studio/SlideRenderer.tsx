// ──────────────────────────────────────────────────────────────────────────
// SlideRenderer — renders a Slide as a real, designed 16:9 slide rather than a
// text card. Picks a layout (title / big idea / bullets / two-column / diagram /
// vocabulary / question / steps / compare), applies a clean visual style, and
// draws maths visuals via the worksheet EduGraphic engine when a graphic_cue is
// present. Degrades gracefully: older slides without the new fields still render
// (we infer a sensible layout from slide_type and split the body into bullets).
// ──────────────────────────────────────────────────────────────────────────
import type { Slide, SlideDeck } from "@/lib/studioTypes";
import { EduGraphic } from "./WorksheetEngine";

// A palette of accent colours assigned by slide index for visual rhythm.
const ACCENTS = ["#2563eb", "#0f766e", "#7c3aed", "#b91c1c", "#c2410c", "#0369a1"];

function inferLayout(s: Slide): NonNullable<Slide["layout"]> {
  if (s.layout) return s.layout;
  const t = (s.slide_type || "").toLowerCase();
  if (/title|cover|intro/.test(t)) return "title";
  if (/big.?idea|key.?idea|concept|hook/.test(t)) return "big_idea";
  if (/vocab/.test(t)) return "vocabulary";
  if (/question|discuss|think/.test(t)) return "question";
  if (/compar|versus|vs/.test(t)) return "compare";
  if (/step|process|how.?to|method/.test(t)) return "steps";
  if (/diagram|visual|model/.test(t) || s.graphic_cue) return "diagram";
  return "bullets";
}

// Turn a free-text body into bullet points if no explicit bullets given.
function bodyToBullets(body: string): string[] {
  if (!body) return [];
  const byLine = body.split(/\n+/).map((l) => l.replace(/^[-•*]\s*/, "").trim()).filter(Boolean);
  if (byLine.length > 1) return byLine;
  // otherwise split long sentences
  return body.split(/(?<=[.?!])\s+/).map((s) => s.trim()).filter(Boolean);
}

export function SlideRenderer({ slide, index }: { slide: Slide; index: number }) {
  const layout = inferLayout(slide);
  const accent = slide.accent || ACCENTS[index % ACCENTS.length];
  const bullets = slide.bullets?.length ? slide.bullets : bodyToBullets(slide.body);

  return (
    <div
      className="slide-16x9"
      style={{
        position: "relative", width: "100%", aspectRatio: "16 / 9",
        background: "#ffffff", borderRadius: 12, overflow: "hidden",
        border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(15,23,42,.06)",
        display: "flex", flexDirection: "column",
      }}
    >
      {/* accent bar */}
      <div style={{ height: 6, background: accent, flexShrink: 0 }} />
      <div style={{ flex: 1, padding: "5% 6%", display: "flex", flexDirection: "column", minHeight: 0 }}>
        {renderLayout(layout, slide, bullets, accent)}
      </div>
      {/* slide number */}
      <div style={{ position: "absolute", bottom: 8, right: 12, fontSize: 11, color: "#cbd5e1" }}>{slide.slide_number}</div>
    </div>
  );
}

function renderLayout(layout: string, s: Slide, bullets: string[], accent: string) {
  const Title = ({ size = 26 }: { size?: number }) => (
    <h3 style={{ margin: 0, fontSize: `clamp(16px, ${size / 9}vw, ${size}px)`, fontWeight: 800, color: "#0f172a", lineHeight: 1.15 }}>{s.title}</h3>
  );

  switch (layout) {
    case "title":
      return (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 10 }}>
          <div style={{ width: 48, height: 4, background: accent, borderRadius: 99 }} />
          <h3 style={{ margin: 0, fontSize: "clamp(20px, 4vw, 38px)", fontWeight: 900, color: "#0f172a", lineHeight: 1.1 }}>{s.title}</h3>
          {s.body && <p style={{ margin: 0, fontSize: "clamp(12px, 1.8vw, 18px)", color: "#64748b" }}>{s.body}</p>}
        </div>
      );

    case "big_idea":
      return (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", gap: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: accent }}>Big idea</span>
          <h3 style={{ margin: 0, fontSize: "clamp(18px, 3.4vw, 32px)", fontWeight: 800, color: "#0f172a", lineHeight: 1.2, maxWidth: "85%" }}>{s.title}</h3>
          {s.body && <p style={{ margin: 0, fontSize: "clamp(12px, 1.7vw, 17px)", color: "#475569", maxWidth: "80%" }}>{s.body}</p>}
        </div>
      );

    case "question":
      return (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
          <span style={{ fontSize: 30, lineHeight: 1, color: accent }}>?</span>
          <h3 style={{ margin: 0, fontSize: "clamp(16px, 2.8vw, 28px)", fontWeight: 700, color: "#0f172a", lineHeight: 1.25 }}>{s.title}</h3>
          {bullets.length > 0 && (
            <ul style={{ margin: 0, paddingLeft: 22 }}>{bullets.slice(0, 4).map((b, i) => (
              <li key={i} style={{ fontSize: "clamp(12px, 1.6vw, 16px)", color: "#475569", marginBottom: 4 }}>{b}</li>
            ))}</ul>
          )}
        </div>
      );

    case "diagram":
      return (
        <>
          <Title />
          <div style={{ flex: 1, display: "flex", gap: "4%", alignItems: "center", marginTop: 8, minHeight: 0 }}>
            {bullets.length > 0 && (
              <ul style={{ flex: 1, margin: 0, paddingLeft: 20 }}>{bullets.slice(0, 5).map((b, i) => (
                <li key={i} style={{ fontSize: "clamp(11px, 1.5vw, 15px)", color: "#334155", marginBottom: 6 }}>{b}</li>
              ))}</ul>
            )}
            <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", maxHeight: "100%" }}>
              {s.graphic_cue ? <EduGraphic cue={s.graphic_cue} /> : <VisualPlaceholder text={s.visual_suggestion} />}
            </div>
          </div>
        </>
      );

    case "two_column":
    case "compare": {
      const cols = s.columns?.length ? s.columns : [
        { heading: "Column A", points: bullets.slice(0, Math.ceil(bullets.length / 2)) },
        { heading: "Column B", points: bullets.slice(Math.ceil(bullets.length / 2)) },
      ];
      return (
        <>
          <Title />
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: `repeat(${Math.min(cols.length, 3)}, 1fr)`, gap: "4%", marginTop: 10, minHeight: 0 }}>
            {cols.slice(0, 3).map((c, i) => (
              <div key={i} style={{ border: "1px solid #e2e8f0", borderRadius: 8, padding: "8px 10px", overflow: "hidden" }}>
                <div style={{ fontSize: "clamp(11px,1.5vw,15px)", fontWeight: 700, color: accent, marginBottom: 4 }}>{c.heading}</div>
                <ul style={{ margin: 0, paddingLeft: 16 }}>{(c.points || []).slice(0, 5).map((p, j) => (
                  <li key={j} style={{ fontSize: "clamp(10px,1.3vw,14px)", color: "#475569", marginBottom: 3 }}>{p}</li>
                ))}</ul>
              </div>
            ))}
          </div>
        </>
      );
    }

    case "steps":
      return (
        <>
          <Title />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6, marginTop: 10, justifyContent: "center" }}>
            {bullets.slice(0, 5).map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ flexShrink: 0, width: 26, height: 26, borderRadius: "50%", background: accent, color: "#fff", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                <span style={{ fontSize: "clamp(11px,1.5vw,16px)", color: "#334155" }}>{b}</span>
              </div>
            ))}
          </div>
        </>
      );

    case "vocabulary":
      return (
        <>
          <Title />
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 10, alignContent: "start" }}>
            {bullets.slice(0, 6).map((b, i) => {
              const [term, ...rest] = b.split(/[:–-]/);
              return (
                <div key={i} style={{ background: "#f8fafc", borderRadius: 8, padding: "6px 10px" }}>
                  <span style={{ fontWeight: 700, color: "#0f172a", fontSize: "clamp(11px,1.4vw,15px)" }}>{term?.trim()}</span>
                  {rest.length > 0 && <div style={{ fontSize: "clamp(10px,1.2vw,13px)", color: "#64748b" }}>{rest.join("-").trim()}</div>}
                </div>
              );
            })}
          </div>
        </>
      );

    default: // bullets
      return (
        <>
          <Title />
          {s.graphic_cue ? (
            <div style={{ flex: 1, display: "flex", gap: "4%", marginTop: 8, minHeight: 0 }}>
              <ul style={{ flex: 1, margin: 0, paddingLeft: 22 }}>{bullets.slice(0, 6).map((b, i) => (
                <li key={i} style={{ fontSize: "clamp(11px,1.6vw,17px)", color: "#334155", marginBottom: 6 }}>{b}</li>
              ))}</ul>
              <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}><EduGraphic cue={s.graphic_cue} /></div>
            </div>
          ) : (
            <ul style={{ flex: 1, margin: 0, paddingLeft: 22, marginTop: 8, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              {bullets.slice(0, 6).map((b, i) => (
                <li key={i} style={{ fontSize: "clamp(12px,1.7vw,18px)", color: "#334155", marginBottom: 8 }}>{b}</li>
              ))}
            </ul>
          )}
        </>
      );
  }
}

function VisualPlaceholder({ text }: { text: string }) {
  return (
    <div style={{ border: "1.5px dashed #cbd5e1", borderRadius: 10, padding: "14px 12px", textAlign: "center", background: "#fafbfc", maxWidth: "100%" }}>
      <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: ".05em", color: "#94a3b8", marginBottom: 4 }}>Visual</div>
      <div style={{ fontSize: 12, color: "#475569" }}>{text || "Add an image here"}</div>
    </div>
  );
}

// A simple thumbnail strip + main stage viewer for a deck.
export function DeckThumbnails({ deck }: { deck: SlideDeck }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {deck.slides.map((s, i) => (
        <SlideRenderer key={s.slide_number} slide={s} index={i} />
      ))}
    </div>
  );
}
