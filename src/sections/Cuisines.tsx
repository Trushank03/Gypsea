import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { MaskText, SectionLabel } from "../components/Reveal";
import { cn } from "../utils/cn";
import { px } from "../lib/images";
import { MEDIA } from "../lib/media";
import { EASE } from "../lib/motion";

const PANELS: {
  n: string;
  title: string;
  note: string;
  img: number | string;
  cat: string;
  dishes: string[];
}[] = [
  {
    n: "01",
    title: "Chinese & Asian",
    note: "Wok-tossed noodles, glossy manchurian and a peppery manchow soup.",
    img: 28895969,
    cat: "chinese",
    dishes: ["Veg Hakka Noodles", "Manchow Soup", "Gobi Manchurian"],
  },
  {
    n: "02",
    title: "Continental",
    note: "Creamy pastas and comforting plates, served with garlic toast.",
    img: 31269840,
    cat: "continental",
    dishes: ["Creamy Alfredo", "Red Sauce Pasta", "Herbed Penne"],
  },
  {
    n: "03",
    title: "American & Street",
    note: "Stacked burgers, golden fries and momos made for sharing.",
    img: MEDIA.dragonBurgers,
    cat: "american",
    dishes: ["Dragon Burger", "Peri-Peri Fries", "Paneer Momos"],
  },
  {
    n: "04",
    title: "Sips",
    note: "Cold coffees and lattes, served with steel straws.",
    img: 12900864,
    cat: "sips",
    dishes: ["Iced Coffee", "Cold Coffee", "Café Latte"],
  },
];

export function Cuisines() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-paper px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex flex-col justify-between gap-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <SectionLabel n="02">The kitchen</SectionLabel>
            <MaskText
              as="h2"
              text="Four corners. *One table.*"
              className="display mt-8 text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.98]"
            />
          </div>
          <p className="max-w-sm leading-relaxed text-ink/65">
            The menu travels across cuisines, but always lands on dishes you already love, done with
            care rather than experimental fusion.
          </p>
        </div>

        <div className="flex h-[780px] flex-col gap-3 md:h-[72vh] md:min-h-[560px] md:flex-row">
          {PANELS.map((p, i) => {
            const on = active === i;
            return (
              <motion.div
                key={p.n}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="relative cursor-pointer overflow-hidden bg-ink transition-[flex] duration-[900ms] ease-silk"
                style={{ flex: on ? 5 : 1 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 1.1, delay: i * 0.1, ease: EASE }}
              >
                <img
                  src={typeof p.img === "number" ? px(p.img, 1400) : p.img}
                  alt={p.title}
                  loading="lazy"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-all duration-[1400ms] ease-silk",
                    on ? "scale-100 opacity-100" : "scale-125 opacity-60"
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/10" />

                {/* collapsed label */}
                <div
                  className={cn(
                    "absolute bottom-6 left-6 text-white transition-opacity duration-500 md:bottom-8 md:left-1/2 md:-translate-x-1/2 md:[writing-mode:vertical-rl] md:rotate-180",
                    on ? "opacity-0" : "opacity-100 delay-300"
                  )}
                >
                  <span className="display text-2xl italic md:text-3xl">{p.title}</span>
                </div>

                {/* expanded content */}
                <div
                  className={cn(
                    "absolute bottom-0 left-0 w-[min(34rem,88vw)] p-6 text-white transition-all duration-700 ease-silk md:p-10",
                    on ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-6 opacity-0"
                  )}
                >
                  <p className="eyebrow mb-4 text-marigold">{p.n}</p>
                  <h3 className="display text-4xl leading-none md:text-6xl">{p.title}</h3>
                  <p className="mt-4 max-w-md text-white/80">{p.note}</p>
                  <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 font-display text-lg italic text-white/90">
                    {p.dishes.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <Link
                    to={`/menu?cat=${p.cat}`}
                    className="eyebrow link-u mt-8 inline-block text-white"
                  >
                    See on the menu →
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
