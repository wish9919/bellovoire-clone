"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const topRow = [
  {
    src: "https://framerusercontent.com/images/sISN5am0D42967KgF1MBgZtyvms.jpg?scale-down-to=2048",
    alt: "Bellevoire entrance",
  },
  {
    src: "https://framerusercontent.com/images/7t1Bj5Gkk2gdxZtwoXpejunf9xI.png?scale-down-to=2048",
    alt: "Arc de Triomphe",
  },
  {
    src: "https://framerusercontent.com/images/mgh47vznla2Yi37PKMRsseJduPY.png?scale-down-to=2048",
    alt: "Hotel view",
  },
];

const bottomRow = [
  {
    src: "https://framerusercontent.com/images/zfh2GCofPbzUPk7J28hhrCN5VY.png?scale-down-to=2048",
    alt: "Curtain detail",
  },
  {
    src: "https://framerusercontent.com/images/ILX86l8DzwamsuuoB9il7eIIun4.jpg",
    alt: "Cliffside view",
  },
  {
    src: "https://framerusercontent.com/images/aSCFdfmwOADV13PuGzCeceF4gkg.jpeg",
    alt: "Interior",
  },
];

function splitWords(text: string) {
  return text.split(" ").map((word, i) => (
    <span
      key={i}
      data-w
      className="inline-block mr-[0.25em] will-change-[filter,opacity,transform]"
    >
      {word}
    </span>
  ));
}

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const topRowRef = useRef<HTMLDivElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Word-by-word blur title animation
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll("[data-w]");
        gsap.set(words, { opacity: 0, filter: "blur(10px)", y: 15 });
        ScrollTrigger.create({
          trigger: titleRef.current,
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

      // Description fade up with blur
      if (descRef.current) {
        gsap.set(descRef.current, {
          opacity: 0,
          filter: "blur(10px)",
          y: 20,
        });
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
              delay: 0.4,
              ease: "power3.out",
            });
          },
        });
      }

      // Parallax for all gallery images
      const parallaxInners =
        sectionRef.current?.querySelectorAll("[data-parallax-inner]");
      parallaxInners?.forEach((inner) => {
        gsap.to(inner, {
          y: "-12%",
          ease: "none",
          scrollTrigger: {
            trigger: inner.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      // Top row stagger in with scale + opacity
      if (topRowRef.current) {
        const items = topRowRef.current.children;
        gsap.set(items, { opacity: 0, y: 60, scale: 0.95 });
        ScrollTrigger.create({
          trigger: topRowRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(items, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.9,
              stagger: 0.15,
              ease: "power3.out",
            });
          },
        });
      }

      // Bottom row stagger in with scale + opacity
      if (bottomRowRef.current) {
        const items = bottomRowRef.current.children;
        gsap.set(items, { opacity: 0, y: 60, scale: 0.95 });
        ScrollTrigger.create({
          trigger: bottomRowRef.current,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.to(items, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.9,
              stagger: 0.15,
              ease: "power3.out",
            });
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-32 px-6 md:px-12 overflow-hidden bg-brand-background"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header — word-by-word blur */}
        <div ref={titleRef} className="text-center mb-6">
          <h2 className="title-display text-4xl md:text-[72px]">
            {splitWords("Experience Bellevoire")}
          </h2>
          <p className="title-italic text-4xl md:text-[72px]">
            {splitWords("in Pictures")}
          </p>
        </div>

        <p
          ref={descRef}
          className="text-center text-brand-text/50 text-sm max-w-lg mx-auto mb-16 leading-relaxed"
        >
          Step inside the world of Bellevoire through our gallery — where timeless
          interiors, elegant details, and enchanting Parisian scenes come together
          to tell the story of your next unforgettable escape.
        </p>

        {/* Top row — 3 images with parallax */}
        <div
          ref={topRowRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6"
        >
          {topRow.map((img) => (
            <div
              key={img.src}
              className="relative aspect-[4/3] overflow-hidden"
            >
              <div
                data-parallax-inner
                className="absolute inset-0 w-full h-[125%] -top-[12%] will-change-transform"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  unoptimized
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom row — 3 images with parallax */}
        <div
          ref={bottomRowRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
        >
          {bottomRow.map((img) => (
            <div
              key={img.src}
              className="relative aspect-[4/3] overflow-hidden"
            >
              <div
                data-parallax-inner
                className="absolute inset-0 w-full h-[125%] -top-[12%] will-change-transform"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  unoptimized
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
