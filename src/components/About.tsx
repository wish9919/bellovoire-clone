"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const parallaxWrapRef = useRef<HTMLDivElement>(null);
  const parallaxImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Word-by-word blur animation on heading
    if (headingRef.current) {
      const words = headingRef.current.querySelectorAll("[data-word]");

      gsap.set(words, {
        opacity: 0,
        filter: "blur(10px)",
        y: 15,
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 70%",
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

          gsap.to(bodyRef.current, {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.9,
            delay: 0.8,
            ease: "power3.out",
          });

          gsap.to(linkRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 1,
            ease: "power3.out",
          });
        },
      });
    }

    gsap.set(bodyRef.current, { opacity: 0, y: 25, filter: "blur(6px)" });
    gsap.set(linkRef.current, { opacity: 0, y: 15 });

    // Parallax on the large image
    if (parallaxImgRef.current && parallaxWrapRef.current) {
      gsap.to(parallaxImgRef.current, {
        y: "-15%",
        ease: "none",
        scrollTrigger: {
          trigger: parallaxWrapRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (
          t.trigger === sectionRef.current ||
          t.trigger === parallaxWrapRef.current
        )
          t.kill();
      });
    };
  }, []);

  const line1Words = ["Welcome", "to", "Bellevoire"];
  const line2Words = ["Your", "Elegant", "Retreat"];
  const line3Words = ["in", "the", "Heart", "of", "Paris"];

  return (
    <section className="bg-brand-background">
      {/* Text content */}
      <div
        ref={sectionRef}
        className="relative py-32 md:py-48 px-6 overflow-hidden"
      >
        {/* Decorative SVG background */}
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] opacity-5 pointer-events-none"
          viewBox="0 0 1200 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="600" cy="400" r="300" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="600" cy="400" r="200" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="600" cy="400" r="100" stroke="currentColor" strokeWidth="0.5" />
          <path d="M100 400C200 200 400 100 600 400C800 700 1000 600 1100 400" stroke="currentColor" strokeWidth="0.5" />
          <path d="M100 500C300 300 500 200 600 500C700 800 900 700 1100 500" stroke="currentColor" strokeWidth="0.5" />
          <path d="M200 300C350 150 500 250 600 300C700 350 850 250 1000 300" stroke="currentColor" strokeWidth="0.5" />
        </svg>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2
            ref={headingRef}
            className="title-display text-4xl md:text-[80px] mb-10 md:mb-16 flex flex-col"
          >
            <span className="block">
              {line1Words.map((word, i) => (
                <span
                  key={`l1-${i}`}
                  data-word
                  className="inline-block mr-[0.25em] will-change-[filter,opacity,transform]"
                >
                  {word}
                </span>
              ))}
            </span>
            <span className="block">
              {line2Words.map((word, i) => (
                <span
                  key={`l2-${i}`}
                  data-word
                  className="inline-block mr-[0.25em] will-change-[filter,opacity,transform]"
                >
                  {word}
                </span>
              ))}
            </span>
            <span className="block title-italic">
              {line3Words.map((word, i) => (
                <span
                  key={`l3-${i}`}
                  data-word
                  className="inline-block mr-[0.25em] will-change-[filter,opacity,transform]"
                >
                  {word}
                </span>
              ))}
            </span>
          </h2>

          <p
            ref={bodyRef}
            className="font-sans text-base md:text-lg leading-relaxed max-w-2xl mx-auto text-brand-text/80 mb-10 will-change-[filter,opacity,transform]"
          >
            We provide an experience of refined comfort, timeless elegance, and
            heartfelt hospitality. Nestled in the romantic city of Paris, France,
            our collection of three distinguished hotels invites travelers from
            around the world to immerse themselves in the charm and culture of the
            City of Light.
          </p>

          <a
            ref={linkRef}
            href="#"
            className="inline-block font-sans text-sm uppercase tracking-widest underline hover:no-underline transition-all"
          >
            More About us
          </a>
        </div>
      </div>

      {/* Parallax image — left side with spacing on right */}
      <div className="relative w-full h-[70vh] md:h-[85vh]">
        <div
          ref={parallaxWrapRef}
          className="relative w-[75%] h-full overflow-hidden"
        >
          <div
            ref={parallaxImgRef}
            className="absolute inset-0 w-full h-[130%] -top-[15%] will-change-transform"
          >
            <Image
              src="https://framerusercontent.com/images/NAGUw3JCkLxPRp2nlHVgvwlqnw.jpeg"
              alt="Bellevoire scenic view"
              fill
              unoptimized
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Decorative swirl on the right side */}
        <svg
          className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[200px] md:w-[280px] opacity-[0.07] pointer-events-none"
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="0.5" />
          <path d="M50 200C100 100 200 50 200 200C200 350 300 300 350 200" stroke="currentColor" strokeWidth="0.5" />
          <path d="M80 250C130 150 200 120 220 250C240 350 310 320 350 250" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
    </section>
  );
}
