"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { fillTemplate, isEmail, PLACEHOLDERS } from "@/lib/mail-template";

/*
 * Mail panel. Contacts, templates and history are kept in this browser
 * (localStorage). Use "CSV yüklə" to back them up or move to another computer.
 */

type Contact = { id: string; email: string; company: string; name: string; group: string };
type Template = { id: string; name: string; subject: string; body: string };
type HistoryItem = { id: string; date: string; subject: string; sent: number; failed: number };

const KEYS = { contacts: "brics.contacts", templates: "brics.templates", history: "brics.history" };
const CHUNK = 50;

const uid = () => Math.random().toString(36).slice(2, 10);

function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      // localStorage can only be read after hydration, so this runs once on mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {}
    setLoaded(true);
  }, [key]);
  useEffect(() => {
    if (loaded) localStorage.setItem(key, JSON.stringify(value));
  }, [key, value, loaded]);
  return [value, setValue] as const;
}

const starterTemplate: Template = {
  id: "starter",
  name: "Əməkdaşlıq təklifi",
  subject: "{{company}} üçün interyer dizayn əməkdaşlığı",
  body: `Hörmətli {{company}} komandası,

Biz BRICS Interior, Bakıda fəaliyyət göstərən interyer dizayn studiyasıyıq. Yaşayış kompleksləri, ofislər və ictimai məkanlar üçün dizayn layihələri, 3D vizualizasiya və müəllif nəzarəti xidmətləri göstəririk.

Tikinti layihələrinizdə interyer həlləri üzrə tərəfdaş kimi sizinlə əməkdaşlıq etmək istərdik. İşlərimizlə saytımızda tanış ola bilərsiniz.

Qısa görüş və ya zəng üçün uyğun vaxtınızı bildirsəniz, şad olarıq.

Hörmətlə,
Teymur
BRICS Interior`,
};

/** Splits CSV/TSV/semicolon text into contacts. Accepts "email", "company,email" or "company,email,name". */
function parseContacts(text: string, group: string): Contact[] {
  const out: Contact[] = [];
  for (const line of text.split(/\r?\n/)) {
    const cells = line.split(/[,;\t]/).map((c) => c.trim().replace(/^"|"$/g, ""));
    const emailIndex = cells.findIndex((c) => isEmail(c));
    if (emailIndex === -1) continue;
    const others = cells.filter((_, i) => i !== emailIndex);
    out.push({ id: uid(), email: cells[emailIndex].toLowerCase(), company: others[0] ?? "", name: others[1] ?? "", group });
  }
  return out;
}

function toCsv(contacts: Contact[]) {
  const q = (s: string) => `"${s.replace(/"/g, '""')}"`;
  return ["company,email,name,group", ...contacts.map((c) => [c.company, c.email, c.name, c.group].map(q).join(","))].join("\n");
}

const tabs = [
  { id: "contacts", label: "Kontaktlar" },
  { id: "templates", label: "Şablonlar" },
  { id: "send", label: "Göndər" },
  { id: "history", label: "Tarixçə" },
] as const;
type Tab = (typeof tabs)[number]["id"];

export function MailPanel() {
  const [tab, setTab] = useState<Tab>("contacts");
  const [contacts, setContacts] = useStored<Contact[]>(KEYS.contacts, []);
  const [templates, setTemplates] = useStored<Template[]>(KEYS.templates, [starterTemplate]);
  const [history, setHistory] = useStored<HistoryItem[]>(KEYS.history, []);
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-6">
        <div>
          <p className="text-lg font-light tracking-[0.35em] uppercase">BRICS</p>
          <p className="mt-1 text-sm text-muted">Admin panel · Mail sistemi</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/az" className="btn-outline min-h-10 px-5">
            Sayta bax
          </Link>
          <button type="button" onClick={logout} className="btn-outline min-h-10 px-5">
            Çıxış
          </button>
        </div>
      </header>

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Bölmələr">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            aria-pressed={tab === t.id}
            className={`rounded-full border px-5 py-2 text-xs tracking-[0.14em] uppercase transition-colors ${
              tab === t.id ? "border-ink bg-ink text-paper" : "border-ink/20 text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {t.label}
            {t.id === "contacts" ? ` (${contacts.length})` : t.id === "templates" ? ` (${templates.length})` : ""}
          </button>
        ))}
      </nav>

      <div className="mt-8">
        {tab === "contacts" && <ContactsTab contacts={contacts} setContacts={setContacts} />}
        {tab === "templates" && <TemplatesTab templates={templates} setTemplates={setTemplates} sample={contacts[0]} />}
        {tab === "send" && (
          <SendTab
            contacts={contacts}
            templates={templates}
            onDone={(item) => setHistory((h) => [item, ...h].slice(0, 200))}
          />
        )}
        {tab === "history" && <HistoryTab history={history} clear={() => setHistory([])} />}
      </div>
    </div>
  );
}

/* ─── Contacts ─────────────────────────────────────────────────────────── */

function ContactsTab({
  contacts,
  setContacts,
}: {
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
}) {
  const [query, setQuery] = useState("");
  const [importText, setImportText] = useState("");
  const [group, setGroup] = useState("Tikinti şirkətləri");
  const [message, setMessage] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return contacts.filter((c) => [c.email, c.company, c.name, c.group].some((v) => v.toLowerCase().includes(q)));
  }, [contacts, query]);

  function addMany(list: Contact[]) {
    const existing = new Set(contacts.map((c) => c.email));
    const fresh = list.filter((c) => !existing.has(c.email) && existing.add(c.email));
    setContacts((all) => [...all, ...fresh]);
    setMessage(`${fresh.length} yeni kontakt əlavə olundu${list.length - fresh.length ? `, ${list.length - fresh.length} təkrar ötürüldü` : ""}.`);
  }

  function onAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim().toLowerCase();
    if (!isEmail(email)) return setMessage("E-poçt ünvanı düzgün deyil.");
    addMany([
      {
        id: uid(),
        email,
        company: String(data.get("company") ?? "").trim(),
        name: String(data.get("name") ?? "").trim(),
        group: String(data.get("group") ?? "").trim(),
      },
    ]);
    e.currentTarget.reset();
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    addMany(parseContacts(await file.text(), group));
    e.target.value = "";
  }

  function exportCsv() {
    const blob = new Blob([toCsv(contacts)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `brics-kontaktlar-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <section className="space-y-8 lg:col-span-4">
        <form onSubmit={onAdd} className="space-y-4 border border-ink/10 bg-sand p-5">
          <h2 className="text-lg">Kontakt əlavə et</h2>
          <input name="company" placeholder="Şirkət adı" className="field" />
          <input name="email" type="email" required placeholder="E-poçt *" className="field" />
          <input name="name" placeholder="Əlaqə şəxsi" className="field" />
          <input name="group" placeholder="Qrup" defaultValue="Tikinti şirkətləri" className="field" />
          <button type="submit" className="btn-primary w-full">
            Əlavə et
          </button>
        </form>

        <div className="space-y-4 border border-ink/10 bg-sand p-5">
          <h2 className="text-lg">Toplu yükləmə</h2>
          <p className="text-xs leading-relaxed text-muted">
            Hər sətirdə bir kontakt: <code>Şirkət, email, Ad</code>. Excel-dən CSV kimi saxlayıb faylı da seçə bilərsiniz.
          </p>
          <input value={group} onChange={(e) => setGroup(e.target.value)} placeholder="Qrup" className="field" />
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            rows={5}
            placeholder={"ABC İnşaat, info@abc.az, Elvin\nXYZ Construction, office@xyz.az"}
            className="field resize-y"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                addMany(parseContacts(importText, group));
                setImportText("");
              }}
            >
              Siyahını əlavə et
            </button>
            <label className="btn-outline cursor-pointer">
              CSV fayl seç
              <input type="file" accept=".csv,.txt,text/csv" onChange={onFile} className="sr-only" />
            </label>
          </div>
        </div>
        {message ? (
          <p role="status" className="text-sm text-sage">
            {message}
          </p>
        ) : null}
      </section>

      <section className="lg:col-span-8">
        <div className="flex flex-wrap items-center gap-3">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Axtar…" className="field max-w-xs" />
          <span className="text-sm text-muted">{filtered.length} kontakt</span>
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={exportCsv} disabled={!contacts.length} className="btn-outline min-h-10 px-4 disabled:opacity-40">
              CSV yüklə
            </button>
            <button
              type="button"
              disabled={!contacts.length}
              onClick={() => confirm("Bütün kontaktlar silinsin?") && setContacts([])}
              className="btn-outline min-h-10 px-4 disabled:opacity-40"
            >
              Hamısını sil
            </button>
          </div>
        </div>

        {filtered.length ? (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="text-xs tracking-[0.14em] text-muted uppercase">
                <tr className="border-b border-ink/10">
                  <th className="py-3 pr-4 font-normal">Şirkət</th>
                  <th className="py-3 pr-4 font-normal">E-poçt</th>
                  <th className="py-3 pr-4 font-normal">Ad</th>
                  <th className="py-3 pr-4 font-normal">Qrup</th>
                  <th className="py-3 font-normal">
                    <span className="sr-only">Sil</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-b border-ink/5">
                    <td className="py-3 pr-4">{c.company || "—"}</td>
                    <td className="py-3 pr-4">{c.email}</td>
                    <td className="py-3 pr-4 text-muted">{c.name || "—"}</td>
                    <td className="py-3 pr-4 text-muted">{c.group || "—"}</td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setContacts((all) => all.filter((x) => x.id !== c.id))}
                        className="text-xs text-muted hover:text-red-400"
                      >
                        Sil
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-10 text-sm text-muted">Hələ kontakt yoxdur. Soldakı formadan və ya CSV ilə əlavə edin.</p>
        )}
      </section>
    </div>
  );
}

/* ─── Templates ────────────────────────────────────────────────────────── */

function TemplatesTab({
  templates,
  setTemplates,
  sample,
}: {
  templates: Template[];
  setTemplates: React.Dispatch<React.SetStateAction<Template[]>>;
  sample?: Contact;
}) {
  const [activeId, setActiveId] = useState(templates[0]?.id ?? "");
  const active = templates.find((t) => t.id === activeId);
  const preview = sample ?? { email: "info@numune.az", company: "Nümunə İnşaat MMC", name: "Elvin" };

  const update = (patch: Partial<Template>) =>
    setTemplates((all) => all.map((t) => (t.id === activeId ? { ...t, ...patch } : t)));

  function create() {
    const t: Template = { id: uid(), name: "Yeni şablon", subject: "", body: "" };
    setTemplates((all) => [...all, t]);
    setActiveId(t.id);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <aside className="space-y-2 lg:col-span-3">
        {templates.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveId(t.id)}
            className={`block w-full border px-4 py-3 text-left text-sm transition-colors ${
              t.id === activeId ? "border-ink/40 bg-sand" : "border-ink/10 hover:border-ink/30"
            }`}
          >
            {t.name || "Adsız"}
          </button>
        ))}
        <button type="button" onClick={create} className="btn-outline w-full">
          + Yeni şablon
        </button>
      </aside>

      {active ? (
        <section className="grid gap-8 lg:col-span-9 xl:grid-cols-2">
          <div className="space-y-5">
            <label className="block">
              <span className="text-xs tracking-[0.14em] text-muted uppercase">Şablonun adı</span>
              <input value={active.name} onChange={(e) => update({ name: e.target.value })} className="field" />
            </label>
            <label className="block">
              <span className="text-xs tracking-[0.14em] text-muted uppercase">Mövzu</span>
              <input value={active.subject} onChange={(e) => update({ subject: e.target.value })} className="field" />
            </label>
            <label className="block">
              <span className="text-xs tracking-[0.14em] text-muted uppercase">Mətn</span>
              <textarea
                value={active.body}
                onChange={(e) => update({ body: e.target.value })}
                rows={16}
                className="field resize-y leading-relaxed"
              />
            </label>
            <p className="text-xs leading-relaxed text-muted">
              Avtomatik doldurulan sahələr: {PLACEHOLDERS.map((p) => <code key={p} className="mr-2 text-ink">{p}</code>)}
            </p>
            <button
              type="button"
              onClick={() => {
                if (!confirm("Şablon silinsin?")) return;
                setTemplates((all) => all.filter((t) => t.id !== activeId));
                setActiveId(templates.find((t) => t.id !== activeId)?.id ?? "");
              }}
              className="text-sm text-muted hover:text-red-400"
            >
              Şablonu sil
            </button>
          </div>

          <div>
            <p className="text-xs tracking-[0.14em] text-muted uppercase">Önizləmə · {preview.company || preview.email}</p>
            <div className="mt-3 bg-white p-6 text-[15px] leading-relaxed text-neutral-800">
              <p className="border-b border-neutral-200 pb-3 font-semibold">{fillTemplate(active.subject, preview) || "Mövzu"}</p>
              <div className="mt-4 whitespace-pre-wrap">{fillTemplate(active.body, preview) || "Mətn"}</div>
            </div>
          </div>
        </section>
      ) : (
        <p className="text-sm text-muted lg:col-span-9">Şablon yoxdur. “Yeni şablon” düyməsini basın.</p>
      )}
    </div>
  );
}

/* ─── Send ─────────────────────────────────────────────────────────────── */

function SendTab({
  contacts,
  templates,
  onDone,
}: {
  contacts: Contact[];
  templates: Template[];
  onDone: (item: HistoryItem) => void;
}) {
  const groups = useMemo(() => Array.from(new Set(contacts.map((c) => c.group).filter(Boolean))), [contacts]);
  const [templateId, setTemplateId] = useState(templates[0]?.id ?? "");
  const [target, setTarget] = useState("all");
  const [testEmail, setTestEmail] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  const template = templates.find((t) => t.id === templateId);
  const recipients = target === "all" ? contacts : contacts.filter((c) => c.group === target);

  async function post(list: { email: string; company?: string; name?: string }[]) {
    const res = await fetch("/api/admin/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject: template?.subject, body: template?.body, recipients: list }),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { ok?: boolean; error?: string; detail?: string } | null;
    if (res?.status === 401) router.replace("/admin/login");
    return { ok: Boolean(res?.ok && data?.ok), error: data?.error, detail: data?.detail };
  }

  const explain = (error?: string, detail?: string) =>
    error === "mail-not-configured"
      ? "Mail göndərmə qurulmayıb: Vercel-də RESEND_API_KEY və MAIL_FROM_EMAIL lazımdır."
      : `Göndərmə alınmadı${detail ? `: ${detail}` : "."}`;

  async function sendTest() {
    if (!template || !isEmail(testEmail)) return setStatus("Test üçün düzgün e-poçt yazın.");
    setBusy(true);
    const r = await post([{ email: testEmail, company: "Test Şirkəti", name: "Test" }]);
    setBusy(false);
    setStatus(r.ok ? `Test məktubu ${testEmail} ünvanına göndərildi.` : explain(r.error, r.detail));
  }

  async function sendAll() {
    if (!template || !recipients.length) return;
    if (!confirm(`"${template.subject}" məktubu ${recipients.length} ünvana göndərilsin?`)) return;
    setBusy(true);
    let sent = 0;
    let failed = 0;
    let lastError = "";
    for (let i = 0; i < recipients.length; i += CHUNK) {
      const chunk = recipients.slice(i, i + CHUNK);
      setStatus(`Göndərilir… ${Math.min(i + CHUNK, recipients.length)} / ${recipients.length}`);
      const r = await post(chunk);
      if (r.ok) sent += chunk.length;
      else {
        failed += chunk.length;
        lastError = explain(r.error, r.detail);
        if (r.error === "mail-not-configured" || r.error === "unauthorized") break;
      }
      await new Promise((res) => setTimeout(res, 1200));
    }
    setBusy(false);
    onDone({ id: uid(), date: new Date().toLocaleString("az-AZ"), subject: template.subject, sent, failed });
    setStatus(`${sent} məktub göndərildi${failed ? `, ${failed} alınmadı. ${lastError}` : "."}`);
  }

  return (
    <div className="grid max-w-3xl gap-8">
      <label className="block">
        <span className="text-xs tracking-[0.14em] text-muted uppercase">Şablon</span>
        <select value={templateId} onChange={(e) => setTemplateId(e.target.value)} className="field">
          {templates.map((t) => (
            <option key={t.id} value={t.id} className="bg-paper">
              {t.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="text-xs tracking-[0.14em] text-muted uppercase">Kimə</span>
        <select value={target} onChange={(e) => setTarget(e.target.value)} className="field">
          <option value="all" className="bg-paper">
            Bütün kontaktlar ({contacts.length})
          </option>
          {groups.map((g) => (
            <option key={g} value={g} className="bg-paper">
              {g} ({contacts.filter((c) => c.group === g).length})
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-wrap items-end gap-3 border border-ink/10 bg-sand p-5">
        <label className="block min-w-60 flex-1">
          <span className="text-xs tracking-[0.14em] text-muted uppercase">Əvvəlcə özünüzə test göndərin</span>
          <input value={testEmail} onChange={(e) => setTestEmail(e.target.value)} placeholder="sizin@email.az" className="field" />
        </label>
        <button type="button" onClick={sendTest} disabled={busy || !template} className="btn-outline disabled:opacity-40">
          Test göndər
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={sendAll}
          disabled={busy || !template || !recipients.length}
          className="btn-primary disabled:opacity-40"
        >
          {recipients.length} ünvana göndər
        </button>
        <p className="text-xs text-muted">Məktublar 50-lik qruplarla, aralarında fasilə ilə göndərilir.</p>
      </div>

      {status ? (
        <p role="status" className="text-sm">
          {status}
        </p>
      ) : null}
    </div>
  );
}

/* ─── History ──────────────────────────────────────────────────────────── */

function HistoryTab({ history, clear }: { history: HistoryItem[]; clear: () => void }) {
  if (!history.length) return <p className="text-sm text-muted">Hələ göndərilmiş məktub yoxdur.</p>;
  return (
    <div>
      <ul className="divide-y divide-ink/10 border-y border-ink/10">
        {history.map((h) => (
          <li key={h.id} className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm">
            <span>{h.subject}</span>
            <span className="text-muted">
              {h.date} · {h.sent} göndərildi{h.failed ? `, ${h.failed} alınmadı` : ""}
            </span>
          </li>
        ))}
      </ul>
      <button type="button" onClick={clear} className="mt-4 text-sm text-muted hover:text-ink">
        Tarixçəni təmizlə
      </button>
    </div>
  );
}
