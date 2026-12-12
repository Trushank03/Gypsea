import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PageHero } from "../components/PageHero";
import { Btn } from "../components/Btn";
import { Garland } from "../components/Garland";
import { MaskText, Reveal, SectionLabel } from "../components/Reveal";
import { SITE } from "../lib/site";
import { EASE } from "../lib/motion";
import { cn } from "../utils/cn";
import { MEDIA } from "../lib/media";

const FAQ = [
  {
    q: "What kind of food do you serve?",
    a: "A satisfying mix of fast food, Indo-Chinese and continental — wok-tossed noodles, crispy starters, momos, burgers, pastas and more, plus coffee and cold drinks.",
  },
  {
    q: "How much does a meal cost?",
    a: "Budget around ₹1,000 for two. It's an easy, affordable outing whether you're having a quick bite or a full meal.",
  },
  {
    q: "Can I dine in or order online?",
    a: "Both. Gypsea is popular for dine-in and for online orders — pick whichever suits your evening.",
  },
  {
    q: "Where exactly are you?",
    a: "Plot 11, Sector 1, Airoli, Navi Mumbai 400708, near Pyarelal Prajapati Hall — easy to reach from the residential parts of Airoli.",
  },
];

function Faq() {
  const [o, setO] = useState<number | null>(0);
  return (
    <ul className="border-t border-ink/20">
      {FAQ.map((f, i) => (
        <li key={f.q} className="border-b border-ink/20">
          <button
            onClick={() => setO(o === i ? null : i)}
            className="flex w-full items-center justify-between gap-6 py-7 text-left"
            aria-expanded={o === i}
          >
            <span className="display text-2xl md:text-3xl">{f.q}</span>
            <span className="relative block h-4 w-4 shrink-0">
              <span className="absolute left-0 top-1/2 h-px w-full bg-ink" />
              <motion.span
                className="absolute left-1/2 top-0 h-full w-px bg-ink"
                animate={{ scaleY: o === i ? 0 : 1 }}
                transition={{ duration: 0.4, ease: EASE }}
              />
            </span>
          </button>
          <AnimatePresence initial={false}>
            {o === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="max-w-2xl pb-8 leading-relaxed text-ink/65">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ul>
  );
}

export default function Visit() {
  return (
    <>
      <PageHero
        eyebrow="Visit & order"
        title="Find us in *Airoli*"
        sub="Tucked into Sector 1, near Pyarelal Prajapati Hall."
        image={MEDIA.frontGate}
        position="center 55%"
      />

      <section className="bg-ivory px-6 py-24 md:px-12 md:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel n="01">The address</SectionLabel>
            <address className="display mt-10 text-[clamp(2.4rem,4.6vw,4.2rem)] not-italic leading-[1.08]">
              {SITE.address.map((l, i) => (
                <MaskText key={l} text={l} delay={i * 0.12} className="block" />
              ))}
            </address>
            <Reveal delay={0.2}>
              <p className="mt-8 flex items-center gap-3 text-ink/65">
                <span className="h-2 w-2 rounded-full bg-marigold" />
                {SITE.landmark}
              </p>
              <div className="mt-12 flex flex-col gap-3 sm:flex-row">
                <Btn href={SITE.mapsLink}>Get directions</Btn>
                <Btn to="/reserve" variant="ghost">
                  Reserve a table
                </Btn>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" y={50}>
            <div className="group relative aspect-[4/3] overflow-hidden border border-ink/15 bg-mist md:aspect-[16/11]">
              <iframe
                title="Gypsea Cafe on Google Maps"
                src={SITE.mapsEmbed}
                loading="lazy"
                className="absolute inset-0 h-full w-full grayscale-[0.7] sepia-[0.15] transition-all duration-1000 group-hover:grayscale-0 group-hover:sepia-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink px-6 py-24 text-ivory md:px-12 md:py-36">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel n="02" light>
            Two ways to enjoy
          </SectionLabel>
          <MaskText
            as="h2"
            text="Sit in, or *stay in.*"
            className="display mt-8 text-[clamp(2.8rem,7vw,6.4rem)] leading-[1]"
          />
          <div className="mt-20 grid gap-px bg-ivory/15 md:grid-cols-2">
            {[
              {
                t: "Dine in",
                d: "Warm lamps, plants in every corner and spacious seating. Walk in, or reserve ahead for groups.",
                b: <Btn to="/reserve" variant="marigold">Reserve a table</Btn>,
              },
              {
                t: "Order online",
                d: "Our noodles, momos, burgers and garlic bread are just as popular delivered — find Gypsea on your favourite app.",
                b: (
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Btn href={SITE.zomato} variant="light">Zomato</Btn>
                    <Btn href={SITE.swiggy} variant="light">Swiggy</Btn>
                  </div>
                ),
              },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.12} y={30}>
                <div className="flex h-full flex-col justify-between gap-12 bg-ink p-8 transition-colors duration-700 hover:bg-ink-2 md:p-14">
                  <div>
                    <h3 className="display text-5xl italic md:text-6xl">{c.t}</h3>
                    <p className="mt-6 max-w-sm leading-relaxed text-ivory/65">{c.d}</p>
                  </div>
                  {c.b}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper px-6 py-24 md:px-12 md:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n="03">Good to know</SectionLabel>
            <MaskText as="h2" text="A few *answers*" className="display mt-8 text-5xl leading-[1] md:text-6xl" />
          </div>
          <div className={cn("lg:col-span-7 lg:col-start-6")}>
            <Faq />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ivory pb-28 pt-4 text-center md:pb-40">
        <Garland />
        <div className="mx-auto mt-20 max-w-3xl px-6">
          <p className="font-script text-5xl text-saffron md:text-6xl">see you soon</p>
          <MaskText
            as="h2"
            text="Escape *the usual.*"
            className="display mt-4 text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.95]"
          />
          <Reveal delay={0.2}>
            <div className="mt-12 flex justify-center">
              <Btn href={SITE.mapsLink}>Open in Maps</Btn>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
