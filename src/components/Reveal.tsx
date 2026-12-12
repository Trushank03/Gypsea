import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "../utils/cn";
import { EASE } from "../lib/motion";

/** Splits "Escape *the usual.*" into words, tracking *italic* runs. */
function parseWords(text: string) {
  let em = false;
  return text.split(" ").map((tok) => {
    if (tok.startsWith("*")) em = true;
    const word = tok.replace(/\*/g, "");
    const isEm = em;
    if (tok.endsWith("*") && tok.length > 1) em = false;
    return { word, em: isEm };
  });
}

export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

type MaskProps = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** if given, animation is driven by this flag instead of scroll visibility */
  when?: boolean;
};

/** Word-by-word masked rise. Use *asterisks* for italic words. */
export function MaskText({
  text,
  as: Tag = "div",
  className,
  delay = 0,
  stagger = 0.07,
  when,
}: MaskProps) {
  const words = parseWords(text);
  const trigger =
    when === undefined
      ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -8% 0px" } }
      : { animate: when ? "show" : "hidden" };
  return (
    <Tag className={className} aria-label={text.replace(/\*/g, "")}>
      {/* The in-view trigger lives on this wrapper, not the words: the words
          start shifted 115% down inside an overflow-hidden mask, so an
          IntersectionObserver on them would never report them as visible. */}
      <motion.span
        className="inline"
        initial="hidden"
        variants={{ hidden: {}, show: {} }}
        {...trigger}
      >
        {words.map((w, i) => (
          <span key={i} aria-hidden>
            <span className="inline-block overflow-hidden px-[0.04em] pb-[0.14em] -mb-[0.14em] align-bottom">
              <motion.span
                className={cn("inline-block will-change-transform", w.em && "italic")}
                variants={{
                  hidden: { y: "115%" },
                  show: {
                    y: "0%",
                    transition: { duration: 1.15, delay: delay + i * stagger, ease: EASE },
                  },
                }}
              >
                {w.word}
              </motion.span>
            </span>{" "}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

function ScrubWord({
  children,
  progress,
  range,
  em,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  em: boolean;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={cn("inline-block", em && "italic")}>
        {children}
      </motion.span>{" "}
    </>
  );
}

/** Paragraph whose words light up as you scroll past it. */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.5"],
  });
  const words = parseWords(text);
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <ScrubWord
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          em={w.em}
        >
          {w.word}
        </ScrubWord>
      ))}
    </p>
  );
}

export function ParallaxImage({
  src,
  alt,
  className,
  intensity = 8,
  cursor,
}: {
  src: string;
  alt: string;
  className?: string;
  /** percent of travel, max 9 */
  intensity?: number;
  cursor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${intensity}%`, `${intensity}%`]);
  return (
    <motion.div
      ref={ref}
      data-cursor={cursor}
      className={cn("relative overflow-hidden bg-sand", className)}
      initial={{ clipPath: "inset(14% 10% 14% 10%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.5, ease: EASE }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        draggable={false}
        style={{ y }}
        className="absolute -top-[10%] left-0 h-[120%] w-full object-cover"
      />
    </motion.div>
  );
}

export function Counter({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to]);
  const shown = val.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span ref={ref}>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}

export function SectionLabel({
  n,
  children,
  light,
  className,
}: {
  n?: string;
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal y={14} className={cn("flex items-center gap-4", className)}>
      {n && <span className="eyebrow text-marigold">{n}</span>}
      <span className={cn("h-px w-10", light ? "bg-white/40" : "bg-ink/30")} />
      <span className={cn("eyebrow", light ? "text-white/80" : "text-ink/70")}>{children}</span>
    </Reveal>
  );
}
