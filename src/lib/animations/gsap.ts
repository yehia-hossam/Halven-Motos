import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins once on the client. Importing gsap from here guarantees ScrollTrigger is ready.
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Duration helper: collapses to 0 when the user asked for reduced motion. */
export const dur = (s: number) => (prefersReducedMotion() ? 0 : s);
export { gsap, ScrollTrigger };
