import { Link } from "react-router-dom";
import { Garland } from "./Garland";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { NAV, SITE } from "../lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <Garland className="opacity-90" />
      <div className="mx-auto max-w-[1500px] px-6 pb-10 pt-16 md:px-12 md:pt-24">
        <div className="grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="display max-w-md text-4xl leading-[1.1] md:text-5xl">
              A table, a <em>plate</em>, and nowhere else to be.
            </p>
            <address className="mt-10 not-italic leading-relaxed text-ivory/70">
              {SITE.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <span className="mt-2 block text-sm text-marigold">{SITE.landmark}</span>
            </address>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-3 md:col-start-7">
            <p className="eyebrow mb-6 text-marigold">Explore</p>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="link-u text-ivory/80 hover:text-ivory">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="md:col-span-3">
            <p className="eyebrow mb-6 text-marigold">Find us</p>
            <ul className="space-y-3 text-ivory/80">
              <li>
                <a href={SITE.mapsLink} target="_blank" rel="noreferrer" className="link-u">
                  Get directions
                </a>
              </li>
              <li>
                <a href={SITE.zomato} target="_blank" rel="noreferrer" className="link-u">
                  Order on Zomato
                </a>
              </li>
              <li>
                <a href={SITE.swiggy} target="_blank" rel="noreferrer" className="link-u">
                  Order on Swiggy
                </a>
              </li>
              <li>
                <a
                  href={`https://www.instagram.com/${SITE.instagram}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="link-u"
                >
                  Instagram · @{SITE.instagram}
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        <div className="relative mt-20 flex justify-center text-ivory/[0.08] select-none">
          <Logo size="xl" />
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-ivory/15 pt-6 text-xs tracking-wide text-ivory/50 md:flex-row">
          <p>© {new Date().getFullYear()} Gypsea Cafe, Airoli. All rights reserved.</p>
          <p className="font-display text-base italic text-ivory/70">escape the usual</p>
        </div>
      </div>
    </footer>
  );
}
