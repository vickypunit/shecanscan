"use client";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartPulse,
  Lock,
  Mail,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { siteConfig, whatsappHref } from "@/data/site";
import {
  addDays,
  allSlots,
  bookingApiUrl,
  bookingConfig,
  bookingEnabled,
  demoMode,
  isOpenDay,
  nowIST,
  prettyDate,
  slotInPast,
  slotLabel,
} from "@/lib/booking-config";

const schema = z.object({
  screening: z.string().min(1, "Please choose a screening type."),
  date: z.string().min(1, "Please pick a date."),
  slot: z.string().min(1, "Please choose a time slot."),
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .regex(/^(\+91|91|0)?[\s-]?[6-9]\d{4}[\s-]?\d{5}$/, "Enter a valid 10-digit mobile number."),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address.")]),
  website: z.string().optional(), // honeypot
  consent: z.literal(true, { error: "Please agree before continuing." }),
});
type Values = z.infer<typeof schema>;
type Done = { reference: string; date: string; slot: string; name: string; screening: string };

const DEMO_KEY = "scs-demo-bookings";
function demoRead(): { date: string; slot: string }[] {
  try {
    return JSON.parse(localStorage.getItem(DEMO_KEY) ?? "[]");
  } catch {
    return [];
  }
}
function demoWrite(list: { date: string; slot: string }[]) {
  try {
    localStorage.setItem(DEMO_KEY, JSON.stringify(list));
  } catch {}
}

async function fetchBooked(d: string): Promise<{ booked: string[]; error: boolean }> {
  if (demoMode) return { booked: demoRead().filter((b) => b.date === d).map((b) => b.slot), error: false };
  try {
    const res = await fetch(`${bookingApiUrl}?action=slots&date=${encodeURIComponent(d)}`);
    const data = await res.json();
    if (!data.ok) throw new Error("bad response");
    return { booked: data.booked as string[], error: false };
  } catch {
    return { booked: [], error: true };
  }
}

const pad = (n: number) => String(n).padStart(2, "0");
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const noop = () => () => {};
const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

function gcalLink(d: Done) {
  const [y, m, dd] = d.date.split("-");
  const end = toMin(d.slot) + bookingConfig.slotMinutes;
  const dates = `${y}${m}${dd}T${d.slot.replace(":", "")}00/${y}${m}${dd}T${pad(Math.floor(end / 60))}${pad(end % 60)}00`;
  const details = `${d.screening}\nReference: ${d.reference}\nQuestions? Call ${siteConfig.phoneDisplay}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("SheCanScan appointment")}&dates=${dates}&ctz=Asia%2FKolkata&details=${encodeURIComponent(details)}`;
}

function shortDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", { timeZone: "UTC", day: "numeric", month: "short" });
}

const SLOT_GROUPS = [
  { label: "Morning", test: (s: string) => s < "12:00" },
  { label: "Afternoon", test: (s: string) => s >= "12:00" && s < "16:00" },
  { label: "Evening", test: (s: string) => s >= "16:00" },
];

/* ---------------- left panel ---------------- */
function Side({ screening, date, slot }: { screening?: string; date?: string; slot?: string }) {
  const rows = [
    { icon: Stethoscope, label: "Screening", value: screening },
    { icon: CalendarDays, label: "Date", value: date ? prettyDate(date) : "" },
    { icon: Clock, label: "Time", value: slot ? slotLabel(slot) : "" },
  ];
  return (
    <aside className="bk-side">
      <div className="bk-side-in">
        <p className="bk-eyebrow">RESERVE YOUR VISIT</p>
        <h2>Your time, held for you.</h2>
        <p className="bk-lead">Pick a slot in under a minute. It is free, and no payment is needed.</p>

        <div className="bk-summary" aria-live="polite">
          {rows.map(({ icon: Icon, label, value }) => (
            <div key={label} className={`bk-sum-row${value ? " filled" : ""}`}>
              <span className="bk-sum-icon">{value ? <Check size={17} /> : <Icon size={17} />}</span>
              <div>
                <small>{label}</small>
                <strong>{value || "Not chosen yet"}</strong>
              </div>
            </div>
          ))}
        </div>

        <ul className="bk-trust">
          <li><ShieldCheck size={18} /> Free booking, no payment</li>
          <li><Mail size={18} /> Confirmation reaches you by email</li>
          <li><Lock size={18} /> Your details stay private</li>
        </ul>

        <p className="bk-help">
          Prefer to talk? Call <a href={`tel:${siteConfig.whatsappPhone.replace(/^91/, "+91")}`}>{siteConfig.phoneDisplay}</a>
        </p>
      </div>
    </aside>
  );
}

/* ---------------- calendar ---------------- */
function MonthCalendar({
  value,
  today,
  maxDate,
  onPick,
}: {
  value: string;
  today: string;
  maxDate: string;
  onPick: (d: string) => void;
}) {
  const [view, setView] = useState(() => ({ y: Number(today.slice(0, 4)), m: Number(today.slice(5, 7)) - 1 }));
  const idx = view.y * 12 + view.m;
  const todayIdx = Number(today.slice(0, 4)) * 12 + Number(today.slice(5, 7)) - 1;
  const maxIdx = Number(maxDate.slice(0, 4)) * 12 + Number(maxDate.slice(5, 7)) - 1;
  const first = new Date(Date.UTC(view.y, view.m, 1));
  const lead = first.getUTCDay();
  const dim = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const label = first.toLocaleDateString("en-IN", { timeZone: "UTC", month: "long", year: "numeric" });
  const go = (delta: number) =>
    setView((v) => {
      const t = v.y * 12 + v.m + delta;
      return { y: Math.floor(t / 12), m: t % 12 };
    });
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: dim }, (_, i) => i + 1)];

  return (
    <div className="bk-cal">
      <div className="bk-cal-head">
        <button type="button" onClick={() => go(-1)} disabled={idx <= todayIdx} aria-label="Previous month">
          <ChevronLeft size={18} />
        </button>
        <strong>{label}</strong>
        <button type="button" onClick={() => go(1)} disabled={idx >= maxIdx} aria-label="Next month">
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="bk-cal-grid">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i} className="bk-dow">{d}</span>
        ))}
        {cells.map((d, i) => {
          if (d === null) return <span key={`e${i}`} />;
          const ds = `${view.y}-${pad(view.m + 1)}-${pad(d)}`;
          const disabled = ds < today || ds > maxDate || !isOpenDay(ds);
          return (
            <button
              key={ds}
              type="button"
              disabled={disabled}
              aria-pressed={value === ds}
              aria-label={prettyDate(ds)}
              className={`bk-day${value === ds ? " selected" : ""}${ds === today ? " today" : ""}`}
              onClick={() => onPick(ds)}
            >
              {d}
            </button>
          );
        })}
      </div>
      <p className="bk-cal-note">Closed on Sundays. Greyed dates are not available.</p>
    </div>
  );
}

/* ---------------- main ---------------- */
export function BookingForm() {
  const mounted = useMounted();
  const today = useMemo(() => nowIST().date, []);
  const maxDate = useMemo(() => addDays(today, bookingConfig.bookAheadDays), [today]);
  const slots = useMemo(() => allSlots(), []);

  const [result, setResult] = useState<{ date: string; booked: string[]; error: boolean }>({ date: "", booked: [], error: false });
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState<Done | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    resetField,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { screening: "", date: "", slot: "", name: "", phone: "", email: "", website: "" },
  });

  const screening = useWatch({ control, name: "screening" });
  const date = useWatch({ control, name: "date" });
  const selectedSlot = useWatch({ control, name: "slot" });
  const dateOk = Boolean(date) && date >= today && date <= maxDate && isOpenDay(date);

  useEffect(() => {
    resetField("slot", { defaultValue: "" });
    if ((!bookingEnabled && !demoMode) || !dateOk) return;
    let cancelled = false;
    fetchBooked(date).then((r) => {
      if (!cancelled) setResult({ date, ...r });
    });
    return () => {
      cancelled = true;
    };
  }, [date, dateOk, resetField]);

  const loadingSlots = dateOk && result.date !== date;
  const slotsError = dateOk && result.date === date && result.error ? "Could not load available slots. Please refresh and try again." : "";
  const bookedNow = dateOk && result.date === date ? result.booked : [];
  const freeCount = slots.filter((s) => !bookedNow.includes(s) && !slotInPast(date || today, s)).length;

  const onSubmit = async (v: Values) => {
    setServerError("");
    const finish = (reference: string) => setDone({ reference, date: v.date, slot: v.slot, name: v.name, screening: v.screening });
    const slotTaken = () => {
      setServerError("Sorry, that slot was just booked by someone else. Please pick another time.");
      setValue("slot", "");
      void fetchBooked(v.date).then((r) => setResult({ date: v.date, ...r }));
    };

    if (demoMode) {
      const list = demoRead();
      if (list.some((b) => b.date === v.date && b.slot === v.slot)) return slotTaken();
      demoWrite([...list, { date: v.date, slot: v.slot }]);
      return finish("SCS-DEMO");
    }

    setSubmitting(true);
    try {
      // text/plain keeps this a "simple" request, so the browser skips the CORS preflight
      // that Google Apps Script cannot answer.
      const res = await fetch(bookingApiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(v),
      });
      const data = await res.json().catch(() => ({}));
      if (data.ok) return finish(data.reference);
      if (data.error === "slot_taken") return slotTaken();
      setServerError(data.error || "Something went wrong. Please try again.");
    } catch {
      setServerError("Network problem. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!mounted) {
    return (
      <div className="bk-wrap">
        <Side />
        <div className="bk-main bk-skeleton" aria-hidden="true" />
      </div>
    );
  }

  if (!bookingEnabled && !demoMode) {
    return (
      <div className="bk-wrap">
        <Side />
        <div className="bk-main">
          <h3 className="bk-h3">Online booking opens soon</h3>
          <p className="form-note">
            Please reach us on{" "}
            <a className="text-link" href={whatsappHref("Hello, I would like to book a slot at SheCanScan.")} target="_blank" rel="noreferrer">
              WhatsApp
            </a>{" "}
            or call {siteConfig.phoneDisplay}.
          </p>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="bk-wrap">
        <Side screening={done.screening} date={done.date} slot={done.slot} />
        <div className="bk-main bk-done" role="status">
          <span className="bk-check"><Check size={34} strokeWidth={3} /></span>
          <h3>You’re all set, {done.name.split(" ")[0]}.</h3>
          <p className="bk-done-sub">Your slot is booked. Please keep your reference number.</p>
          <div className="bk-ticket">
            <div>
              <small>Reference</small>
              <strong className="bk-ref">{done.reference}</strong>
            </div>
            <div className="bk-ticket-row">
              <div>
                <small>Date</small>
                <strong>{prettyDate(done.date)}</strong>
              </div>
              <div>
                <small>Time</small>
                <strong>{slotLabel(done.slot)}</strong>
              </div>
            </div>
            <div>
              <small>Screening</small>
              <strong>{done.screening}</strong>
            </div>
          </div>
          {demoMode && <p className="form-note demo-note">Preview mode: this booking exists only in this browser and no email was sent.</p>}
          <div className="bk-actions">
            <a className="button" href={gcalLink(done)} target="_blank" rel="noreferrer">
              <CalendarDays size={17} /> Add to calendar
            </a>
            <a
              className="button button-outline"
              href={whatsappHref(`Hello, my SheCanScan booking reference is ${done.reference} (${prettyDate(done.date)}, ${slotLabel(done.slot)}).`)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} /> Message us
            </a>
          </div>
          <button
            type="button"
            className="bk-link"
            onClick={() => {
              reset();
              setDone(null);
            }}
          >
            Book another slot
          </button>
        </div>
      </div>
    );
  }

  const ctaText =
    dateOk && selectedSlot
      ? `Confirm ${slotLabel(selectedSlot)}, ${shortDate(date)}`
      : "Confirm my slot";

  return (
    <div className="bk-wrap">
      <Side screening={screening} date={dateOk ? date : ""} slot={selectedSlot} />

      <form className="bk-main bk-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        {demoMode && (
          <p className="form-note demo-note">
            Preview mode: booking API URL is not set, so bookings are saved only in this browser and no email is sent.
          </p>
        )}

        <input type="hidden" {...register("screening")} />
        <input type="hidden" {...register("date")} />
        <input type="hidden" {...register("slot")} />

        <section className="bk-step">
          <h3 className="bk-h3"><span>1</span> What would you like to book?</h3>
          <div className="bk-chips" role="radiogroup" aria-label="Screening type">
            {bookingConfig.screenings.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={screening === s}
                className={`bk-chip${screening === s ? " selected" : ""}`}
                onClick={() => setValue("screening", s, { shouldValidate: true })}
              >
                <HeartPulse size={18} />
                <span>{s}</span>
                {screening === s && <Check size={16} className="bk-chip-tick" />}
              </button>
            ))}
          </div>
          {errors.screening && <em className="bk-err" role="alert">{errors.screening.message}</em>}
        </section>

        <section className="bk-step">
          <h3 className="bk-h3"><span>2</span> Pick a date</h3>
          <MonthCalendar value={date} today={today} maxDate={maxDate} onPick={(d) => setValue("date", d, { shouldValidate: true })} />
          {errors.date && <em className="bk-err" role="alert">{errors.date.message}</em>}
        </section>

        <section className="bk-step">
          <h3 className="bk-h3"><span>3</span> Choose a time</h3>
          {!dateOk ? (
            <p className="bk-placeholder">Pick a date to see the open times.</p>
          ) : loadingSlots ? (
            <div className="bk-slot-skeleton" aria-label="Loading slots" />
          ) : slotsError ? (
            <p className="bk-err" role="alert">{slotsError}</p>
          ) : freeCount === 0 ? (
            <p className="bk-placeholder">This day is fully booked. Please try another date.</p>
          ) : (
            <div className="bk-slot-groups" role="radiogroup" aria-label="Time slots">
              {SLOT_GROUPS.map((g) => {
                const list = slots.filter(g.test);
                if (list.length === 0) return null;
                return (
                  <div key={g.label}>
                    <p className="bk-group-label"><Clock size={14} /> {g.label}</p>
                    <div className="bk-slots">
                      {list.map((s) => {
                        const taken = bookedNow.includes(s);
                        const disabled = taken || slotInPast(date, s);
                        return (
                          <button
                            key={s}
                            type="button"
                            role="radio"
                            aria-checked={selectedSlot === s}
                            disabled={disabled}
                            className={`bk-slot${selectedSlot === s ? " selected" : ""}${taken ? " taken" : ""}`}
                            onClick={() => setValue("slot", s, { shouldValidate: true })}
                          >
                            {slotLabel(s)}
                            {taken && <small>Booked</small>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {errors.slot && dateOk && <em className="bk-err" role="alert">{errors.slot.message}</em>}
        </section>

        <section className="bk-step">
          <h3 className="bk-h3"><span>4</span> Your details</h3>
          <div className="form bk-fields">
            <label className="bk-full">
              Full name
              <input autoComplete="name" placeholder="As you would like us to address you" {...register("name")} />
              {errors.name && <em role="alert">{errors.name.message}</em>}
            </label>
            <label>
              Mobile number
              <input type="tel" inputMode="numeric" autoComplete="tel" placeholder="10-digit number" {...register("phone")} />
              {errors.phone && <em role="alert">{errors.phone.message}</em>}
            </label>
            <label>
              <span>
                Email <span className="bk-opt">(optional)</span>
              </span>
              <input type="email" autoComplete="email" placeholder="For your confirmation" {...register("email")} />
              {errors.email && <em role="alert">{errors.email.message}</em>}
            </label>
          </div>

          {/* honeypot: hidden from people, bots fill it */}
          <div className="hp" aria-hidden="true">
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" {...register("website")} />
            </label>
          </div>

          <label className="consent bk-consent">
            <input type="checkbox" {...register("consent")} /> I agree that SheCanScan may store these details and contact me about this booking.
            {errors.consent && <em role="alert">{errors.consent.message as string}</em>}
          </label>
        </section>

        {serverError && <p className="form-error" role="alert">{serverError}</p>}

        <button className="button bk-cta" type="submit" disabled={submitting}>
          {submitting ? "Booking your slot…" : ctaText} <span aria-hidden="true">→</span>
        </button>
        <p className="bk-fine">No payment needed. Please do not include sensitive health information.</p>
      </form>
    </div>
  );
}
