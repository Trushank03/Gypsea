import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PageHero } from "../components/PageHero";
import { Btn } from "../components/Btn";
import { MaskText, ParallaxImage, Reveal } from "../components/Reveal";
import { px, GREEN } from "../lib/images";
import { EASE } from "../lib/motion";
import { SITE } from "../lib/site";
import { cn } from "../utils/cn";

const OCCASIONS = ["Casual meal", "Friends catch-up", "Date night", "Birthday", "Family", "Work chat"];
const STEPS = ["The table", "The time", "You"];

const today = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

const fmtDate = (s: string) =>
  s
    ? new Date(s + "T00:00:00").toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    : "";

const fmtTime = (s: string) => {
  if (!s) return "";
  const [h, m] = s.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-3 block text-ink/55">{label}</span>
      {children}
    </label>
  );
}

const input =
  "w-full border-0 border-b border-ink/25 bg-transparent py-3 font-display text-2xl outline-none transition-colors duration-500 focus:border-ink";

export default function Reserve() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [date, setDate] = useState(today());
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);
  const code = useMemo(() => "GC-" + Math.random().toString(36).slice(2, 6).toUpperCase(), []);

  const valid = [
    guests > 0,
    !!date && !!time,
    name.trim().length > 1 && phone.replace(/\D/g, "").length >= 10,
  ];

  const summary = [
    `Table request ${code} — Gypsea Cafe`,
    `${name} · ${phone}`,
    `${guests} ${guests === 1 ? "guest" : "guests"} · ${occasion}`,
    `${fmtDate(date)} at ${fmtTime(time)}`,
    notes ? `Note: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(summary)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Reserve"
        title="Save us *a seat*"
        sub="Walk-ins are always welcome — but for groups and special evenings, plan ahead."
        image={GREEN}
        position="center 60%"
      />

      <section className="bg-ivory px-6 py-24 md:px-12 md:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <MaskText as="h2" text="Plan your *visit*" className="display text-5xl leading-[1] md:text-6xl" />
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-sm leading-relaxed text-ink/65">
                Tell us a little about your table and we'll have it ready. Small groups, birthdays, quiet
                dates — all welcome.
              </p>
              <ul className="mt-10 space-y-4 border-t border-ink/15 pt-8 text-sm text-ink/70">
                <li className="flex gap-4">
                  <span className="text-marigold">—</span> Around ₹1,000 for two
                </li>
                <li className="flex gap-4">
                  <span className="text-marigold">—</span> Dine-in and online orders available
                </li>
                <li className="flex gap-4">
                  <span className="text-marigold">—</span> {SITE.landmark}, Sector 1
                </li>
              </ul>
            </Reveal>
            <ParallaxImage
              src={px(776538, 900)}
              alt="Warm pendant lamps"
              className="mt-12 hidden aspect-[4/5] w-full lg:block"
            />
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <AnimatePresence mode="wait">
              {!done ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="border border-ink/15 bg-paper p-7 md:p-14"
                >
                  {/* stepper */}
                  <div className="mb-12 flex items-center gap-3">
                    {STEPS.map((s, i) => (
                      <div key={s} className="flex flex-1 flex-col gap-3">
                        <span className="relative h-px w-full bg-ink/15">
                          <motion.span
                            className="absolute inset-0 origin-left bg-ink"
                            animate={{ scaleX: i <= step ? 1 : 0 }}
                            transition={{ duration: 0.8, ease: EASE }}
                          />
                        </span>
                        <span
                          className={cn(
                            "eyebrow text-[9px] transition-colors",
                            i <= step ? "text-ink" : "text-ink/35"
                          )}
                        >
                          0{i + 1} {s}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="min-h-[360px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -40 }}
                        transition={{ duration: 0.5, ease: EASE }}
                      >
                        {step === 0 && (
                          <div className="space-y-12">
                            <div>
                              <p className="eyebrow mb-5 text-ink/55">How many guests?</p>
                              <div className="flex items-center gap-8">
                                <button
                                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                                  className="grid h-14 w-14 place-items-center rounded-full border border-ink/25 text-2xl transition-colors hover:bg-ink hover:text-ivory"
                                  aria-label="Fewer guests"
                                >
                                  −
                                </button>
                                <span className="display w-20 text-center text-7xl">{guests}</span>
                                <button
                                  onClick={() => setGuests((g) => Math.min(20, g + 1))}
                                  className="grid h-14 w-14 place-items-center rounded-full border border-ink/25 text-2xl transition-colors hover:bg-ink hover:text-ivory"
                                  aria-label="More guests"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                            <div>
                              <p className="eyebrow mb-5 text-ink/55">What's the occasion?</p>
                              <div className="flex flex-wrap gap-3">
                                {OCCASIONS.map((o) => (
                                  <button
                                    key={o}
                                    onClick={() => setOccasion(o)}
                                    className={cn(
                                      "border px-5 py-3 font-display text-xl italic transition-all duration-500",
                                      occasion === o
                                        ? "border-ink bg-ink text-ivory"
                                        : "border-ink/20 text-ink/70 hover:border-ink"
                                    )}
                                  >
                                    {o}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {step === 1 && (
                          <div className="grid gap-10 sm:grid-cols-2">
                            <Field label="Date">
                              <input
                                type="date"
                                min={today()}
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className={input}
                              />
                            </Field>
                            <Field label="Time">
                              <input
                                type="time"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                className={input}
                              />
                            </Field>
                            <p className="text-sm leading-relaxed text-ink/55 sm:col-span-2">
                              Pick the time you'd like to arrive. Running late or early? Just let us know — we're
                              relaxed like that.
                            </p>
                          </div>
                        )}

                        {step === 2 && (
                          <div className="space-y-10">
                            <Field label="Your name">
                              <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Full name"
                                autoComplete="name"
                                className={input}
                              />
                            </Field>
                            <Field label="Phone number">
                              <input
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="+91 98765 43210"
                                inputMode="tel"
                                autoComplete="tel"
                                className={input}
                              />
                            </Field>
                            <Field label="Anything we should know? (optional)">
                              <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                rows={2}
                                placeholder="Window seat, allergies, a surprise…"
                                className={cn(input, "resize-none")}
                              />
                            </Field>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-10 flex items-center justify-between border-t border-ink/10 pt-8">
                    <button
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                      className={cn(
                        "eyebrow link-u text-ink/60 transition-opacity",
                        step === 0 && "pointer-events-none opacity-0"
                      )}
                    >
                      ← Back
                    </button>
                    {step < 2 ? (
                      <Btn onClick={() => setStep((s) => s + 1)} disabled={!valid[step]}>
                        Continue
                      </Btn>
                    ) : (
                      <Btn onClick={() => setDone(true)} disabled={!valid[2]} variant="marigold">
                        Confirm request
                      </Btn>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="ticket"
                  initial={{ opacity: 0, y: 40, rotate: -1.5 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ duration: 1, ease: EASE }}
                  className="relative border border-ink/15 bg-paper"
                >
                  <div className="bg-ink px-8 py-10 text-center text-ivory md:px-14">
                    <p className="font-script text-6xl text-marigold">thank you</p>
                    <p className="display mt-2 text-3xl italic">your table request is ready</p>
                  </div>
                  <div className="relative px-8 py-10 md:px-14">
                    <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-ivory" />
                    <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-ivory" />
                    <dl className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                      {[
                        ["Guest", name],
                        ["Party", `${guests} · ${occasion}`],
                        ["Date", fmtDate(date)],
                        ["Time", fmtTime(time)],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <dt className="eyebrow text-ink/45">{k}</dt>
                          <dd className="display mt-2 text-2xl">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-10 flex items-center justify-between border-t border-dashed border-ink/25 pt-6">
                      <span className="eyebrow text-ink/45">Reference</span>
                      <span className="display text-2xl tracking-widest">{code}</span>
                    </div>
                    <p className="mt-8 text-sm leading-relaxed text-ink/60">
                      Send this to the café to confirm your table — or simply show it when you arrive.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Btn href={wa} variant="marigold">
                        Send on WhatsApp
                      </Btn>
                      <Btn onClick={copy} variant="ghost" arrow={false}>
                        {copied ? "Copied ✓" : "Copy details"}
                      </Btn>
                    </div>
                    <button
                      onClick={() => {
                        setDone(false);
                        setStep(0);
                      }}
                      className="eyebrow link-u mt-8 text-ink/55"
                    >
                      Edit request
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
