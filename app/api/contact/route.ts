// Contact form handler. Sends the message through Resend's REST API.
//
// Env:
//   RESEND_API_KEY  required. Without it the route answers 503 and the form
//                   offers a direct email link instead.
//   CONTACT_TO      inbox that receives messages (default: siteConfig.email)
//   CONTACT_FROM    verified Resend sender (default: Resend's test sender,
//                   which only delivers to the Resend account's own address)
import { siteConfig } from "@/lib/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 120, email: 254, message: 5000 };

function str(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled: pretend success so bots don't retry.
  if (str(body.company, 200)) return Response.json({ ok: true });

  const name = str(body.name, LIMITS.name);
  const email = str(body.email, LIMITS.email);
  const message = str(body.message, LIMITS.message);

  if (!name) return Response.json({ error: "Please add your name." }, { status: 422 });
  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: "Please add a valid email." }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set");
    return Response.json(
      { error: "The form isn’t connected yet." },
      { status: 503 },
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? siteConfig.email],
      reply_to: email,
      subject: `Hello from ${name}`,
      text: `${message || "(no message)"}\n\n— ${name} (${email})`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return Response.json(
      { error: "Your message couldn’t be sent." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
