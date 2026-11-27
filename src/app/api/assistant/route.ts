import { getSiteContent } from "@/lib/content";
import { answerPortfolioQuestion } from "@/lib/assistant";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { question?: unknown };
    const question =
      typeof body.question === "string" ? body.question.trim().slice(0, 500) : "";

    if (question.length < 2) {
      return Response.json(
        { error: "Ask a question with at least a few characters." },
        { status: 400 },
      );
    }

    const content = await getSiteContent();
    const result = answerPortfolioQuestion(question, content);

    return Response.json(result);
  } catch {
    return Response.json(
      { error: "The assistant is temporarily unavailable." },
      { status: 500 },
    );
  }
}