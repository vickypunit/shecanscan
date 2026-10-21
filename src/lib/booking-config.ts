// ---- Slot rules: change here (and the same block at the top of google-apps-script/Code.gs) ----
export const bookingConfig = {
  openDays: [1, 2, 3, 4, 5, 6], // 0 = Sunday ... 6 = Saturday  (Sunday closed)
  openTime: "10:00",
  closeTime: "18:00", // last slot must END by this time
  slotMinutes: 30,
  bookAheadDays: 60, // how many days ahead a patient can book
  minNoticeMinutes: 60, // for "today": hide slots starting within this many minutes
  screenings: [
    "Breast health screening",
    "Cervical health screening",
    "Breast + Cervical screening",
    "Not sure / general consultation",
  ],
} as const;

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const toHHMM = (min: number) =>
  `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

export function allSlots(): string[] {
  const out: string[] = [];
  const { openTime, closeTime, slotMinutes } = bookingConfig;
  for (let t = toMin(openTime); t + slotMinutes <= toMin(closeTime); t += slotMinutes) {
    out.push(toHHMM(t));
  }
  return out;
}

export function slotLabel(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Current date (YYYY-MM-DD) and minutes-since-midnight in India time. */
export function nowIST(): { date: string; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  const hour = get("hour") === "24" ? 0 : Number(get("hour"));
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    minutes: hour * 60 + Number(get("minute")),
  };
}

export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export function isOpenDay(date: string): boolean {
  const [y, m, d] = date.split("-").map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return (bookingConfig.openDays as readonly number[]).includes(dow);
}

export function slotInPast(date: string, hhmm: string): boolean {
  const now = nowIST();
  if (date < now.date) return true;
  if (date > now.date) return false;
  return toMin(hhmm) < now.minutes + bookingConfig.minNoticeMinutes;
}

export function prettyDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// URL of the deployed Google Apps Script web app (see BOOKING_SETUP.md)
export const bookingApiUrl = process.env.NEXT_PUBLIC_BOOKING_API_URL ?? "";
export const bookingEnabled = Boolean(bookingApiUrl);

// Local preview only: with no booking API URL, `npm run dev` shows the full booking UI and
// keeps test bookings in this browser. A production build without keys never uses this.
export const demoMode = !bookingEnabled && process.env.NODE_ENV !== "production";
