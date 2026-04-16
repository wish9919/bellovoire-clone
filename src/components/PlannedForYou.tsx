"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PlannedForYou() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLSpanElement>(null);
  const rightTextRef = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background image
      if (parallaxRef.current) {
        gsap.to(parallaxRef.current, {
          y: "-12%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      // Word-by-word blur animation for "Planned"
      if (leftTextRef.current) {
        const words = leftTextRef.current.querySelectorAll("[data-w]");
        gsap.set(words, { opacity: 0, filter: "blur(10px)", y: 15 });

        ScrollTrigger.create({
          trigger: leftTextRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(words, {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              duration: 0.8,
              stagger: 0.08,
              ease: "power3.out",
            });
          },
        });
      }

      // Word-by-word blur animation for "for You"
      if (rightTextRef.current) {
        const words = rightTextRef.current.querySelectorAll("[data-w]");
        gsap.set(words, { opacity: 0, filter: "blur(10px)", y: 15 });

        ScrollTrigger.create({
          trigger: rightTextRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(words, {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              duration: 0.8,
              stagger: 0.08,
              ease: "power3.out",
              delay: 0.2,
            });
          },
        });
      }

      // Description text fade up with blur
      if (descRef.current) {
        gsap.set(descRef.current, { opacity: 0, filter: "blur(6px)", y: 20 });

        ScrollTrigger.create({
          trigger: descRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(descRef.current, {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              duration: 0.8,
              ease: "power3.out",
            });
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[70vh] md:h-[90vh] overflow-hidden">
      {/* Parallax background image */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={parallaxRef}
          className="absolute inset-0 w-full h-[125%] -top-[12%] will-change-transform"
        >
          <Image
            src="https://framerusercontent.com/images/UebJjv5HqeH9BbS2vvCAQMhkef0.jpg"
            alt="Planned for you"
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      </div>

      <div className="relative z-10 flex h-full w-full px-6 md:px-16">
        <div className="flex items-start pt-16 md:pt-24 w-1/2">
          <span
            ref={leftTextRef}
            className="title-display text-5xl md:text-[8vw] text-white leading-none drop-shadow-lg"
          >
            <span data-w className="inline-block mr-[0.25em] will-change-[filter,opacity,transform]">
              Planned
            </span>
          </span>
        </div>

        <div className="flex items-start w-1/2 justify-end mt-24 md:mt-32 pt-16 md:pt-24">
          <span
            ref={rightTextRef}
            className="title-italic text-5xl md:text-[8vw] text-white leading-none drop-shadow-lg"
          >
            <span data-w className="inline-block mr-[0.25em] will-change-[filter,opacity,transform]">
              for
            </span>
            <span data-w className="inline-block mr-[0.25em] will-change-[filter,opacity,transform]">
              You
            </span>
          </span>
        </div>
      </div>

      <p
        ref={descRef}
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-10 text-white/80 text-xs md:text-sm font-sans text-center max-w-md px-4"
      >
        Every moment curated, every experience unforgettable — leave the
        planning to us.
      </p>
    </section>
  );
}
