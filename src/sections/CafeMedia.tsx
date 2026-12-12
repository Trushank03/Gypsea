import { Btn } from "../components/Btn";
import { CafeVideo, PlayBadge } from "../components/CafeVideo";
import { MaskText, Reveal, SectionLabel } from "../components/Reveal";
import { MEDIA } from "../lib/media";

const TILES = [
  {
    key: "gate",
    cap: "The front gate, Sector 1",
    src: MEDIA.frontGate,
    video: false,
  },
  {
    key: "space",
    cap: "Inside, in motion",
    src: MEDIA.cafeSpaceVideo,
    poster: MEDIA.cafeSpacePoster,
    video: true,
  },
  {
    key: "burgers",
    cap: "Dragon burgers, freshly stacked",
    src: MEDIA.dragonBurgers,
    video: false,
  },
  {
    key: "wander",
    cap: "A little wander around",
    src: MEDIA.cafeVideo,
    poster: MEDIA.cafePoster,
    video: true,
  },
];

export function CafeMedia() {
  return (
    <section className="bg-paper px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <div>
            <SectionLabel n="04">In motion</SectionLabel>
            <MaskText
              as="h2"
              text="The café, *up close*"
              className="display mt-8 max-w-2xl text-[clamp(2.6rem,6.2vw,5.6rem)] leading-[1]"
            />
          </div>
          <div className="flex flex-col items-start gap-6 md:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-ink/65 md:text-right">
              A few real corners of Gypsea — the gate you'll walk through, the room you'll settle
              into, and the plates worth coming back for.
            </p>
            <Btn to="/gallery" variant="ghost">
              See the gallery
            </Btn>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
          {TILES.map((t, i) => (
            <Reveal key={t.key} delay={i * 0.08} y={30}>
              <figure className="group relative aspect-[4/5] overflow-hidden bg-sand">
                {t.video ? (
                  <CafeVideo
                    src={t.src}
                    poster={t.poster}
                    label={t.cap}
                    className="transition-transform duration-[1600ms] ease-silk group-hover:scale-105"
                  />
                ) : (
                  <img
                    src={t.src}
                    alt={t.cap}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1600ms] ease-silk group-hover:scale-105"
                  />
                )}

                {t.video && (
                  <PlayBadge className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
                )}

                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent p-4 pt-14 text-white md:p-5 md:pt-16">
                  <span className="display text-lg italic leading-tight md:text-xl">{t.cap}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
