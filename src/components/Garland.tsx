import { useMemo } from "react";
import { motion } from "motion/react";
import { cn } from "../utils/cn";
import { EASE } from "../lib/motion";

const W = 1440;
const SWAG = 240;
const COLORS = ["#E4A02E", "#F0B94A", "#D6792A", "#EDAA3A", "#F5C95E"];

const rnd = (n: number) => {
  const s = Math.sin(n * 12.9898) * 43758.5453;
  return s - Math.floor(s);
};

/** A drooping marigold toran — a nod to the garlands over the café's doorway. */
export function Garland({ className }: { className?: string }) {
  const { flowers, thread } = useMemo(() => {
    const flowers: { x: number; y: number; c: string; r: number; k: number }[] = [];
    const pts: string[] = [];
    for (let x = -12; x <= W + 12; x += 13) {
      const t = (((x % SWAG) + SWAG) % SWAG) / SWAG;
      const y = 8 + 40 * Math.sin(Math.PI * t);
      pts.push(`${x},${y}`);
      flowers.push({
        x: x + (rnd(x) - 0.5) * 4,
        y: y + 6 + (rnd(x + 3) - 0.5) * 5,
        c: COLORS[Math.floor(rnd(x + 7) * COLORS.length)],
        r: 7.5 + rnd(x + 11) * 3,
        k: Math.floor(rnd(x + 5) * 4),
      });
    }
    return { flowers, thread: `M${pts.join(" L")}` };
  }, []);

  return (
    <motion.div
      className={cn("pointer-events-none w-full overflow-hidden", className)}
      initial={{ opacity: 0, y: -24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.6, ease: EASE }}
      aria-hidden
    >
      <svg
        viewBox={`0 0 ${W} 80`}
        preserveAspectRatio="xMidYMin slice"
        className="sway block h-[64px] w-full md:h-[88px]"
      >
        <path d={thread} fill="none" stroke="#8a6a2c" strokeOpacity=".55" strokeWidth="1" />
        {flowers.map((f, i) => (
          <g key={i} transform={`translate(${f.x} ${f.y})`}>
            <circle r={f.r} fill={f.c} />
            <circle r={f.r * 0.62} cx={f.k % 2 ? 1 : -1} cy={f.k > 1 ? 1 : -1} fill="#fff" fillOpacity=".22" />
            <circle r={f.r * 0.3} fill="#B8641A" fillOpacity=".55" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}
