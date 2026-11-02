"use client";

import type { DocumentStudioProposal } from "@/app/lib/ai/types";

function safeFilename(title: string) {
  return title.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").slice(0, 72) || "svobodex-document";
}

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export async function exportStudioDocument(proposal: DocumentStudioProposal) {
  const base = safeFilename(proposal.title);
  if (proposal.kind === "word") {
    const { Document, HeadingLevel, Packer, Paragraph, TextRun } = await import("docx");
    const document = new Document({
      sections: [{ children: [
        new Paragraph({ text: proposal.title, heading: HeadingLevel.TITLE }),
        new Paragraph({ children: [new TextRun({ text: proposal.summary, italics: true })] }),
        ...proposal.sections.flatMap((section) => [
          new Paragraph({ text: section.heading, heading: HeadingLevel.HEADING_1 }),
          new Paragraph(section.body),
        ]),
      ] }],
    });
    download(await Packer.toBlob(document), `${base}.docx`);
    return;
  }
  if (proposal.kind === "excel") {
    const XLSX = await import("xlsx");
    const worksheet = XLSX.utils.aoa_to_sheet([
      [proposal.title], [proposal.summary], [], ["Section", "Notes"],
      ...proposal.sections.map((section) => [section.heading, section.body]),
    ]);
    worksheet["!cols"] = [{ wch: 28 }, { wch: 90 }];
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "SvobodeX Draft");
    XLSX.writeFile(workbook, `${base}.xlsx`);
    return;
  }
  const PptxGenJS = (await import("pptxgenjs")).default;
  const presentation = new PptxGenJS();
  presentation.layout = "LAYOUT_WIDE";
  presentation.author = "SvobodeX";
  presentation.title = proposal.title;
  const titleSlide = presentation.addSlide();
  titleSlide.background = { color: "08142E" };
  titleSlide.addText(proposal.title, { x: 0.75, y: 1.2, w: 11.8, h: 0.7, fontFace: "Aptos Display", fontSize: 30, bold: true, color: "FFFFFF" });
  titleSlide.addText(proposal.summary, { x: 0.8, y: 2.1, w: 10.8, h: 1.1, fontFace: "Aptos", fontSize: 17, color: "B8D4F1" });
  proposal.sections.forEach((section, index) => {
    const slide = presentation.addSlide();
    slide.background = { color: "0B1833" };
    slide.addText(`${index + 1}. ${section.heading}`, { x: 0.7, y: 0.65, w: 11.6, h: 0.55, fontFace: "Aptos Display", fontSize: 25, bold: true, color: "6DE9E5" });
    slide.addText(section.body, { x: 0.85, y: 1.65, w: 10.9, h: 4.9, fontFace: "Aptos", fontSize: 18, color: "F4F8FF", valign: "top" });
  });
  await presentation.writeFile({ fileName: `${base}.pptx` });
}
