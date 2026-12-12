const WORDS = [
  "Wok-tossed noodles",
  "Cheesy garlic bread",
  "Paneer momos",
  "Dragon burger",
  "Peri-peri fries",
  "Manchow soup",
  "Creamy pasta",
  "Cold coffee",
];

export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center">
      {WORDS.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className="display whitespace-nowrap px-8 text-[clamp(2.6rem,6.5vw,6rem)] italic text-ivory/95 md:px-12">
            {w}
          </span>
          <span className="h-3 w-3 rounded-full bg-marigold" />
        </span>
      ))}
    </div>
  );
  return (
    <section className="overflow-hidden bg-ink py-10 md:py-14" aria-label="Menu highlights">
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </section>
  );
}
