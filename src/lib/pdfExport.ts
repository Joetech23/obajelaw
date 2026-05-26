/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Renders each .deed-page element individually onto its own A4 PDF page.
 * This avoids html2pdf's single-canvas slicing which creates phantom blank pages.
 */

const CANVAS_OPTS = {
  scale: 2,
  useCORS: true,
  letterRendering: true,
  backgroundColor: "#ffffff",
  logging: false,
};

async function pagesToPdf(
  wrapperId: string
): Promise<{ jsPDF: any; pdf: any }> {
  const [{ default: jsPDFClass }, { default: html2canvas }] =
    await Promise.all([
      import("jspdf"),
      import("html2canvas"),
    ]);

  const wrapper = document.getElementById(wrapperId);
  if (!wrapper) throw new Error("Wrapper not found: " + wrapperId);

  const pages = Array.from(
    wrapper.querySelectorAll<HTMLElement>(".deed-page")
  );
  if (pages.length === 0) throw new Error("No .deed-page elements found");

  // A4 in mm
  const PAGE_W = 210;
  const PAGE_H = 297;

  const pdf = new jsPDFClass({
    unit: "mm",
    format: "a4",
    orientation: "portrait",
    compress: true,
  });

  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];

    // Capture this single page as a canvas
    const canvas = await html2canvas(page, {
      ...CANVAS_OPTS,
      // Force the capture width to match the element's own width
      width: page.offsetWidth,
      height: page.offsetHeight,
      windowWidth: page.offsetWidth,
    });

    const imgData = canvas.toDataURL("image/jpeg", 0.98);

    // Add a new PDF page for every page after the first
    if (i > 0) pdf.addPage("a4", "portrait");

    // Stretch image to fill the full A4 page
    pdf.addImage(imgData, "JPEG", 0, 0, PAGE_W, PAGE_H, undefined, "FAST");
  }

  return { jsPDF: jsPDFClass, pdf };
}

export async function downloadAsPdf(
  wrapperId: string,
  fileName: string
): Promise<void> {
  const { pdf } = await pagesToPdf(wrapperId);
  pdf.save(fileName);
}

export async function getPdfBlob(wrapperId: string): Promise<Blob> {
  const { pdf } = await pagesToPdf(wrapperId);
  return pdf.output("blob") as Blob;
}
