import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { REVIEWS } from "../data/reviews";
import { Btn } from "../components/Btn";
import { SectionLabel } from "../components/Reveal";
import { EASE } from "../lib/motion";
import { SITE } from "../lib/site";

const FEATURED = REVIEWS.filter((r) => r.feature);

export function ReviewSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % FEATURED.length), 7500);
    return () => clearTimeout(t);
  }, [i]);
  const r = FEATURED[i];

  return (
    <section className="relative overflow-hidden bg-ivory px-6 py-28 md:px-12 md:py-40">
      <span
        aria-hidden
        className="pointer-events-none absolute -left-6 top-10 select-none font-display text-[26rem] leading-none text-marigold/15 md:text-[40rem]"
      >
        “
      </span>
      <div className="relative mx-auto max-w-5xl text-center">
        <SectionLabel n="06" className="justify-center">
          Kind words
        </SectionLabel>

        <div className="mt-12 flex min-h-[360px] flex-col items-center justify-center md:min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <blockquote className="display text-[clamp(1.7rem,3.8vw,3.4rem)] italic leading-[1.2]">
                “{r.text}”
              </blockquote>
              <p className="mt-10 text-sm tracking-wide text-ink/70">
                <span className="font-normal text-ink">{r.name}</span>
                <span className="text-ink/50">
                  {r.guide ? " · Local Guide" : ""} · {r.when}
                </span>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          {FEATURED.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Review ${idx + 1}`}
              className="group relative h-6 w-12"
            >
              <span className="absolute left-0 right-0 top-1/2 h-px bg-ink/20" />
              {idx === i && (
                <motion.span
                  key={`p-${i}`}
                  className="absolute left-0 top-1/2 h-px w-full origin-left bg-ink"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 7.5, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Btn to="/reviews" variant="ghost">
            Read all reviews
          </Btn>
          <Btn href={SITE.reviewLink} variant="ghost" arrow={false}>
            Write a review
          </Btn>
        </div>
      </div>
    </section>
  );
}
