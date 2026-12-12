import Lenis from "lenis";

let instance: Lenis | null = null;

export function initLenis() {
  if (instance) return instance;
  instance = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  const raf = (time: number) => {
    instance?.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
  return instance;
}

export const getLenis = () => instance;
