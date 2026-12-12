import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { PageHero } from "../components/PageHero";
import { ClosingCTA } from "../components/ClosingCTA";
import { CafeVideo } from "../components/CafeVideo";
import { MaskText, ParallaxImage, Reveal, ScrubText, SectionLabel } from "../components/Reveal";
import { px, SUNSET, LAMPS, COFFEE_WINDOW, LANTERN } from "../lib/images";
import { MEDIA } from "../lib/media";
import { SITE } from "../lib/site";

const BELIEFS = [
  {
    n: "01",
    t: "Familiar, done with care",
    d: "We would rather perfect the dish you already love than reinvent it. Noodles from a properly hot wok. Garlic bread with real, stretchy cheese. Fries that stay crisp.",
  },
  {
    n: "02",
    t: "A place to linger",
    d: "Calm, cosy and unhurried. Whether you came for a quick bite or a three-hour catch-up, the table is yours until you decide otherwise.",
  },
  {
    n: "03",
    t: "The small details",
    d: "Steel straws, warm lamps, plants in every corner, marigold garlands over the doorway. It's the little things that make a café feel like yours.",
  },
];

const DAY: { t: string; d: string; img?: number; video?: string; poster?: string }[] = [
  { t: "Morning coffee", d: "A quiet cup at a window table before the day picks up speed.", img: COFFEE_WINDOW },
  {
    t: "Inside, in motion",
    d: "A slow look around the room — warm lamps, plants and room to settle in.",
    video: MEDIA.cafeVideo,
    poster: MEDIA.cafePoster,
  },
  { t: "Lunch breaks", d: "Quick, satisfying plates — noodles, burgers, garlic bread — without the wait.", img: 28895981 },
  { t: "Evening catch-ups", d: "Momos, mocktails and long conversations as the lamps come on.", img: 18803177 },
  { t: "Late-night hangouts", d: "Hot soup, crispy starters and a cold coffee, when the neighbourhood winds down.", img: LANTERN },
];

function DayStrip() {
  const ref = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);

  useEffect(() => {
    const m = () => strip.current && setDist(Math.max(0, strip.current.scrollWidth - window.innerWidth));
    m();
    const t = setTimeout(m, 600);
    window.addEventListener("resize", m);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", m);
    };
  }, []);

  return (
    <section ref={ref} className="relative bg-ink text-ivory" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={strip} style={{ x }} className="flex w-max items-center gap-10 pl-6 pr-[10vw] md:gap-16 md:pl-16">
          <div className="w-[82vw] shrink-0 md:w-[34vw]">
            <p className="eyebrow mb-8 text-marigold">05 — Through the day</p>
            <h2 className="display text-[clamp(3rem,6.5vw,6rem)] leading-[0.98]">
              A day at <em>Gypsea</em>
            </h2>
            <p className="mt-8 max-w-xs leading-relaxed text-ivory/65">
              From the first coffee to the last bowl of soup, keep scrolling.
            </p>
          </div>
          {DAY.map((d, i) => (
            <article key={d.t} className="w-[78vw] shrink-0 md:w-[30vw]">
              <div className="aspect-[4/5] overflow-hidden bg-ink-2">
                {d.video ? (
                  <CafeVideo
                    src={d.video}
                    poster={d.poster}
                    label={d.t}
                    className="transition-transform duration-[1600ms] ease-silk hover:scale-105"
                  />
                ) : (
                  <img
                    src={px(d.img!, 1000)}
                    alt={d.t}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1600ms] ease-silk hover:scale-105"
                  />
                )}
              </div>
              <div className="mt-6 flex items-baseline gap-4">
                <span className="eyebrow text-marigold">0{i + 1}</span>
                <h3 className="display text-3xl italic md:text-4xl">{d.t}</h3>
              </div>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/65">{d.d}</p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function Story() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="A café for *everyday* escapes"
        sub="Plot 11, Sector 1 — a little corner of Airoli that feels a world away."
        image={SUNSET}
        position="center 55%"
      />

      <section className="bg-ivory px-6 py-28 md:px-12 md:py-44">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel n="01">Who we are</SectionLabel>
            <ScrubText
              className="display mt-10 text-[clamp(1.9rem,3.8vw,3.4rem)] leading-[1.15]"
              text="Gypsea Cafe is a laid-back neighbourhood spot that has become a reliable go-to for casual meals in Airoli. The name says it all: *escape the usual* — and settle in."
            />
            <Reveal delay={0.1}>
              <p className="mt-10 max-w-lg leading-relaxed text-ink/70">
                The menu spans Chinese and Asian classics, American-style dishes, continental plates and
                street-food-inspired snacks. It's the kind of place where you can swing by for quick bites
                or settle in for a proper meal with friends. Familiar favourites, done with care.
              </p>
            </Reveal>
          </div>
          <div className="relative lg:col-span-5 lg:col-start-8">
            <ParallaxImage src={MEDIA.frontGate} alt="The front gate of Gypsea Cafe in Airoli" className="aspect-[3/4]" cursor="View" />
            <ParallaxImage
              src={MEDIA.cafeSpacePoster}
              alt="Inside Gypsea Cafe — warm lamps and cosy seating"
              className="absolute -bottom-12 -left-10 hidden aspect-[4/3] w-56 border-8 border-ivory md:block lg:-left-24 lg:w-72"
            />
          </div>
        </div>
      </section>

      <section className="bg-paper px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel n="02">What we believe</SectionLabel>
          <MaskText
            as="h2"
            text="Three simple *promises*"
            className="display mt-8 text-[clamp(2.8rem,6.5vw,6rem)] leading-[1]"
          />
          <div className="mt-20 border-t border-ink/20">
            {BELIEFS.map((b, i) => (
              <Reveal key={b.n} delay={i * 0.05}>
                <div className="group grid gap-6 border-b border-ink/20 py-10 transition-colors duration-700 hover:bg-ivory md:grid-cols-12 md:px-6 md:py-14">
                  <span className="eyebrow pt-3 text-marigold md:col-span-1">{b.n}</span>
                  <h3 className="display text-4xl transition-all duration-500 ease-silk group-hover:translate-x-3 group-hover:italic md:col-span-5 md:text-5xl">
                    {b.t}
                  </h3>
                  <p className="max-w-lg leading-relaxed text-ink/65 md:col-span-5 md:col-start-8">{b.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DayStrip />

      <section className="bg-ivory px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto grid max-w-[1400px] items-center gap-16 lg:grid-cols-2">
          <ParallaxImage src={px(LAMPS, 1600)} alt="Pendant lamps in the dining room" className="aspect-[5/4]" cursor="View" />
          <div>
            <SectionLabel n="06">Good to know</SectionLabel>
            <MaskText as="h2" text="Easy, affordable, *close by*" className="display mt-8 text-5xl leading-[1.02] md:text-7xl" />
            <dl className="mt-12 divide-y divide-ink/15 border-y border-ink/15">
              {[
                ["Budget", "Around ₹1,000 for two"],
                ["Ways to enjoy", "Dine-in and online orders"],
                ["Where", `${SITE.landmark}, Sector 1`],
                ["Cuisines", "Indo-Chinese · Continental · American · Street food"],
              ].map(([k, v]) => (
                <Reveal key={k} className="grid grid-cols-[8rem_1fr] gap-4 py-5">
                  <dt className="eyebrow pt-1 text-ink/50">{k}</dt>
                  <dd className="display text-2xl">{v}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <ClosingCTA title="Come see for *yourself.*" />
    </>
  );
}
