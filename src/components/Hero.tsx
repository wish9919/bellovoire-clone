"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.set(imageRef.current, { scale: 1.3 });
    gsap.set(taglineRef.current, { opacity: 0, y: 50 });
    gsap.set(titleRef.current, { opacity: 0, y: 100 });

    const tl = gsap.timeline({
      delay: 0.2,
      onComplete: () => {
        // Only attach scroll-driven blur AFTER intro zoom finishes
        gsap.to(contentRef.current, {
          filter: "blur(12px)",
          opacity: 0.4,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });

        gsap.to(imageRef.current, {
          filter: "blur(8px)",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      },
    });

    tl.to(imageRef.current, {
      scale: 1,
      duration: 2,
      ease: "power2.out",
    });

    tl.to(
      taglineRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
      },
      "-=1.2"
    );

    tl.to(
      titleRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 1.4,
        ease: "power3.out",
      },
      "-=0.9"
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === sectionRef.current) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#170F0B]"
      style={{ zIndex: 0 }}
    >
      <div ref={imageRef} className="absolute inset-0 w-full h-full will-change-[filter,transform]">
        <Image
          src="https://framerusercontent.com/images/NAGUw3JCkLxPRp2nlHVgvwlqnw.jpeg"
          alt="Bellevoire hero"
          fill
          priority
          unoptimized
          className="object-cover object-bottom opacity-80"
        />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-end h-full pb-12 will-change-[filter,opacity]"
      >
        <p
          ref={taglineRef}
          className="text-white/80 text-xs md:text-sm tracking-widest uppercase font-sans mb-4"
        >
          Where Dreams Meet the Beauty of France
        </p>
        <h1
          ref={titleRef}
          className="hero-massive-text text-white uppercase font-serif"
        >
          BELLEVOIRE
        </h1>
      </div>
    </section>
  );
}
