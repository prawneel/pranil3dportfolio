import Lenis from "lenis";

export function initLenis() {
  const lenis = new Lenis({
    duration: 1.1, // more responsive
    touchMultiplier: 1.2, // a bit more responsive
    gestureOrientation: "vertical",
    wheelMultiplier: 1.1, // a bit more responsive
    infinite: false,
    lerp: 0.12, // less lag, still smooth
    syncTouch: true,
  });

  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  (window as any).lenis = lenis;
  return lenis;
}
