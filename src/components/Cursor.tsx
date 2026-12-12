import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/** A soft follower that blooms into a labelled disc over draggable / viewable things. */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });
  const [label, setLabel] = useState<string | null>(null);
  const [link, setLink] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      const c = t?.closest("[data-cursor]") as HTMLElement | null;
      setLabel(c?.dataset.cursor || null);
      setLink(!c && !!t?.closest("a,button,input,select,textarea,label"));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!enabled) return null;
  const big = !!label;
  return (
    <motion.div
      className="cursor-dot pointer-events-none fixed left-0 top-0 z-[120] flex items-center justify-center rounded-full"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: big ? 92 : link ? 44 : 10,
        height: big ? 92 : link ? 44 : 10,
        backgroundColor: big ? "rgba(228,160,46,0.95)" : link ? "rgba(228,160,46,0.18)" : "rgba(228,160,46,1)",
        borderWidth: link ? 1 : 0,
        borderColor: "rgba(228,160,46,1)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
    >
      {big && (
        <span className="text-[10px] font-normal uppercase tracking-[0.25em] text-ink">{label}</span>
      )}
    </motion.div>
  );
}
