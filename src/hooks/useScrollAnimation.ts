"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type AnimationType = "fadeUp" | "fadeIn" | "slideLeft" | "slideRight" | "scaleIn" | "staggerUp";

interface ScrollAnimationOptions {
  type?: AnimationType;
  delay?: number;
  duration?: number;
  staggerAmount?: number;
  start?: string;
  once?: boolean;
}

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  options: ScrollAnimationOptions = {}
) {
  const ref = useRef<T>(null);
  const {
    type = "fadeUp",
    delay = 0,
    duration = 1,
    staggerAmount = 0.15,
    start = "top 85%",
    once = true,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fromVars: gsap.TweenVars = { duration, delay, ease: "power3.out" };
    const initialVars: gsap.TweenVars = {};

    switch (type) {
      case "fadeUp":
        initialVars.opacity = 0;
        initialVars.y = 60;
        fromVars.opacity = 1;
        fromVars.y = 0;
        break;
      case "fadeIn":
        initialVars.opacity = 0;
        fromVars.opacity = 1;
        break;
      case "slideLeft":
        initialVars.opacity = 0;
        initialVars.x = 80;
        fromVars.opacity = 1;
        fromVars.x = 0;
        break;
      case "slideRight":
        initialVars.opacity = 0;
        initialVars.x = -80;
        fromVars.opacity = 1;
        fromVars.x = 0;
        break;
      case "scaleIn":
        initialVars.opacity = 0;
        initialVars.scale = 0.9;
        fromVars.opacity = 1;
        fromVars.scale = 1;
        break;
      case "staggerUp":
        break;
    }

    if (type === "staggerUp") {
      const children = el.children;
      gsap.set(children, { opacity: 0, y: 40 });
      ScrollTrigger.create({
        trigger: el,
        start,
        once,
        onEnter: () => {
          gsap.to(children, {
            opacity: 1,
            y: 0,
            duration,
            delay,
            stagger: staggerAmount,
            ease: "power3.out",
          });
        },
      });
    } else {
      gsap.set(el, initialVars);
      ScrollTrigger.create({
        trigger: el,
        start,
        once,
        onEnter: () => {
          gsap.to(el, fromVars);
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [type, delay, duration, staggerAmount, start, once]);

  return ref;
}
