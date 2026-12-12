import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { PageHero } from "../components/PageHero";
import { ClosingCTA } from "../components/ClosingCTA";
import { CafeVideo, PlayBadge } from "../components/CafeVideo";
import { MaskText, Reveal } from "../components/Reveal";
import { px, MODERN } from "../lib/images";
import { MEDIA } from "../lib/media";
import { EASE } from "../lib/motion";
import { cn } from "../utils/cn";
import { getLenis } from "../lib/lenis";
import { SITE } from "../lib/site";

type Cat = "space" | "plates" | "sips" | "motion";
interface Shot {
  key: string;
  cat: Cat;
  r: "p" | "l" | "s";
  cap: string;
  thumb: string;
  full: string;
  video?: boolean;
}

const shot = (id: number, cat: Cat, r: Shot["r"], cap: string): Shot => ({
  key: `p${id}`,
  cat,
  r,
  cap,
  thumb: px(id, 1000),
  full: px(id, 2000),
});

const SHOTS: Shot[] = [
  {
    key: "front-gate",
    cat: "space",
    r: "p",
    cap: "The front gate, Sector 1",
    thumb: MEDIA.frontGate,
    full: MEDIA.frontGate,
  },
  {
    key: "space-video",
    cat: "motion",
    r: "p",
    cap: "The room, in motion",
    thumb: MEDIA.cafeSpacePoster,
    full: MEDIA.cafeSpaceVideo,
    video: true,
  },
  {
    key: "dragon-burgers",
    cat: "plates",
    r: "p",
    cap: "Dragon burgers at Gypsea",
    thumb: MEDIA.dragonBurgers,
    full: MEDIA.dragonBurgers,
  },
  {
    key: "cafe-video",
    cat: "motion",
    r: "p",
    cap: "A quick look around",
    thumb: MEDIA.cafePoster,
    full: MEDIA.cafeVideo,
    video: true,
  },
  shot(776538, "space", "l", "Warm lamps, soft corners"),
  shot(28895969, "plates", "p", "Wok-tossed and glossy"),
  shot(40248392, "sips", "p", "Cappuccino, pastel flowers"),
  shot(34400323, "space", "l", "Lantern glow"),
  shot(13062441, "plates", "l", "Cheese garlic bread"),
  shot(12900864, "sips", "p", "Iced coffee, steel straw"),
  shot(18721993, "space", "l", "Green corners"),
  shot(18803177, "plates", "l", "Momos, fresh and hot"),
  shot(34206671, "space", "l", "Golden hour by the window"),
  shot(31269840, "plates", "p", "Creamy fettuccine"),
  shot(35289286, "sips", "p", "Latte with dried flowers"),
  shot(MODERN, "space", "l", "Quiet seating"),
  shot(12653336, "plates", "l", "Burgers & fries"),
  shot(39680279, "sips", "p", "Cold coffee, rustic table"),
  shot(11696469, "space", "l", "Framed walls"),
  shot(29631489, "plates", "s", "Manchurian, garnished"),
  shot(39784765, "sips", "l", "A window seat and a coffee"),
  shot(2235832, "plates", "l", "Crisp golden fries"),
];

const FILTERS: { id: "all" | Cat; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "space", label: "The space" },
  { id: "plates", label: "On the table" },
  { id: "sips", label: "Sips" },
  { id: "motion", label: "In motion" },
];

const ratio = { p: "aspect-[3/4]", l: "aspect-[4/3]", s: "aspect-square" };

export default function Gallery() {
  const [f, setF] = useState<"all" | Cat>("all");
  const [open, setOpen] = useState<number | null>(null);
  const list = f === "all" ? SHOTS : SHOTS.filter((s) => s.cat === f);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length)),
    [list.length]
  );

  useEffect(() => {
    if (open === null) return;
    getLenis()?.stop();
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    return () => {
      window.removeEventListener("keydown", k);
      getLenis()?.start();
    };
  }, [open, close, step]);

  const cur = open !== null ? list[open] : null;

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Light, plates & *good company*"
        sub="A little look at the lamps, the plants, the plates and everything in between."
        image={MODERN}
      />

      <section className="bg-ivory px-4 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-14 flex flex-wrap items-center justify-center gap-3">
            <LayoutGroup>
              {FILTERS.map((x) => (
                <button
                  key={x.id}
                  onClick={() => setF(x.id)}
                  className={cn(
                    "relative px-6 py-3 text-[11px] uppercase tracking-[0.24em] transition-colors duration-500",
                    f === x.id ? "text-ivory" : "text-ink/55 hover:text-ink"
                  )}
                >
                  {f === x.id && (
                    <motion.span
                      layoutId="gal-pill"
                      className="absolute inset-0 bg-ink"
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  )}
                  <span className="relative">{x.label}</span>
                </button>
              ))}
            </LayoutGroup>
          </div>

          <motion.div className="relative columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-6">
            <AnimatePresence mode="sync">
              {list.map((s, i) => (
                <motion.figure
                  key={s.key}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.9, delay: Math.min(i, 6) * 0.05, ease: EASE }}
                  className="group relative mb-4 cursor-pointer break-inside-avoid overflow-hidden bg-sand lg:mb-6"
                  data-cursor={s.video ? "Watch" : "View"}
                  onClick={() => setOpen(i)}
                >
                  <div className={cn("w-full overflow-hidden", ratio[s.r])}>
                    {s.video ? (
                      <CafeVideo
                        src={s.full}
                        poster={s.thumb}
                        label={s.cap}
                        className="transition-transform duration-[1500ms] ease-silk group-hover:scale-110"
                      />
                    ) : (
                      <img
                        src={s.thumb}
                        alt={s.cap}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1500ms] ease-silk group-hover:scale-110"
                      />
                    )}
                  </div>
                  {s.video && (
                    <PlayBadge className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ease-silk group-hover:scale-110" />
                  )}
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent p-5 pt-16 text-white opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                    <span className="display text-xl italic">{s.cap}</span>
                  </figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>

          <Reveal className="mt-20 text-center">
            <p className="display text-3xl italic md:text-4xl">Snap yours, tag us @{SITE.instagram}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper px-6 py-24 text-center md:py-32">
        <MaskText
          as="h2"
          text="Made for *clicking pictures*"
          className="display mx-auto max-w-4xl text-[clamp(2.6rem,6vw,5.5rem)] leading-[1]"
        />
        <Reveal>
          <p className="mx-auto mt-8 max-w-md leading-relaxed text-ink/65">
            Guests say the ambience is beautiful, cosy and picture-perfect. Come see the light for yourself.
          </p>
        </Reveal>
      </section>

      <AnimatePresence>
        {cur && open !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={close}
          >
            <button
              className="eyebrow absolute right-6 top-6 z-10 text-white/80 hover:text-white md:right-10 md:top-8"
              onClick={close}
            >
              Close ✕
            </button>
            <button
              aria-label="Previous"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 p-4 text-3xl text-white/70 hover:text-white md:left-8"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
            >
              ←
            </button>
            <button
              aria-label="Next"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 p-4 text-3xl text-white/70 hover:text-white md:right-8"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
            >
              →
            </button>
            <AnimatePresence mode="wait">
              <motion.figure
                key={cur.key}
                className="max-h-full max-w-5xl"
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.6, ease: EASE }}
                onClick={(e) => e.stopPropagation()}
              >
                {cur.video ? (
                  <video
                    key={cur.key}
                    src={cur.full}
                    poster={cur.thumb}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-label={cur.cap}
                    className="max-h-[78vh] w-auto max-w-full object-contain"
                  />
                ) : (
                  <img
                    src={cur.full}
                    alt={cur.cap}
                    className="max-h-[78vh] w-auto max-w-full object-contain"
                  />
                )}
                <figcaption className="mt-5 flex items-center justify-between text-white/80">
                  <span className="display text-2xl italic">{cur.cap}</span>
                  <span className="eyebrow">
                    {open + 1} / {list.length}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <ClosingCTA title="Better in *person.*" sub="Come for the pictures, stay for the garlic bread." />
    </>
  );
}
