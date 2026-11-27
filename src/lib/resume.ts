import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { SiteContent } from "@/content/site";

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN = 52;

type TextOptions = {
  x: number;
  y: number;
  maxWidth: number;
  font: PDFFont;
  size: number;
  lineHeight?: number;
  color?: ReturnType<typeof rgb>;
};

function wrapText(
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    const width = font.widthOfTextAtSize(candidate, size);
    if (width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }

  if (current) lines.push(current);
  return lines;
}

function drawWrappedText(page: PDFPage, text: string, options: TextOptions): number {
  const {
    x,
    y,
    maxWidth,
    font,
    size,
    lineHeight = size * 1.55,
    color = rgb(0.08, 0.1, 0.14),
  } = options;

  let cursor = y;
  const paragraphs = text.split("\n");

  for (const paragraph of paragraphs) {
    if (!paragraph.trim()) {
      cursor -= lineHeight * 0.55;
      continue;
    }
    const lines = wrapText(paragraph, font, size, maxWidth);
    for (const line of lines) {
      page.drawText(line, {
        x,
        y: cursor,
        size,
        font,
        color,
      });
      cursor -= lineHeight;
    }
    cursor -= lineHeight * 0.2;
  }

  return cursor;
}

export async function generateResumePdf(content: SiteContent): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const mono = await pdf.embedFont(StandardFonts.Courier);

  const page = pdf.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  const ink = rgb(0.03, 0.04, 0.07);
  const muted = rgb(0.38, 0.42, 0.49);
  const accent = rgb(0.18, 0.49, 0.96);
  const line = rgb(0.86, 0.88, 0.91);

  let y = PAGE_HEIGHT - MARGIN;

  page.drawText(content.profile.name.toUpperCase(), {
    x: MARGIN,
    y,
    size: 26,
    font: bold,
    color: ink,
  });
  y -= 24;

  page.drawText(content.profile.headline, {
    x: MARGIN,
    y,
    size: 10.5,
    font: regular,
    color: accent,
  });
  y -= 18;

  page.drawText(
    `${content.profile.location}  |  ${content.profile.email}  |  ${content.profile.availability}`,
    {
      x: MARGIN,
      y,
      size: 8.5,
      font: mono,
      color: muted,
    },
  );
  y -= 18;

  page.drawLine({
    start: { x: MARGIN, y },
    end: { x: PAGE_WIDTH - MARGIN, y },
    thickness: 1,
    color: line,
  });
  y -= 24;

  const section = (title: string) => {
    page.drawText(title.toUpperCase(), {
      x: MARGIN,
      y,
      size: 9,
      font: bold,
      color: accent,
    });
    y -= 14;
  };

  section("Profile");
  y = drawWrappedText(page, content.profile.shortBio, {
    x: MARGIN,
    y,
    maxWidth: PAGE_WIDTH - MARGIN * 2,
    font: regular,
    size: 9.5,
    lineHeight: 14,
  });
  y -= 8;

  section("Education");
  y = drawWrappedText(
    page,
    `${content.education.institution}\n${content.education.department}  |  ${content.education.level}  |  ${content.education.period}`,
    {
      x: MARGIN,
      y,
      maxWidth: PAGE_WIDTH - MARGIN * 2,
      font: regular,
      size: 9.5,
      lineHeight: 14,
    },
  );
  y -= 8;

  section("Experience");
  y = drawWrappedText(
    page,
    `${content.experience.company}\n${content.experience.department}  |  ${content.experience.role}  |  ${content.experience.duration}`,
    {
      x: MARGIN,
      y,
      maxWidth: PAGE_WIDTH - MARGIN * 2,
      font: regular,
      size: 9.5,
      lineHeight: 14,
    },
  );
  y = drawWrappedText(page, content.experience.summary, {
    x: MARGIN,
    y: y - 4,
    maxWidth: PAGE_WIDTH - MARGIN * 2,
    font: regular,
    size: 8.5,
    lineHeight: 12,
    color: muted,
  });
  y -= 8;

  section("Technical Focus");
  const skillSummary = content.skills
    .map((category) => `${category.name}: ${category.skills.map((s) => s.name).join(", ")}`)
    .join("\n");
  y = drawWrappedText(page, skillSummary, {
    x: MARGIN,
    y,
    maxWidth: PAGE_WIDTH - MARGIN * 2,
    font: regular,
    size: 8.8,
    lineHeight: 12.5,
  });
  y -= 8;

  section("Selected Projects");
  for (const project of content.projects.filter((p) => p.featured)) {
    y = drawWrappedText(
      page,
      `${project.name} — ${project.tagline} (${project.status})`,
      {
        x: MARGIN,
        y,
        maxWidth: PAGE_WIDTH - MARGIN * 2,
        font: bold,
        size: 9,
        lineHeight: 13,
      },
    );
    y = drawWrappedText(page, project.description, {
      x: MARGIN,
      y: y - 2,
      maxWidth: PAGE_WIDTH - MARGIN * 2,
      font: regular,
      size: 8,
      lineHeight: 11,
      color: muted,
    });
    y -= 6;
  }

  if (y < 80) {
    const nextPage = pdf.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    y = PAGE_HEIGHT - MARGIN;
    drawWrappedText(nextPage, "Abdussamad Suleiman", {
      x: MARGIN,
      y,
      maxWidth: PAGE_WIDTH - MARGIN * 2,
      font: bold,
      size: 12,
      lineHeight: 16,
    });
    y -= 24;
    section("Contact");
    y = drawWrappedText(nextPage, `${content.contact.email}\n${content.contact.collaboration}`, {
      x: MARGIN,
      y,
      maxWidth: PAGE_WIDTH - MARGIN * 2,
      font: regular,
      size: 9,
      lineHeight: 14,
    });
  }

  const pages = pdf.getPages();
  pages.forEach((p, index) => {
    p.drawText("Generated from the Abdussamad portfolio", {
      x: MARGIN,
      y: 28,
      size: 7,
      font: mono,
      color: muted,
    });
    p.drawText(`${index + 1}`, {
      x: PAGE_WIDTH - MARGIN - 8,
      y: 28,
      size: 7,
      font: mono,
      color: muted,
    });
  });

  pdf.setTitle(`${content.profile.name} — Resume`);
  pdf.setAuthor(content.profile.name);
  pdf.setSubject("Professional resume generated from the portfolio content");

  return pdf.save();
}