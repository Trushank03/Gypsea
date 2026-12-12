import { Garland } from "./Garland";
import { Btn } from "./Btn";
import { MaskText, Reveal } from "./Reveal";
import { SITE } from "../lib/site";

export function ClosingCTA({
  title = "Your table is *waiting.*",
  sub = "Drop in for a quick bite, or book ahead for friends and family.",
}: {
  title?: string;
  sub?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-paper pb-28 pt-4 text-center md:pb-40">
      <Garland />
      <div className="mx-auto mt-20 max-w-4xl px-6 md:mt-28">
        <Reveal y={14}>
          <p className="font-script text-5xl text-saffron md:text-6xl">welcome in</p>
        </Reveal>
        <MaskText
          as="h2"
          text={title}
          className="display mt-4 text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.95]"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-md leading-relaxed text-ink/65">{sub}</p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Btn to="/reserve">Reserve a table</Btn>
            <Btn href={SITE.mapsLink} variant="ghost">
              Get directions
            </Btn>
          </div>
          <p className="mt-12 text-sm text-ink/50">
            {SITE.address.join(" · ")} — {SITE.landmark}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
