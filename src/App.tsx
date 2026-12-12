import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Preloader } from "./components/Preloader";
import { Cursor } from "./components/Cursor";
import { IntroContext, EASE_IN_OUT } from "./lib/motion";
import { getLenis, initLenis } from "./lib/lenis";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Story from "./pages/Story";
import Gallery from "./pages/Gallery";
import Reviews from "./pages/Reviews";
import Reserve from "./pages/Reserve";
import Visit from "./pages/Visit";

let firstPage = true;

/** Wraps each route: ink curtain sweeps up, page swaps underneath, curtain lifts away. */
function Page({ children }: { children: ReactNode }) {
  const skip = useRef(firstPage).current;
  useEffect(() => {
    firstPage = false;
    window.scrollTo(0, 0);
    getLenis()?.scrollTo(0, { immediate: true, force: true });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.01 } }}
      exit={{ opacity: 0, transition: { duration: 0.01, delay: 0.85 } }}
    >
      {children}
      {!skip && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-ink"
          initial={{ y: "0%" }}
          animate={{
            y: "-100%",
            transition: { duration: 1, delay: 0.2, ease: EASE_IN_OUT },
          }}
          exit={{
            y: ["100%", "0%"],
            transition: { duration: 0.85, ease: EASE_IN_OUT },
          }}
        >
          <motion.span
            className="font-script text-7xl text-marigold md:text-8xl"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0, transition: { duration: 0.4, delay: 0.1 } }}
            exit={{ opacity: 1, transition: { duration: 0.4, delay: 0.35 } }}
          >
            gypsea
          </motion.span>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  useEffect(() => {
    const lenis = initLenis();
    lenis.stop();
  }, []);

  useEffect(() => {
    if (ready) getLenis()?.start();
  }, [ready]);

  return (
    <IntroContext.Provider value={ready}>
      <Cursor />
      <AnimatePresence>{!ready && <Preloader onDone={done} />}</AnimatePresence>
      <Header />
      <main>
        <AnimatePresence mode="wait">
          <Page key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/story" element={<Story />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/reserve" element={<Reserve />} />
              <Route path="/visit" element={<Visit />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Page>
        </AnimatePresence>
      </main>
      <Footer />
    </IntroContext.Provider>
  );
}
