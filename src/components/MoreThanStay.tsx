"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MoreThanStay() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const bgWrapRef = useRef<HTMLDivElement>(null);
  const bgImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const wordEls = titleRef.current.querySelectorAll("[data-w]");

    // Word-by-word blur animation
    gsap.set(wordEls, { opacity: 0, filter: "blur(10px)", y: 15 });
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.to(wordEls, {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
        });
        // Description fade up
        gsap.to(descRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.5,
          ease: "power3.out",
        });
      },
    });

    // Parallax vertical offset for each word (different speeds)
    wordEls.forEach((word, i) => {
      const startY = [0, 30, 60][i];
      gsap.set(word, { y: startY });

      gsap.to(word, {
        y: -40 * (i + 1),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    // Description initial state
    gsap.set(descRef.current, { opacity: 0, y: 20 });

    // Background image parallax
    if (bgWrapRef.current && bgImgRef.current) {
      const bgAnim = gsap.to(bgImgRef.current, {
        y: "-12%",
        ease: "none",
        scrollTrigger: {
          trigger: bgWrapRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      return () => {
        bgAnim.scrollTrigger?.kill();
        ScrollTrigger.getAll().forEach((t) => {
          if (t.trigger === sectionRef.current) t.kill();
        });
      };
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === sectionRef.current) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[60vh] md:h-[80vh] overflow-hidden"
    >
      {/* Background image with parallax */}
      <div ref={bgWrapRef} className="absolute inset-0 overflow-hidden">
        <div
          ref={bgImgRef}
          className="absolute inset-0 w-full h-[125%] -top-[12%] will-change-transform"
        >
          <Image
            src="https://framerusercontent.com/images/HzkWON3mAk2LAcXjOwj91UdeQE.jpeg"
            alt="More than stay"
            fill
            unoptimized
            className="object-cover brightness-90"
          />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 md:px-16">
        <span ref={titleRef} className="flex w-full justify-between items-end">
          <span
            data-w
            className="inline-block will-change-[filter,opacity,transform] title-italic text-5xl md:text-[8vw] text-white leading-none"
          >
            More
          </span>
          <span
            data-w
            className="inline-block will-change-[filter,opacity,transform] title-italic text-5xl md:text-[8vw] text-white leading-none"
          >
            than
          </span>
          <span
            data-w
            className="inline-block will-change-[filter,opacity,transform] title-italic text-5xl md:text-[8vw] text-white leading-none"
          >
            stay
          </span>
        </span>

        <p
          ref={descRef}
          className="absolute bottom-8 md:bottom-12 text-white/80 text-xs md:text-sm font-sans text-center max-w-md px-4"
        >
          At Bellevoire, every detail is designed to make you feel at home —
          with the elegance of Paris just beyond your door
        </p>
      </div>
    </section>
  );
}
