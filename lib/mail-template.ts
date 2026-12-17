/** Shared by the admin panel (preview) and the send route (real e-mails). */

export type Recipient = { email: string; company?: string; name?: string };

export const PLACEHOLDERS = ["{{company}}", "{{name}}", "{{email}}"] as const;

export function fillTemplate(text: string, r: Recipient): string {
  return text
    .replaceAll("{{company}}", r.company?.trim() || "")
    .replaceAll("{{name}}", r.name?.trim() || "")
    .replaceAll("{{email}}", r.email);
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Plain text with blank lines between paragraphs -> simple, client-safe HTML. */
export function toHtml(body: string, footer: string): string {
  const paragraphs = body
    .trim()
    .split(/\n{2,}/)
    .map((p) => `<p style="margin:0 0 16px">${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
    .join("");
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#222;max-width:600px">${paragraphs}<hr style="border:0;border-top:1px solid #ddd;margin:24px 0 12px"><p style="margin:0;font-size:12px;color:#777">${escapeHtml(footer).replace(/\n/g, "<br>")}</p></div>`;
}

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
