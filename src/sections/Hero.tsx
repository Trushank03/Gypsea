import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MaskText } from "../components/Reveal";
import { Btn } from "../components/Btn";
import { EASE, useReady } from "../lib/motion";
import { LAMPS, px } from "../lib/images";
import { SITE } from "../lib/site";

const BOKEH = [
  { l: "8%", t: "22%", s: 180, d: "0s", o: "bg-marigold/30" },
  { l: "74%", t: "18%", s: 240, d: "-4s", o: "bg-marigold/25" },
  { l: "58%", t: "62%", s: 140, d: "-8s", o: "bg-white/20" },
  { l: "22%", t: "70%", s: 210, d: "-2s", o: "bg-marigold/20" },
  { l: "88%", t: "55%", s: 120, d: "-10s", o: "bg-white/15" },
];

export function Hero() {
  const ready = useReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const o = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[680px] overflow-hidden bg-ink text-white">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.img
          src={px(LAMPS, 2400)}
          alt="Warm pendant lamps over the dining room"
          className="h-full w-full object-cover"
          initial={{ scale: 1.22 }}
          animate={{ scale: ready ? 1.04 : 1.22 }}
          transition={{ duration: 4, delay: 0.1, ease: EASE }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/10 to-ink/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/35 via-transparent to-ink/35" />

      {BOKEH.map((b, i) => (
        <div
          key={i}
          className={`bokeh absolute rounded-full blur-3xl ${b.o}`}
          style={{ left: b.l, top: b.t, width: b.s, height: b.s, animationDelay: b.d }}
        />
      ))}

      <motion.div
        style={{ y: textY, opacity: o }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          className="eyebrow mb-8 flex items-center gap-4 text-white/85"
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
        >
          <span className="h-px w-8 bg-marigold" />
          Airoli · Navi Mumbai
          <span className="h-px w-8 bg-marigold" />
        </motion.p>

        <MaskText
          as="h1"
          when={ready}
          delay={0.45}
          stagger={0.12}
          text="Escape *the usual.*"
          className="display text-[clamp(3.6rem,12.5vw,11.5rem)] leading-[0.9]"
        />

        <motion.p
          className="mt-9 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.3, delay: 1.3, ease: EASE }}
        >
          A laid-back neighbourhood café for wok-tossed noodles, crispy starters and
          hearty continental plates, under warm lights and good company.
        </motion.p>

        <motion.div
          className="mt-11 flex flex-col items-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 1.6, ease: EASE }}
        >
          <Btn to="/reserve" variant="marigold">
            Reserve a table
          </Btn>
          <Btn to="/menu" variant="light">
            Explore the menu
          </Btn>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-6 pb-7 text-[11px] uppercase tracking-[0.25em] text-white/75 md:px-10"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1.5, delay: 2 }}
      >
        <span className="hidden max-w-[16rem] leading-relaxed md:block">
          Plot 11, Sector 1
          <br />
          Airoli, Navi Mumbai
        </span>
        <span className="mx-auto flex flex-col items-center gap-3 md:mx-0">
          Scroll
          <span className="scroll-line block h-12 w-px bg-white/80" />
        </span>
        <span className="hidden text-right leading-relaxed md:block">
          <span className="text-marigold">★ {SITE.rating}</span> · {SITE.reviews} reviews
          <br />
          About ₹1,000 for two
        </span>
      </motion.div>
    </section>
  );
}
