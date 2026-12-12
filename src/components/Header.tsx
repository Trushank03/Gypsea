import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "../utils/cn";
import { Logo } from "./Logo";
import { NAV, SITE } from "../lib/site";
import { px } from "../lib/images";
import { EASE, EASE_IN_OUT } from "../lib/motion";
import { getLenis } from "../lib/lenis";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [preview, setPreview] = useState(NAV[0].img);
  const { pathname } = useLocation();
  const wasOpen = useRef(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 60);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // The desktop header shows the full nav, so close the mobile overlay if we
  // grow past the hamburger breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      wasOpen.current = true;
    } else if (wasOpen.current) {
      lenis?.start();
      wasOpen.current = false;
    }
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const solid = scrolled && !open;
  const dark = open || scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-silk",
          solid ? "border-b border-ink/10 bg-ivory/85 py-2 backdrop-blur-md" : "py-5 md:py-7",
          dark ? "text-ink" : "text-white"
        )}
      >
        <div className="mx-auto grid max-w-[1800px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10 lg:flex lg:justify-between lg:gap-8">
          <button
            onClick={() => setOpen((v) => !v)}
            className="group flex items-center gap-4 justify-self-start lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="relative block h-3 w-8">
              <motion.span
                className="absolute left-0 top-0 block h-px w-full bg-current"
                animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              />
              <motion.span
                className="absolute bottom-0 left-0 block h-px bg-current"
                animate={open ? { rotate: -45, y: -5, width: "100%" } : { rotate: 0, y: 0, width: "60%" }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </span>
            <span className="eyebrow hidden sm:block">{open ? "Close" : "Menu"}</span>
          </button>

          <Link
            to="/"
            aria-label="Gypsea Cafe — home"
            className="justify-self-center lg:justify-self-start"
          >
            <Logo className={cn("transition-transform duration-700 ease-silk", solid && "scale-[0.78]")} />
          </Link>

          <nav className="hidden items-center gap-5 xl:gap-8 lg:flex" aria-label="Primary">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative whitespace-nowrap py-2 text-[0.67rem] font-normal uppercase leading-none tracking-[0.2em] transition-colors duration-300",
                    isActive ? "text-marigold" : "hover:text-marigold"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {n.label}
                    <span
                      className={cn(
                        "absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-marigold transition-opacity duration-300",
                        isActive ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="justify-self-end">
            <Link
              to="/reserve"
              className={cn(
                "eyebrow link-u py-2 transition-colors",
                !dark && "text-white"
              )}
            >
              <span className="hidden sm:inline">Reserve a table</span>
              <span className="sm:hidden">Reserve</span>
            </Link>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="nav"
            data-lenis-prevent
            className="fixed inset-0 z-40 overflow-y-auto bg-ivory text-ink lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.95, ease: EASE_IN_OUT }}
          >
            <div className="grid min-h-full lg:grid-cols-[1.1fr_1fr]">
              <nav className="flex flex-col justify-center px-8 pb-16 pt-28 md:px-20">
                <ul className="space-y-1 md:space-y-2">
                  {NAV.map((n, i) => (
                    <li key={n.to} className="overflow-hidden">
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 1, delay: 0.35 + i * 0.06, ease: EASE }}
                      >
                        <NavLink
                          to={n.to}
                          end={n.to === "/"}
                          onMouseEnter={() => setPreview(n.img)}
                          onFocus={() => setPreview(n.img)}
                          className={({ isActive }) =>
                            cn(
                              "group flex items-baseline gap-5 py-1 transition-colors duration-500",
                              isActive ? "text-ink" : "text-ink/45 hover:text-ink"
                            )
                          }
                        >
                          {({ isActive }) => (
                            <>
                              <span className="eyebrow w-6 text-marigold">0{i + 1}</span>
                              <span className="display text-[clamp(2.3rem,6vw,5rem)] leading-[1.08] transition-all duration-500 ease-silk group-hover:translate-x-3 group-hover:italic">
                                {n.label}
                              </span>
                              {isActive && <span className="h-2 w-2 translate-y-[-0.6em] rounded-full bg-marigold" />}
                            </>
                          )}
                        </NavLink>
                      </motion.div>
                    </li>
                  ))}
                </ul>

                <motion.div
                  className="mt-14 flex flex-wrap items-end justify-between gap-8 border-t border-ink/15 pt-8 text-sm text-ink/70"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                >
                  <address className="not-italic leading-relaxed">
                    {SITE.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                  <a
                    href={`https://www.instagram.com/${SITE.instagram}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="link-u eyebrow"
                  >
                    @{SITE.instagram}
                  </a>
                </motion.div>
              </nav>

              <div className="relative hidden overflow-hidden lg:block">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={preview}
                    src={px(preview, 1200)}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.12 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.1, ease: EASE }}
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                <p className="absolute bottom-10 left-10 font-display text-3xl italic text-white">
                  escape the usual
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
