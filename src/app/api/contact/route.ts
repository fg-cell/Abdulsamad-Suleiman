import { isValidEmail } from "@/lib/utils";
import {
  createSupabasePublicClient,
  createSupabaseServiceClient,
} from "@/lib/supabase/server";

export const runtime = "nodejs";

const WINDOW_MS = 60_000;
const MAX_MESSAGES = 5;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_MESSAGES;
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret,
          response: token,
          remoteip: ip,
        }),
      },
    );
    const result = (await response.json()) as { success?: boolean };
    return Boolean(result.success);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (rateLimited(ip)) {
      return Response.json(
        { error: "Too many messages. Please wait a minute and try again." },
        { status: 429 },
      );
    }

    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
    const email =
      typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
    const subject =
      typeof body.subject === "string" ? body.subject.trim().slice(0, 200) : "";
    const message =
      typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const turnstileToken =
      typeof body.turnstileToken === "string" ? body.turnstileToken : "";

    if (company) {
      return Response.json({ success: true });
    }

    if (name.length < 2) {
      return Response.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }
    if (message.length < 12) {
      return Response.json(
        { error: "Please add a little more detail to your message." },
        { status: 400 },
      );
    }

    if (!(await verifyTurnstile(turnstileToken, ip))) {
      return Response.json(
        { error: "Verification failed. Please try again." },
        { status: 400 },
      );
    }

    const serviceClient = createSupabaseServiceClient();
    const client = serviceClient ?? createSupabasePublicClient();

    if (!client) {
      return Response.json(
        {
          error:
            "The contact backend is not configured yet. Add Supabase environment variables to enable message delivery.",
        },
        { status: 503 },
      );
    }

    const { error } = await client.from("contact_messages").insert({
      name,
      email,
      subject: subject || "Portfolio inquiry",
      message,
    });

    if (error) {
      console.error("Contact insert failed", error);
      return Response.json(
        { error: "The message could not be saved. Please try again later." },
        { status: 500 },
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact request failed", error);
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}