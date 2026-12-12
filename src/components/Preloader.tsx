import { useEffect } from "react";
import { motion } from "motion/react";
import { EASE, EASE_IN_OUT } from "../lib/motion";

export function Preloader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2900);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory text-ink"
      exit={{ y: "-100%" }}
      transition={{ duration: 1.2, ease: EASE_IN_OUT }}
    >
      <div className="relative flex flex-col items-center">
        <motion.span
          className="font-script text-[28vw] leading-[0.9] md:text-[11rem]"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 -5% 0 0)" }}
          transition={{ duration: 1.8, delay: 0.3, ease: EASE }}
        >
          gypsea
        </motion.span>
        <motion.span
          className="-mt-2 pl-[0.8em] text-[11px] uppercase tracking-[0.8em] md:text-xs"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: EASE }}
        >
          Cafe
        </motion.span>
        <motion.p
          className="mt-10 font-display text-xl italic text-ink/60 md:text-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.9 }}
        >
          escape the usual
        </motion.p>
      </div>
      <div className="absolute bottom-14 h-px w-40 overflow-hidden bg-ink/15">
        <motion.div
          className="h-full origin-left bg-marigold"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2.5, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
        />
      </div>
    </motion.div>
  );
}
