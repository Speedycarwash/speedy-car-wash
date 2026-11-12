"use client";
// LOCKED - import gsap from here so plugins are registered exactly once.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Tells the inline failsafe in app/layout.tsx that animations loaded, so hidden
// reveal content will be animated in rather than force-shown.
if (typeof window !== "undefined") (window as unknown as { __revealReady?: boolean }).__revealReady = true;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, useGSAP };
