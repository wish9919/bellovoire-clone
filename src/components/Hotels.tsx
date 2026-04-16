"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function useParallax(amount = "-12%") {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapRef.current || !imgRef.current) return;
    const anim = gsap.to(imgRef.current, {
      y: amount,
      ease: "none",
      scrollTrigger: {
        trigger: wrapRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.6,
      },
    });
    return () => {
      anim.scrollTrigger?.kill();
    };
  }, [amount]);

  return { wrapRef, imgRef };
}

function BlurTitle({
  words,
  className,
  italic,
}: {
  words: string[];
  className?: string;
  italic?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll("[data-w]");
    gsap.set(els, { opacity: 0, filter: "blur(10px)", y: 15 });
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.to(els, {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
        });
      },
    });
  }, []);

  return (
    <span
      ref={ref}
      className={`block ${italic ? "title-italic" : ""} ${className || ""}`}
    >
      {words.map((w, i) => (
        <span
          key={i}
          data-w
          className="inline-block mr-[0.25em] will-change-[filter,opacity,transform]"
        >
          {w}
        </span>
      ))}
    </span>
  );
}

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.set(ref.current, { opacity: 0, y: 40 });
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(ref.current, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        });
      },
    });
  }, []);
  return ref;
}

function ParallaxImage({
  src,
  alt,
  className,
  objectPosition,
}: {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
}) {
  const { wrapRef, imgRef } = useParallax();
  return (
    <div ref={wrapRef} className={`overflow-hidden ${className || ""}`}>
      <div
        ref={imgRef}
        className="absolute inset-0 w-full h-[125%] -top-[12%] will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          className="object-cover"
          style={objectPosition ? { objectPosition } : undefined}
        />
      </div>
    </div>
  );
}

const SwirlSVG = ({ className }: { className?: string }) => (
  <svg
    className={`opacity-[0.06] pointer-events-none ${className || ""}`}
    viewBox="0 0 400 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="0.5" />
    <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="0.5" />
    <circle cx="200" cy="200" r="50" stroke="currentColor" strokeWidth="0.5" />
    <path
      d="M50 200C100 80 200 50 200 200C200 350 300 320 350 200"
      stroke="currentColor"
      strokeWidth="0.5"
    />
    <path
      d="M80 250C130 130 200 100 220 250C240 380 310 340 350 250"
      stroke="currentColor"
      strokeWidth="0.5"
    />
  </svg>
);

export default function Hotels() {
  const h1Text = useFadeIn();
  const h2Text = useFadeIn();
  const h3Text = useFadeIn();

  return (
    <section className="w-full py-20 px-6 md:px-12 flex flex-col gap-40 md:gap-56 bg-brand-background">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="title-display text-4xl md:text-7xl flex flex-col">
          <BlurTitle words={["Paris", "Awaits", "at"]} />
          <BlurTitle words={["Your", "Bellevoire", "Retreat"]} italic />
        </h2>
      </div>

      {/* ─── Hotel 1: Montmartre ─── */}
      <div className="max-w-[1400px] mx-auto w-full relative">
        {/* Decorative swirl */}
        <SwirlSVG className="absolute left-[20%] top-[40%] w-[250px] md:w-[320px] -translate-x-1/2 -translate-y-1/2" />

        <div className="relative flex flex-col md:flex-row">
          {/* Left: text content (no bg card) */}
          <div ref={h1Text} className="md:w-[35%] pt-4 md:pt-8 pr-6 md:pr-12 z-10">
            <h3 className="title-display text-3xl md:text-[42px] mb-6 leading-[0.95]">
              Bellevoire
              <br />
              Montmartre
            </h3>
            <p className="font-sans font-light text-sm leading-relaxed text-brand-text/70 max-w-[280px] mb-8">
              Nestled in the artistic heart of Paris, this boutique hotel blends
              bohemian charm with serene garden courtyards and panoramic city
              views.
            </p>
            <a
              href="#"
              className="inline-block font-sans text-xs uppercase tracking-widest font-semibold hover:opacity-50 transition-opacity"
            >
              Learn more
            </a>
          </div>

          {/* Right: large image */}
          <ParallaxImage
            src="https://framerusercontent.com/images/6zgNQPBu6nSlTolYyxikrcuExgc.jpeg"
            alt="Bellevoire Montmartre"
            className="relative md:w-[65%] h-[55vh] md:h-[80vh]"
          />
        </div>

        {/* Small overlapping image at bottom-left */}
        <div className="relative md:absolute md:bottom-[-8%] md:left-[5%] z-20 mt-[-15%] md:mt-0">
          <ParallaxImage
            src="https://framerusercontent.com/images/5sUtbjecLyUyqFRP05MQJ0HL8.png"
            alt="Montmartre detail"
            className="relative w-[60%] md:w-[300px] h-[180px] md:h-[220px] shadow-xl"
          />
        </div>
      </div>

      {/* ─── Hotel 2: Champs-Élysées ─── */}
      <div className="max-w-[1400px] mx-auto w-full relative">
        <SwirlSVG className="absolute left-[18%] top-[35%] w-[250px] md:w-[300px] -translate-x-1/2 -translate-y-1/2" />

        <div className="relative flex flex-col md:flex-row">
          {/* Left: text */}
          <div ref={h2Text} className="md:w-[35%] pt-4 md:pt-8 pr-6 md:pr-12 z-10">
            <h3 className="title-display text-3xl md:text-[42px] mb-6 leading-[0.95]">
              Bellevoire
              <br />
              Champs-Élysées
            </h3>
            <p className="font-sans font-light text-sm leading-relaxed text-brand-text/70 max-w-[280px] mb-8">
              Just steps from luxury shopping and iconic landmarks, experience
              modern elegance and refined Parisian glamour.
            </p>
            <a
              href="#"
              className="inline-block font-sans text-xs uppercase tracking-widest font-semibold hover:opacity-50 transition-opacity"
            >
              Learn more
            </a>
          </div>

          {/* Right: two stacked images */}
          <div className="md:w-[65%] flex flex-col gap-4">
            <ParallaxImage
              src="https://framerusercontent.com/images/aSCFdfmwOADV13PuGzCeceF4gkg.jpeg"
              alt="Bellevoire Champs-Élysées"
              className="relative w-full h-[30vh] md:h-[40vh]"
            />
            <ParallaxImage
              src="https://framerusercontent.com/images/7lZEJulYshVkyJPt6wF31ZdlhAc.png"
              alt="Bellevoire Champs-Élysées interior"
              className="relative w-full h-[40vh] md:h-[55vh]"
            />
          </div>
        </div>

        {/* Small overlapping image at bottom-left */}
        <div className="relative md:absolute md:bottom-[-6%] md:left-[5%] z-20 mt-[-15%] md:mt-0">
          <ParallaxImage
            src="https://framerusercontent.com/images/mgh47vznla2Yi37PKMRsseJduPY.png"
            alt="Champs-Élysées detail"
            className="relative w-[60%] md:w-[280px] h-[180px] md:h-[200px] shadow-xl"
          />
        </div>
      </div>

      {/* ─── Hotel 3: Saint-Germain ─── */}
      <div className="max-w-[1400px] mx-auto w-full relative">
        <SwirlSVG className="absolute left-[20%] top-[30%] w-[250px] md:w-[320px] -translate-x-1/2 -translate-y-1/2" />

        <div className="relative flex flex-col md:flex-row">
          {/* Left: text */}
          <div ref={h3Text} className="md:w-[35%] pt-4 md:pt-8 pr-6 md:pr-12 z-10">
            <h3 className="title-display text-3xl md:text-[42px] mb-6 leading-[0.95]">
              Bellevoire Saint-
              <br />
              Germain
            </h3>
            <p className="font-sans font-light text-sm leading-relaxed text-brand-text/70 max-w-[280px] mb-8">
              Escape to the storied Left Bank. Bellevoire Saint-Germain is a
              refined retreat for the poetic soul. Surrounded by art galleries,
              antique bookstores, and historic cafés.
            </p>
            <a
              href="#"
              className="inline-block font-sans text-xs uppercase tracking-widest font-semibold hover:opacity-50 transition-opacity"
            >
              Learn more
            </a>
          </div>

          {/* Right: two stacked images */}
          <div className="md:w-[65%] flex flex-col gap-4">
            <ParallaxImage
              src="https://framerusercontent.com/images/zfh2GCofPbzUPk7J28hhrCN5VY.png"
              alt="Bellevoire Saint-Germain archway"
              className="relative w-full h-[30vh] md:h-[40vh]"
            />
            <ParallaxImage
              src="https://framerusercontent.com/images/xkqcmy2HLpAureaxizpjN81R1MU.jpeg"
              alt="Bellevoire Saint-Germain exterior"
              className="relative w-full h-[40vh] md:h-[55vh]"
            />
          </div>
        </div>

        {/* Small overlapping image at bottom-left */}
        <div className="relative md:absolute md:bottom-[-6%] md:left-[5%] z-20 mt-[-15%] md:mt-0">
          <ParallaxImage
            src="https://framerusercontent.com/images/mgh47vznla2Yi37PKMRsseJduPY.png"
            alt="Saint-Germain detail"
            className="relative w-[60%] md:w-[280px] h-[180px] md:h-[220px] shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
