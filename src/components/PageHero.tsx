import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MaskText } from "./Reveal";
import { EASE, useReady } from "../lib/motion";
import { px } from "../lib/images";

export function PageHero({
  eyebrow,
  title,
  sub,
  image,
  position = "center",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  image: number | string;
  position?: string;
}) {
  const ready = useReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const o = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-[80svh] min-h-[540px] overflow-hidden bg-ink text-white">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.img
          src={typeof image === "number" ? px(image, 2000) : image}
          alt=""
          className="h-full w-full object-cover"
          style={{ objectPosition: position }}
          initial={{ scale: 1.16 }}
          animate={{ scale: ready ? 1.02 : 1.16 }}
          transition={{ duration: 2.8, delay: 0.2, ease: EASE }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/15 to-ink/80" />
      <div className="bokeh absolute left-[12%] top-[28%] h-40 w-40 rounded-full bg-marigold/30 blur-3xl" />
      <div
        className="bokeh absolute right-[14%] top-[40%] h-56 w-56 rounded-full bg-marigold/20 blur-3xl"
        style={{ animationDelay: "-6s" }}
      />

      <motion.div
        style={{ opacity: o }}
        className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-end px-6 pb-20 text-center md:pb-28"
      >
        <motion.p
          className="eyebrow mb-7 text-marigold"
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8, ease: EASE }}
        >
          {eyebrow}
        </motion.p>
        <MaskText
          as="h1"
          when={ready}
          delay={0.95}
          text={title}
          className="display text-[clamp(3rem,9.5vw,8.2rem)] leading-[0.95]"
        />
        {sub && (
          <motion.p
            className="mt-8 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 1.5, ease: EASE }}
          >
            {sub}
          </motion.p>
        )}
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center">
        <span className="scroll-line block h-12 w-px bg-white/70" />
      </div>
    </section>
  );
}
