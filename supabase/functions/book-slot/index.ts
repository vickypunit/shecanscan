// Supabase Edge Function: validates a booking, saves it (double-booking is blocked by the
// unique index in schema.sql) and sends the booking details by email.
//
// Secrets needed (supabase secrets set ...):
//   RESEND_API_KEY        - from resend.com
//   BOOKING_NOTIFY_EMAIL  - where booking mails arrive, e.g. info@shecanscan.com (comma separated ok)
//   BOOKING_FROM_EMAIL    - e.g. "SheCanScan <bookings@shecanscan.com>" (domain must be verified in Resend)
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically.

import { createClient } from "npm:@supabase/supabase-js@2";

// ---- Keep in sync with src/lib/booking-config.ts ----
const OPEN_DAYS = [1, 2, 3, 4, 5, 6];
const OPEN_TIME = "10:00";
const CLOSE_TIME = "18:00";
const SLOT_MINUTES = 30;
const BOOK_AHEAD_DAYS = 60;
const MIN_NOTICE_MINUTES = 60;
const MAX_ACTIVE_PER_PHONE = 3;
const SCREENINGS = [
  "Breast health screening",
  "Cervical health screening",
  "Breast + Cervical screening",
  "Not sure / general consultation",
];
// -----------------------------------------------------

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

function validSlots(): string[] {
  const out: string[] = [];
  for (let t = toMin(OPEN_TIME); t + SLOT_MINUTES <= toMin(CLOSE_TIME); t += SLOT_MINUTES) {
    out.push(`${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`);
  }
  return out;
}

function nowIST() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  const hour = get("hour") === "24" ? 0 : Number(get("hour"));
  return { date: `${get("year")}-${get("month")}-${get("day")}`, minutes: hour * 60 + Number(get("minute")) };
}

function addDays(date: string, days: number) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function label(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

function prettyDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

async function sendEmail(opts: { to: string[]; subject: string; html: string; replyTo?: string }) {
  const key = Deno.env.get("RESEND_API_KEY");
  const from = Deno.env.get("BOOKING_FROM_EMAIL");
  if (!key || !from) throw new Error("Email secrets are not set");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: bots fill this hidden field. Pretend success, save nothing.
  if (typeof b.website === "string" && b.website.trim() !== "") return json({ ok: true, reference: "SCS-000000" });

  const name = String(b.name ?? "").trim();
  const phone = String(b.phone ?? "").replace(/[\s\-()]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
  const email = String(b.email ?? "").trim().toLowerCase();
  const screening = String(b.screening ?? "");
  const date = String(b.date ?? "");
  const slot = String(b.slot ?? "");

  if (name.length < 2 || name.length > 80) return json({ error: "Please enter your name." }, 400);
  if (!/^[6-9]\d{9}$/.test(phone)) return json({ error: "Enter a valid 10-digit mobile number." }, 400);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Enter a valid email address." }, 400);
  if (!SCREENINGS.includes(screening)) return json({ error: "Please choose a screening type." }, 400);
  if (b.consent !== true) return json({ error: "Please agree before continuing." }, 400);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return json({ error: "Please choose a date." }, 400);
  if (!validSlots().includes(slot)) return json({ error: "Please choose a valid time slot." }, 400);

  const now = nowIST();
  const dow = new Date(`${date}T00:00:00Z`).getUTCDay();
  if (!OPEN_DAYS.includes(dow)) return json({ error: "We are closed on that day." }, 400);
  if (date < now.date || date > addDays(now.date, BOOK_AHEAD_DAYS)) {
    return json({ error: "That date is not available for booking." }, 400);
  }
  if (date === now.date && toMin(slot) < now.minutes + MIN_NOTICE_MINUTES) {
    return json({ error: "That time has already passed. Please choose a later slot." }, 400);
  }

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // Basic spam guard: a phone number can hold only a few upcoming bookings.
  const { count } = await supabase
    .from("bookings")
    .select("id", { count: "exact", head: true })
    .eq("phone", phone)
    .eq("status", "confirmed")
    .gte("booking_date", now.date);
  if ((count ?? 0) >= MAX_ACTIVE_PER_PHONE) {
    return json({ error: "This number already has several upcoming bookings. Please call us to change them." }, 429);
  }

  const reference = `SCS-${crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase()}`;
  const { error } = await supabase.from("bookings").insert({
    reference,
    booking_date: date,
    slot_time: slot,
    name,
    phone,
    email: email || null,
    screening,
  });

  if (error) {
    // 23505 = unique violation -> somebody else already holds this slot
    if (error.code === "23505") return json({ error: "slot_taken" }, 409);
    console.error("insert failed", error);
    return json({ error: "Could not save your booking. Please try again." }, 500);
  }

  // ---- Emails (booking is already saved; a mail failure must not lose it) ----
  const when = `${prettyDate(date)}, ${label(slot)}`;
  const row = (k: string, v: string) =>
    `<tr><td style="padding:6px 14px 6px 0;color:#6a6083">${k}</td><td style="padding:6px 0"><b>${esc(v)}</b></td></tr>`;

  let emailSent = true;
  try {
    const notify = (Deno.env.get("BOOKING_NOTIFY_EMAIL") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    if (notify.length === 0) throw new Error("BOOKING_NOTIFY_EMAIL not set");
    await sendEmail({
      to: notify,
      replyTo: email || undefined,
      subject: `New slot booking: ${when} - ${name}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#221a3b">
        <h2 style="margin:0 0 12px">New slot booking</h2>
        <table>${row("Reference", reference)}${row("Date & time", when)}${row("Screening", screening)}
        ${row("Name", name)}${row("Phone", phone)}${row("Email", email || "Not given")}</table></div>`,
    });

    if (email) {
      await sendEmail({
        to: [email],
        subject: `Your SheCanScan slot: ${when}`,
        html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#221a3b">
          <h2 style="margin:0 0 12px">Your slot is booked</h2>
          <p>Hello ${esc(name)}, your slot at SheCanScan is reserved.</p>
          <table>${row("Reference", reference)}${row("Date & time", when)}${row("Screening", screening)}</table>
          <p style="color:#6a6083;margin-top:16px">Need to change or cancel? Reply to this email or call us with your reference number.</p></div>`,
      });
    }
  } catch (e) {
    emailSent = false;
    console.error("email failed", e);
  }

  return json({ ok: true, reference, emailSent });
});
