import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { PageHero } from "../components/PageHero";
import { ClosingCTA } from "../components/ClosingCTA";
import { Btn } from "../components/Btn";
import { Counter, MaskText, Reveal } from "../components/Reveal";
import { MENTIONS, REVIEWS, type Review } from "../data/reviews";
import { SITE } from "../lib/site";
import { EASE } from "../lib/motion";
import { cn } from "../utils/cn";

const TOPICS: { id: string; label: string; re: RegExp }[] = [
  { id: "all", label: "All", re: /./ },
  { id: "amb", label: "Ambience", re: /ambience|vibe|cozy|calm|atmosphere/i },
  { id: "food", label: "Food", re: /food|garlic|fries|soup|rice|chinese/i },
  { id: "coffee", label: "Coffee", re: /coffee|straw/i },
  { id: "service", label: "Service", re: /service|staff/i },
  { id: "late", label: "Late night", re: /late night|dinner|chill/i },
];

const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const TINTS = ["bg-sea", "bg-saffron", "bg-ink-2", "bg-marigold text-ink"];

function Card({ r, i }: { r: Review; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.9, delay: Math.min(i, 6) * 0.06, ease: EASE }}
      className="group mb-6 break-inside-avoid border border-ink/10 bg-paper p-7 transition-all duration-700 ease-silk hover:-translate-y-1 hover:border-ink/25 hover:shadow-xl hover:shadow-ink/5 md:p-9"
    >
      <div className="flex items-center gap-4">
        <span
          className={cn(
            "grid h-12 w-12 place-items-center rounded-full text-sm font-normal tracking-wider text-white",
            TINTS[r.id % TINTS.length]
          )}
        >
          {initials(r.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[15px] font-normal">{r.name}</p>
          <p className="text-xs text-ink/50">
            {r.guide && <span className="text-sea">Local Guide · </span>}
            {r.reviews} {r.reviews === 1 ? "review" : "reviews"} · {r.photos} {r.photos === 1 ? "photo" : "photos"}
          </p>
        </div>
      </div>
      <p className="display mt-7 text-[1.55rem] italic leading-[1.3]">“{r.text}”</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4 text-xs text-ink/50">
        <span>{r.meta ?? "Visited"}</span>
        <span className="flex items-center gap-3">
          {r.likes ? <span>♥ {r.likes}</span> : null}
          {r.when}
        </span>
      </div>
    </motion.article>
  );
}

export default function Reviews() {
  const [topic, setTopic] = useState("all");
  const [sort, setSort] = useState<"relevant" | "newest">("relevant");

  const list = useMemo(() => {
    const t = TOPICS.find((x) => x.id === topic)!;
    const l = REVIEWS.filter((r) => t.re.test(r.text + " " + (r.meta ?? "")));
    return sort === "newest" ? [...l].sort((a, b) => a.months - b.months) : l;
  }, [topic, sort]);

  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Loved by *the neighbourhood*"
        sub="Real words from guests who came for dinner and stayed for the vibe."
        image={40248392}
        position="center 40%"
      />

      <section className="bg-ivory px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex items-end gap-6">
              <p className="display text-[9rem] leading-[0.8] md:text-[12rem]">
                <Counter to={SITE.rating} decimals={1} />
              </p>
              <div className="pb-4">
                <p className="text-2xl tracking-[0.15em] text-marigold">★★★★★</p>
                <p className="mt-2 text-sm text-ink/60">{SITE.reviews} reviews on Google</p>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <MaskText
              as="h2"
              text="Guests keep *mentioning*"
              className="display text-4xl leading-tight md:text-6xl"
            />
            <div className="mt-10 flex flex-wrap gap-3">
              {MENTIONS.map((m, i) => (
                <Reveal key={m.label} delay={i * 0.08} y={20}>
                  <div className="flex items-center gap-3 border border-ink/20 px-5 py-3">
                    <span className="display text-xl italic">{m.label}</span>
                    <span className="grid h-6 min-w-6 place-items-center rounded-full bg-marigold px-1.5 text-[11px] font-normal text-ink">
                      {m.n}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-10">
              <Btn href={SITE.reviewLink} variant="ghost">
                Write a review
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-ink/15 pb-8 md:flex-row md:items-center">
            <LayoutGroup>
              <div className="flex flex-wrap gap-x-7 gap-y-2">
                {TOPICS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTopic(t.id)}
                    className={cn(
                      "relative py-2 text-[11px] uppercase tracking-[0.24em] transition-colors duration-500",
                      topic === t.id ? "text-ink" : "text-ink/45 hover:text-ink"
                    )}
                  >
                    {t.label}
                    {topic === t.id && (
                      <motion.span layoutId="rev-u" className="absolute inset-x-0 -bottom-px h-px bg-marigold" />
                    )}
                  </button>
                ))}
              </div>
            </LayoutGroup>
            <label className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-ink/55">
              Sort
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as "relevant" | "newest")}
                className="border-b border-ink/30 bg-transparent py-1 text-ink outline-none"
              >
                <option value="relevant">Most relevant</option>
                <option value="newest">Newest</option>
              </select>
            </label>
          </div>

          <motion.div className="relative columns-1 gap-6 md:columns-2 lg:columns-3">
            <AnimatePresence mode="sync">
              {list.map((r, i) => (
                <Card key={r.id} r={r} i={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ClosingCTA title="Write the next *chapter.*" sub="Join the regulars — and tell us what you thought." />
    </>
  );
}
