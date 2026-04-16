"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

export default function ReserveCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background image
      const parallaxInner = sectionRef.current?.querySelector(
        "[data-parallax-inner]"
      );
      if (parallaxInner) {
        gsap.to(parallaxInner, {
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

      // Card rises from bottom on scroll (scrub-driven)
      if (cardRef.current) {
        gsap.set(cardRef.current, {
          y: 120,
          opacity: 0,
          scale: 0.95,
        });
        gsap.to(cardRef.current, {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "top 20%",
            scrub: 0.8,
          },
        });
      }

      // Word-by-word blur title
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

      // Description and link fade up after title
      if (descRef.current) {
        gsap.set(descRef.current, { opacity: 0, y: 20 });
        ScrollTrigger.create({
          trigger: descRef.current,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.to(descRef.current, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: 0.5,
              ease: "power3.out",
            });
          },
        });
      }

      if (linkRef.current) {
        gsap.set(linkRef.current, { opacity: 0, y: 15 });
        ScrollTrigger.create({
          trigger: linkRef.current,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.to(linkRef.current, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: 0.7,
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
      className="relative py-48 md:py-64 flex items-center justify-center overflow-hidden"
    >
      {/* Background with parallax */}
      <div
        data-parallax-inner
        className="absolute inset-0 w-full h-[125%] -top-[12%] will-change-transform"
      >
        <Image
          src="https://framerusercontent.com/images/WxpSVkj47GADm53wgBTIxwmZ4.jpeg"
          alt="Reserve background"
          fill
          unoptimized
          className="object-cover"
        />
      </div>

      <div
        ref={cardRef}
        className="relative z-10 w-[90%] md:max-w-2xl bg-[#F6F4F0] p-12 md:p-20 rotate-[-3deg] shadow-2xl text-center"
      >
        <svg
          className="mx-auto mb-8"
          width="24"
          height="20"
          viewBox="0 0 24 20"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 0C12 5.523 16.477 10 22 10C16.477 10 12 14.477 12 20C12 14.477 7.523 10 2 10C7.523 10 12 5.523 12 0Z" />
        </svg>

        <h2 ref={titleRef} className="title-italic text-5xl md:text-6xl mb-6">
          {splitWords("Reserve Your Stay")}
        </h2>

        <p
          ref={descRef}
          className="font-sans text-sm md:text-base leading-relaxed text-brand-text/70 max-w-md mx-auto mb-10"
        >
          Discover the art of Parisian hospitality at Bellevoire. Whether for a
          romantic escape, a cultural adventure, or a moment of quiet luxury,
          your perfect stay awaits.
        </p>

        <a
          ref={linkRef}
          href="#"
          className="inline-block font-sans text-xs uppercase tracking-widest border-b border-brand-text pb-1 hover:border-transparent transition-colors"
        >
          Book Now
        </a>
      </div>
    </section>
  );
}
