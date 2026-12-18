import { NextResponse } from "next/server";
import { contactSchema, fieldErrors } from "@/lib/validation/contact";

const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";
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

export async function POST(request: Request) {
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey || !privateKey) {
    console.error(
      "[contact] EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY and EMAILJS_PRIVATE_KEY must be set.",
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
    const response = await fetch(EMAILJS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        accessToken: privateKey,
        template_params: {
          from_name: name,
          reply_to: email,
          subject: subject || `New portfolio enquiry from ${name}`,
          message,
        },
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
