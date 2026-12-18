import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { validateContact, type LeadPayload } from "@/lib/leads";

export const runtime = "nodejs";

const env = (key: string) => process.env[key]?.trim() ?? "";

/** "propertyType" → "Property type" */
const label = (key: string) => {
  const words = key.replace(/([A-Z])/g, " $1").toLowerCase().trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/**
 * Receives every website lead (contact, home search, showing, valuation) and
 * emails it over SMTP. Set these in the Vercel project's environment variables:
 *   SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD, TO_EMAIL, FROM_EMAIL
 *
 * If they are missing the route answers 503 so the form tells the visitor to
 * call instead — a lead is never silently dropped or faked as "sent".
 */
export async function POST(req: Request) {
  let body: LeadPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const lead: LeadPayload = {
    source: clean(body?.source, 120) || "Website",
    name: clean(body?.name, 200),
    phone: clean(body?.phone, 40),
    email: clean(body?.email, 320),
    details: Object.fromEntries(
      Object.entries(body?.details ?? {})
        .slice(0, 30)
        .map(([k, v]) => [clean(k, 60), clean(v)]),
    ),
  };

  const errors = validateContact(lead);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "validation", fields: errors }, { status: 422 });
  }

  const host = env("SMTP_HOST");
  const user = env("SMTP_USER");
  const pass = env("SMTP_PASSWORD");
  const to = env("TO_EMAIL");
  if (!host || !user || !pass || !to) {
    console.error("Lead not sent: SMTP environment variables are missing");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const port = Number(env("SMTP_PORT")) || 465;
  const secure = env("SMTP_SECURE") ? env("SMTP_SECURE").toLowerCase() === "true" : port === 465;

  const rows = [
    ["Form", lead.source],
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ...Object.entries(lead.details ?? {})
      .filter(([, v]) => v)
      .map(([k, v]) => [label(k), v]),
  ];

  try {
    const transport = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
    await transport.sendMail({
      from: { name: "Cindy Baird Website", address: env("FROM_EMAIL") || user },
      to,
      // Replying to the notification goes straight to the visitor.
      replyTo: { name: lead.name, address: lead.email },
      subject: `New website lead: ${lead.name} (${lead.source})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Lead delivery failed", err);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}
