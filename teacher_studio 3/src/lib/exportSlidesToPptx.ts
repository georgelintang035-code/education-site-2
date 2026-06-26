// ──────────────────────────────────────────────────────────────────────────
// exportSlidesToPptx — turns a generated SlideDeck into a downloadable .pptx
// using pptxgenjs. Wide layout, speaker notes included.
// ──────────────────────────────────────────────────────────────────────────
import type { SlideDeck } from "./studioTypes";

const NAVY = "0F2E4C";
const BLUE = "2563EB";
const LIGHT = "F1F5F9";
const TEXT = "1E293B";
const MUTED = "64748B";

function safeName(s: string): string {
  return (s || "slides").replace(/[^a-z0-9\-_ ]/gi, "").trim() || "slides";
}

export async function exportSlidesToPptx(deck: SlideDeck) {
  const { default: pptxgen } = await import("pptxgenjs");
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
  pptx.title = deck.title || "Lesson slides";

  // ── Title slide ──
  const title = pptx.addSlide();
  title.background = { color: NAVY };
  title.addText(deck.title || "Lesson", {
    x: 0.7, y: 2.4, w: 11.9, h: 1.6,
    fontSize: 40, bold: true, color: "FFFFFF", align: "left",
  });
  if (deck.subtitle) {
    title.addText(deck.subtitle, {
      x: 0.7, y: 4.0, w: 11.9, h: 0.8,
      fontSize: 20, color: "CBD5E1", align: "left",
    });
  }

  // ── Content slides ──
  for (const slide of deck.slides || []) {
    const s = pptx.addSlide();
    s.background = { color: "FFFFFF" };

    // Accent bar
    s.addShape(pptx.ShapeType.rect, {
      x: 0, y: 0, w: 13.333, h: 0.25, fill: { color: BLUE },
    });

    // Slide-type tag
    s.addText((slide.slide_type || "").replace(/_/g, " ").toUpperCase(), {
      x: 0.6, y: 0.5, w: 12, h: 0.4,
      fontSize: 11, color: MUTED, bold: true, charSpacing: 2,
    });

    // Title
    s.addText(slide.title || "", {
      x: 0.6, y: 0.95, w: 12.1, h: 0.9,
      fontSize: 28, bold: true, color: NAVY, align: "left",
    });

    // Body — prefer structured bullets/columns; fall back to body text.
    let bullets: string[] = [];
    if (Array.isArray(slide.bullets) && slide.bullets.length) {
      bullets = slide.bullets.map((t: string) => String(t).trim()).filter(Boolean);
    } else if (Array.isArray(slide.columns) && slide.columns.length) {
      bullets = slide.columns.flatMap((c: { heading: string; points: string[] }) =>
        [c.heading, ...(c.points || []).map((p) => `  • ${p}`)],
      );
    } else {
      bullets = (slide.body || "").split(/\n+/).map((t) => t.trim()).filter(Boolean);
    }
    if (bullets.length) {
      s.addText(
        bullets.map((b) => ({ text: b, options: { bullet: true, breakLine: true } })),
        {
          x: 0.8, y: 2.0, w: 8.6, h: 4.6,
          fontSize: 18, color: TEXT, valign: "top", lineSpacingMultiple: 1.2,
        },
      );
    }

    // Visual suggestion panel (right column)
    if (slide.visual_suggestion) {
      s.addShape(pptx.ShapeType.roundRect, {
        x: 9.7, y: 2.0, w: 3.0, h: 3.0, fill: { color: LIGHT },
        line: { color: "E2E8F0", width: 1 }, rectRadius: 0.1,
      });
      s.addText("VISUAL", {
        x: 9.9, y: 2.2, w: 2.6, h: 0.3, fontSize: 10, bold: true, color: MUTED, charSpacing: 1,
      });
      s.addText(slide.visual_suggestion, {
        x: 9.9, y: 2.6, w: 2.6, h: 2.3, fontSize: 12, color: TEXT, valign: "top",
      });
    }

    // Interaction tag (footer)
    if (slide.interaction_type && slide.interaction_type !== "none") {
      s.addText(`Interaction: ${slide.interaction_type.replace(/_/g, " ")}`, {
        x: 0.8, y: 6.8, w: 8, h: 0.4, fontSize: 12, italic: true, color: BLUE,
      });
    }

    // Speaker notes
    if (slide.speaker_notes) s.addNotes(slide.speaker_notes);
  }

  await pptx.writeFile({ fileName: `${safeName(deck.title)}.pptx` });
}
