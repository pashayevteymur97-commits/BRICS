import { NextResponse } from "next/server";
import { MIN_FILL_TIME_MS, validateContact, type ContactInput } from "@/lib/contact";
import { site } from "@/data/site";

type Body = Partial<ContactInput> & { website?: string; elapsed?: number; locale?: string };

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Spam protection: honeypot filled in or form sent too quickly.
  // Answer "ok" so bots don't learn they were blocked.
  if (body.website || (typeof body.elapsed === "number" && body.elapsed < MIN_FILL_TIME_MS)) {
    return NextResponse.json({ ok: true });
  }

  const input: ContactInput = {
    name: String(body.name ?? "").slice(0, 100),
    email: String(body.email ?? "").slice(0, 200),
    phone: String(body.phone ?? "").slice(0, 30),
    service: String(body.service ?? "").slice(0, 100),
    message: String(body.message ?? "").slice(0, 5000),
    consent: body.consent === true,
  };
  if (Object.keys(validateContact(input)).length > 0) {
    return NextResponse.json({ ok: false }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`;
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  const rows: [string, string][] = [
    ["Name", input.name],
    ["Email", input.email],
    ["Phone", input.phone || "—"],
    ["Service", input.service || "—"],
    ["Language", String(body.locale ?? "—")],
  ];
  const html = `
    <h2>New request from the website</h2>
    <table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escape(v)}</td></tr>`).join("")}</table>
    <p style="white-space:pre-wrap">${escape(input.message)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${input.message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: input.email,
      subject: `New request: ${input.name}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
