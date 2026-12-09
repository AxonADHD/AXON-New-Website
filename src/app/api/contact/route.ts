import { NextResponse } from "next/server";
import { readJsonBody } from "@/lib/api-guard";
import { escapeHtml, sendMail } from "@/lib/mailer";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validators";

/**
 * Every contact form on the site posts here. Delivery, in the same shape as the previous (WordPress) site:
 *
 * 1. HubSpot form (system of record). The old site sent each submission straight to this HubSpot form with the page's
 *    URL and title; the Make.com scenario picks HubSpot submissions up and writes them to the "AXON ADHD - Master Lead
 *    Tracker" Google Sheet (Submission Date, First/Last Name, Email, Phone Number, Message, Page Name, Page URL).
 *    If HubSpot rejects the submission the visitor sees an error, so nothing is lost silently.
 * 2. Make.com webhook: a best-effort copy of the same data, always sent to MAKE_WEBHOOK below. (The old
 *    MAKE_CONTACT_WEBHOOK_URL override was removed: a stale value left in the deployed environment would silently win.)
 * 3. Email: a best-effort copy when Resend/SMTP is configured.
 */
const HUBSPOT_FORM_URL = "https://api.hsforms.com/submissions/v3/integration/submit/247037156/d00f9de8-a678-4f33-9521-b973c9ce3e3d";
const MAKE_WEBHOOK = "https://hook.us2.make.com/tenpk4bw8epdjql5p6p1p6tp881sdvfo";
const SITE_ORIGIN = "https://www.axonadhd.com";

/** Page URL/title the form was sent from (sent by the browser); only this site's pages are accepted. */
function pageContext(body: unknown, request: Request) {
  const b = (body ?? {}) as Record<string, unknown>;
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  let pageUrl = str(b.pageUrl, 1000) || request.headers.get("referer") || "";
  try {
    const u = new URL(pageUrl);
    if (!/(^|\.)axonadhd\.com$/.test(u.hostname)) pageUrl = SITE_ORIGIN + u.pathname; // e.g. localhost while testing
  } catch {
    pageUrl = "";
  }
  return { pageUrl, pageName: str(b.pageName, 300) };
}

export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientIp(request)}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json({ message: "Too many submissions. Please try again later." }, { status: 429, headers: { "Retry-After": String(limit.retryAfter ?? 600) } });
  }

  const read = await readJsonBody(request);
  if ("error" in read) return read.error;
  const body = read.body;

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Please correct the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors }, { status: 422 });
  }

  const data = parsed.data;
  // Honeypot filled → pretend success so bots get no signal.
  if (data.company) return NextResponse.json({ ok: true });

  const { pageUrl, pageName } = pageContext(body, request);
  const fullPhone = data.phone ? `${data.countryCode} ${data.phone}` : "";
  const failed = NextResponse.json({ message: "We couldn't send your message right now. Please email support@axonadhd.com." }, { status: 502 });

  // 1. HubSpot: the same fields and context the previous site sent.
  const hubspot = fetch(HUBSPOT_FORM_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fields: [
        { name: "firstname", value: data.firstName },
        { name: "lastname", value: data.lastName },
        { name: "email", value: data.email },
        { name: "phone", value: fullPhone },
        { name: "message", value: data.message },
      ],
      context: { pageUri: pageUrl || SITE_ORIGIN, pageName: pageName || "AXON ADHD" },
    }),
    signal: AbortSignal.timeout(10_000),
  }).then(async (res) => {
    if (!res.ok) throw new Error(`HubSpot responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
  });

  // 2. Make.com webhook copy.
  const webhook = fetch(MAKE_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      firstName: data.firstName,
      lastName: data.lastName,
      fullName: `${data.firstName} ${data.lastName}`,
      email: data.email,
      countryCode: data.countryCode,
      phone: data.phone,
      fullPhone,
      message: data.message,
      pageName,
      pageUrl,
      submittedAt: new Date().toISOString(),
    }),
    signal: AbortSignal.timeout(10_000),
  }).then(async (res) => {
    // Make answers 200 "Accepted" when a scenario is listening; anything else (e.g. 410 no scenario, 400 queue full) is logged with its text.
    if (!res.ok) throw new Error(`Make webhook responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
  });

  // 3. Email copy.
  const rows: Array<[string, string]> = [
    ["Name", `${data.firstName} ${data.lastName}`],
    ["Email", data.email],
    ["Phone", fullPhone || "—"],
    ["Message", data.message || "—"],
    ["Page", pageUrl || "—"],
  ];
  const mail = sendMail({
    subject: `New contact form submission — ${data.firstName} ${data.lastName}`,
    replyTo: data.email,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<h2>New contact form submission</h2><table>${rows
      .map(([k, v]) => `<tr><th align="left" style="padding:4px 12px 4px 0">${k}</th><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
      .join("")}</table>`,
  });

  const [hs, hook, mailResult] = await Promise.allSettled([hubspot, webhook, mail]);
  if (hook.status === "rejected") console.error("[contact] Make webhook copy failed", hook.reason);
  if (mailResult.status === "rejected") console.error("[contact] email copy failed", mailResult.reason);
  if (hs.status === "rejected") {
    console.error("[contact] HubSpot submission failed", hs.reason);
    return failed;
  }
  return NextResponse.json({ ok: true });
}
