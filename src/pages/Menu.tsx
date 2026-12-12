import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useSpring } from "motion/react";
import { PageHero } from "../components/PageHero";
import { Btn } from "../components/Btn";
import { Reveal, MaskText } from "../components/Reveal";
import { ClosingCTA } from "../components/ClosingCTA";
import { CATS, MENU, type Dish } from "../data/menu";
import { px } from "../lib/images";
import { EASE } from "../lib/motion";
import { cn } from "../utils/cn";
import { SITE } from "../lib/site";

function VegMark({ veg }: { veg: boolean }) {
  return (
    <span
      title={veg ? "Vegetarian" : "Non-vegetarian"}
      className={cn(
        "grid h-[14px] w-[14px] shrink-0 place-items-center border",
        veg ? "border-emerald-700" : "border-red-700"
      )}
    >
      <span className={cn("h-[6px] w-[6px] rounded-full", veg ? "bg-emerald-700" : "bg-red-700")} />
    </span>
  );
}

export default function Menu() {
  const [params, setParams] = useSearchParams();
  const initial = params.get("cat");
  const [cat, setCat] = useState(CATS.some((c) => c.id === initial) ? (initial as string) : "all");
  const [hover, setHover] = useState<Dish | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 26 });
  const sy = useSpring(my, { stiffness: 220, damping: 26 });

  const items = cat === "all" ? MENU : MENU.filter((d) => d.cat === cat);

  const pick = (id: string) => {
    setCat(id);
    setParams(id === "all" ? {} : { cat: id }, { replace: true });
  };

  return (
    <>
      <PageHero
        eyebrow="The menu"
        title="Familiar favourites, *done with care*"
        sub="From wok-tossed noodles to cheesy garlic bread — something for every craving, under one roof."
        image={13062441}
        position="center 60%"
      />

      {/* sticky category bar */}
      <div className="sticky top-[58px] z-30 border-b border-ink/10 bg-ivory/90 backdrop-blur-md md:top-[64px]">
        <div className="no-scrollbar mx-auto flex max-w-[1500px] gap-2 overflow-x-auto px-4 md:justify-center md:gap-6 md:px-12">
          <LayoutGroup>
            {CATS.map((c) => {
              const on = cat === c.id;
              const n = c.id === "all" ? MENU.length : MENU.filter((d) => d.cat === c.id).length;
              return (
                <button
                  key={c.id}
                  onClick={() => pick(c.id)}
                  className={cn(
                    "relative shrink-0 px-3 py-5 text-[11px] uppercase tracking-[0.24em] transition-colors duration-500",
                    on ? "text-ink" : "text-ink/45 hover:text-ink"
                  )}
                >
                  {c.label}
                  <sup className="ml-1 text-[9px] text-marigold">{n}</sup>
                  {on && (
                    <motion.span
                      layoutId="menu-underline"
                      className="absolute inset-x-3 bottom-0 h-px bg-ink"
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  )}
                </button>
              );
            })}
          </LayoutGroup>
        </div>
      </div>

      <section
        className="bg-ivory px-6 py-20 md:px-12 md:py-28"
        onMouseMove={(e) => {
          mx.set(e.clientX + 60);
          my.set(e.clientY - 150);
        }}
        onMouseLeave={() => setHover(null)}
      >
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="display max-w-lg text-3xl italic leading-snug text-ink/80 md:text-4xl">
              Hover any dish to peek. Order at the table, or at home.
            </p>
            <p className="flex items-center gap-6 text-xs text-ink/60">
              <span className="flex items-center gap-2">
                <VegMark veg /> Veg
              </span>
              <span className="flex items-center gap-2">
                <VegMark veg={false} /> Non-veg
              </span>
            </p>
          </Reveal>

          <motion.ul layout className="relative grid gap-x-24 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {items.map((d, i) => (
                <motion.li
                  key={d.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.8, delay: Math.min(i, 8) * 0.04, ease: EASE }}
                  onMouseEnter={() => setHover(d)}
                  className="group flex cursor-default gap-5 border-b border-ink/15 py-8"
                >
                  <img
                    src={px(d.img, 300)}
                    alt={d.name}
                    loading="lazy"
                    className="h-20 w-20 shrink-0 object-cover md:hidden"
                  />
                  <span className="eyebrow hidden w-8 pt-3 text-ink/35 md:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <VegMark veg={d.veg} />
                      <h3 className="display text-3xl leading-none transition-all duration-500 ease-silk group-hover:translate-x-2 group-hover:italic md:text-[2.2rem]">
                        {d.name}
                      </h3>
                      {d.tag && (
                        <span className="eyebrow bg-marigold/20 px-2.5 py-1.5 text-[8px] text-saffron">
                          {d.tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink/65">{d.desc}</p>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>

          <Reveal className="mt-20 grid items-center gap-10 border border-ink/15 bg-paper p-8 md:grid-cols-[1fr_auto] md:p-12">
            <div>
              <MaskText as="h3" text="About ₹1,000 *for two.*" className="display text-4xl md:text-5xl" />
              <p className="mt-4 max-w-xl leading-relaxed text-ink/65">
                Dishes and availability can change — ask your server for today's specials. Prefer to
                stay in? Gypsea is just as popular for online orders.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <Btn href={SITE.zomato}>Order online</Btn>
              <Btn to="/reserve" variant="ghost">
                Reserve a table
              </Btn>
            </div>
          </Reveal>
        </div>
      </section>

      {/* hover preview (desktop) */}
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[320px] w-[250px] md:block"
      >
        <AnimatePresence>
          {hover && (
            <motion.div
              key={hover.id}
              className="absolute inset-0 overflow-hidden bg-sand shadow-2xl shadow-ink/20"
              initial={{ opacity: 0, scale: 0.8, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <img src={px(hover.img, 700)} alt="" className="h-full w-full object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <ClosingCTA title="Hungry yet? *Come hungry.*" sub="Walk in anytime, or reserve ahead for a group." />
    </>
  );
}
