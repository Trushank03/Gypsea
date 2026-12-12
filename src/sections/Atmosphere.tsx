import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Counter, MaskText, Reveal, SectionLabel } from "../components/Reveal";
import { px, LANTERN } from "../lib/images";
import { SITE } from "../lib/site";

const STATS = [
  { v: <Counter to={SITE.rating} decimals={1} />, l: "Rating on Google" },
  { v: <Counter to={SITE.reviews} suffix="+" />, l: "Guest reviews" },
  { v: <Counter to={SITE.budget} prefix="₹" />, l: "Around, for two" },
  { v: <Counter to={3} />, l: "Cuisines, one roof" },
];

export function Atmosphere() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <>
      <section ref={ref} className="relative flex min-h-[92svh] items-center overflow-hidden bg-ink text-white">
        <motion.img
          src={px(LANTERN, 2000)}
          alt="Warm lantern light on a café wall"
          loading="lazy"
          style={{ y }}
          className="absolute -top-[14%] left-0 h-[128%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 py-28 md:px-12">
          <SectionLabel n="05" light>
            The atmosphere
          </SectionLabel>
          <MaskText
            as="h2"
            text="Calm, cosy and perfect for *lingering.*"
            className="display mt-10 max-w-5xl text-[clamp(2.8rem,7.4vw,7rem)] leading-[0.98]"
          />
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              ["Good for late-night hangouts", "Warm lights and an easy pace — guests call it the best place in Airoli to chill."],
              ["Made for pictures", "Plants, warm lamps and plates that arrive beautifully presented."],
              ["Space to settle in", "Spacious seating for a quiet coffee or a long catch-up."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.12}>
                <div className="border-t border-white/30 pt-6">
                  <h3 className="display text-2xl italic md:text-3xl">{t}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/75">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-y-14 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.l}
              delay={i * 0.1}
              className={`px-2 text-center md:px-8 ${i > 0 ? "md:border-l md:border-ink/15" : ""}`}
            >
              <p className="display text-6xl text-ink md:text-8xl">{s.v}</p>
              <p className="eyebrow mt-5 text-ink/55">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
