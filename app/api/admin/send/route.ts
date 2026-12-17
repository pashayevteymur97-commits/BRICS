import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySession } from "@/lib/admin-auth";
import { fillTemplate, isEmail, toHtml, type Recipient } from "@/lib/mail-template";
import { site } from "@/data/site";

const MAX_PER_REQUEST = 50; // Resend's batch endpoint takes up to 100.

export async function POST(request: Request) {
  const store = await cookies();
  if (!(await verifySession(store.get(SESSION_COOKIE)?.value))) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL;
  const replyTo = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from) {
    return NextResponse.json({ ok: false, error: "mail-not-configured" }, { status: 503 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    subject?: unknown;
    body?: unknown;
    recipients?: unknown;
  };
  const subject = typeof body.subject === "string" ? body.subject.slice(0, 200) : "";
  const text = typeof body.body === "string" ? body.body.slice(0, 20000) : "";
  const recipients = (Array.isArray(body.recipients) ? body.recipients : [])
    .filter((r): r is Recipient => typeof r === "object" && r !== null && typeof r.email === "string" && isEmail(r.email))
    .slice(0, MAX_PER_REQUEST);

  if (!subject.trim() || !text.trim() || recipients.length === 0) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const unsubscribeAddress = replyTo || from.replace(/^.*<|>$/g, "");
  const footer = `${site.name} · ${site.phoneDisplay}\nBu məktubları almaq istəmirsinizsə, "STOP" sözü ilə cavab yazın və siyahıdan çıxarılacaqsınız.`;

  const emails = recipients.map((r) => {
    const personalText = fillTemplate(text, r);
    return {
      from,
      to: [r.email.trim()],
      reply_to: replyTo ? [replyTo] : undefined,
      subject: fillTemplate(subject, r),
      html: toHtml(personalText, footer),
      text: `${personalText}\n\n--\n${footer}`,
      headers: { "List-Unsubscribe": `<mailto:${unsubscribeAddress}?subject=STOP>` },
    };
  });

  const res = await fetch("https://api.resend.com/emails/batch", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(emails),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("Resend batch failed", res.status, detail);
    return NextResponse.json({ ok: false, error: "provider", detail: detail.slice(0, 300) }, { status: 502 });
  }
  return NextResponse.json({ ok: true, sent: emails.length });
}
