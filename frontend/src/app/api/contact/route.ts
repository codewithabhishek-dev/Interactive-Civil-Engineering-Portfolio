import { NextResponse } from "next/server";
import { contactSchema, fieldErrors } from "@/lib/validation/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const recentRequests = new Map<string, number[]>();

/** Best-effort, per-instance limiter. Use a shared store if the site needs stronger guarantees. */
function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (recentRequests.get(key) ?? []).filter(
    (t) => now - t < WINDOW_MS,
  );
  recent.push(now);
  recentRequests.set(key, recent);
  return recent.length > MAX_REQUESTS_PER_WINDOW;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error(
      "[contact] RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL must be set.",
    );
    return NextResponse.json(
      {
        error:
          "The contact form is not available right now. Please email directly instead.",
      },
      { status: 503 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    // A filled honeypot is reported as success so bots get no signal.
    if (parsed.error.issues.some((issue) => issue.path[0] === "website")) {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        fields: fieldErrors(parsed.error),
      },
      { status: 400 },
    );
  }

  const { name, email, subject, message } = parsed.data;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: subject || `New portfolio enquiry from ${name}`,
        html: `<p><strong>${escapeHtml(name)}</strong> (${escapeHtml(email)})</p><p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>`,
      }),
    });

    if (!response.ok) {
      console.error(
        "[contact] Email provider rejected the message:",
        response.status,
        await response.text(),
      );
      return NextResponse.json(
        { error: "Your message could not be sent. Please try again later." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("[contact] Email provider request failed:", error);
    return NextResponse.json(
      { error: "Your message could not be sent. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
