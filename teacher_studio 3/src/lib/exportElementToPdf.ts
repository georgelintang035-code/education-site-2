/**
 * Export any DOM element (sheet/preview) to a multi-page A4 PDF.
 * Used by the Worksheet Maker, Resource Creator, and demo pages so
 * every printable resource on the site can also be downloaded.
 */
export async function exportElementToPdf(
  el: HTMLElement,
  opts: { filename?: string; orientation?: "portrait" | "landscape" } = {},
) {
  const { filename = "resource", orientation = "portrait" } = opts;

  const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);

  // Hide on-screen-only chrome while we capture.
  const style = document.createElement("style");
  style.textContent = `
    .no-print { display: none !important; }
    [data-empty-placeholder] { display: none !important; }
    [data-resource-sheet], [data-worksheet-sheet] { box-shadow: none !important; }
  `;
  document.head.appendChild(style);
  await new Promise<void>((r) => requestAnimationFrame(() => r()));

  try {
    const bg = getComputedStyle(el).backgroundColor || "#ffffff";
    const canvas = await html2canvas(el, {
      scale: 2,
      useCORS: true,
      backgroundColor: bg,
      logging: false,
      windowWidth: el.scrollWidth,
      windowHeight: el.scrollHeight,
    });

    const pdf = new jsPDF({ orientation, unit: "mm", format: "a4", compress: true });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();

    // Fit canvas width to page width, paginate vertically.
    const imgW = pageW;
    const imgH = (canvas.height * imgW) / canvas.width;
    const pageCanvasH = (canvas.width * pageH) / pageW; // height in source-pixels per page

    let rendered = 0;
    let pageIndex = 0;
    while (rendered < canvas.height) {
      const sliceH = Math.min(pageCanvasH, canvas.height - rendered);
      const slice = document.createElement("canvas");
      slice.width = canvas.width;
      slice.height = sliceH;
      const ctx = slice.getContext("2d");
      if (!ctx) break;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, slice.width, slice.height);
      ctx.drawImage(canvas, 0, rendered, canvas.width, sliceH, 0, 0, canvas.width, sliceH);
      const data = slice.toDataURL("image/jpeg", 0.92);
      if (pageIndex > 0) pdf.addPage("a4", orientation);
      const drawH = (sliceH * imgW) / canvas.width;
      pdf.addImage(data, "JPEG", 0, 0, imgW, drawH, undefined, "FAST");
      rendered += sliceH;
      pageIndex += 1;
    }

    const safe = filename.replace(/[^a-z0-9\-_ ]/gi, "").trim() || "resource";
    pdf.save(`${safe}.pdf`);
  } finally {
    style.remove();
  }
}