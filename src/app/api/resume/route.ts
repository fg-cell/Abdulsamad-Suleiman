import { getSiteContent } from "@/lib/content";
import { generateResumePdf } from "@/lib/resume";

export const runtime = "nodejs";

export async function GET() {
  try {
    const content = await getSiteContent();
    const bytes = await generateResumePdf(content);

    return new Response(Buffer.from(bytes), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="Abdussamad-Suleiman-Resume.pdf"',
        "Cache-Control": "public, max-age=300",
      },
    });
  } catch (error) {
    console.error("Resume generation failed", error);
    return Response.json(
      { error: "The resume could not be generated right now." },
      { status: 500 },
    );
  }
}