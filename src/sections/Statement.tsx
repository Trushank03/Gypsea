import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ParallaxImage, ScrubText, SectionLabel } from "../components/Reveal";
import { Btn } from "../components/Btn";
import { px } from "../lib/images";
import { MEDIA } from "../lib/media";

function Badge() {
  const text = "FAST FOOD • INDO-CHINESE • CONTINENTAL • ";
  return (
    <div className="relative grid h-36 w-36 place-items-center rounded-full bg-ivory md:h-44 md:w-44">
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="circ" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <text fontSize="13.5" letterSpacing="4.4" fill="#151d47" fontFamily="Jost" fontWeight="400">
          <textPath href="#circ">{text + text.slice(0, 8)}</textPath>
        </text>
      </svg>
      <span className="font-script text-4xl text-saffron md:text-5xl">g</span>
    </div>
  );
}

export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y2 = useTransform(scrollYProgress, [0, 1], [60, -90]);

  return (
    <section className="relative bg-ivory px-6 py-28 md:px-12 md:py-44">
      <div ref={ref} className="mx-auto grid max-w-[1500px] items-start gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionLabel n="01">The café</SectionLabel>
          <ScrubText
            className="display mt-10 text-[clamp(2rem,4.6vw,4.4rem)] leading-[1.12]"
            text="Gypsea is a neighbourhood café where *familiar favourites* are made with care — noodles from a hot wok, garlic bread straight from the oven, momos by the dozen — and nobody is in a hurry to leave."
          />
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <Btn to="/story" variant="ghost">
              Our story
            </Btn>
            <p className="max-w-xs text-sm leading-relaxed text-ink/60">
              Quick bites or a proper sit-down with friends, there is always a table for you.
            </p>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <ParallaxImage
            src={MEDIA.frontGate}
            alt="The front gate of Gypsea Cafe in Airoli"
            className="aspect-[4/5] w-full"
            cursor="View"
          />
          <motion.div style={{ y: y2 }} className="absolute -left-8 -top-10 z-10 md:-left-16">
            <Badge />
          </motion.div>
          <ParallaxImage
            src={px(40248392, 800)}
            alt="Cappuccino beside pastel flowers"
            className="absolute -bottom-16 -left-6 hidden aspect-square w-40 border-8 border-ivory md:block lg:-left-20 lg:w-52"
          />
        </div>
      </div>
    </section>
  );
}
