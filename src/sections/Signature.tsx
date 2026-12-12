import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { MaskText, SectionLabel } from "../components/Reveal";
import { Btn } from "../components/Btn";
import { MENU, catLabel } from "../data/menu";
import { px } from "../lib/images";

const DISHES = MENU.filter((d) => d.signature);

export function Signature() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const x = useMotionValue(0);
  const progress = useTransform(x, [0, -Math.max(dist, 1)], [0, 1]);

  useEffect(() => {
    const measure = () => {
      if (wrap.current && track.current)
        setDist(Math.max(0, track.current.scrollWidth - wrap.current.offsetWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 800);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, []);

  return (
    <section className="overflow-hidden bg-ivory py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel n="03">Signatures</SectionLabel>
            <MaskText
              as="h2"
              text="What everyone *keeps ordering*"
              className="display mt-8 max-w-3xl text-[clamp(2.6rem,6.2vw,5.6rem)] leading-[1]"
            />
          </div>
          <Btn to="/menu" variant="ghost">
            Full menu
          </Btn>
        </div>
      </div>

      <div ref={wrap} className="pl-6 md:pl-12" data-cursor="Drag">
        <motion.div
          ref={track}
          drag="x"
          dragConstraints={{ left: -dist - 24, right: 0 }}
          dragElastic={0.08}
          style={{ x }}
          className="flex w-max cursor-grab gap-6 pr-12 active:cursor-grabbing md:gap-10"
        >
          {DISHES.map((d, i) => (
            <motion.article
              key={d.id}
              className="group w-[74vw] shrink-0 sm:w-[360px] md:w-[400px]"
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px -5% 0px 0px" }}
              transition={{ duration: 1.1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-[4/5] select-none overflow-hidden bg-sand">
                <img
                  src={px(d.img, 900)}
                  alt={d.name}
                  loading="lazy"
                  draggable={false}
                  className="pointer-events-none h-full w-full object-cover transition-transform duration-[1400ms] ease-silk group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 font-display text-lg italic text-white drop-shadow">
                  0{i + 1}
                </span>
                {d.tag && (
                  <span className="eyebrow absolute bottom-4 left-4 bg-ivory px-3 py-2 text-[9px] text-ink">
                    {d.tag}
                  </span>
                )}
              </div>
              <div className="mt-6 flex items-start justify-between gap-4">
                <h3 className="display text-3xl leading-tight md:text-4xl">{d.name}</h3>
                <span className="eyebrow mt-3 shrink-0 text-[9px] text-ink/50">{catLabel(d.cat).split(" ")[0]}</span>
              </div>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/65">{d.desc}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto mt-14 max-w-[1500px] px-6 md:px-12">
        <div className="relative h-px w-full bg-ink/15">
          <motion.div className="absolute inset-y-0 left-0 w-full origin-left bg-ink" style={{ scaleX: progress }} />
        </div>
        <p className="eyebrow mt-4 text-ink/45">Drag to explore</p>
      </div>
    </section>
  );
}
