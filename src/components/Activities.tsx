"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const activities = [
  {
    name: "Swimming",
    image: "https://framerusercontent.com/images/lKpDzeIuywTEJsw0tNeb31HcvHQ.jpeg",
  },
  {
    name: "Golf Getaways",
    image: "https://framerusercontent.com/images/y4uceA2nsmLqcTmGk7OOUF9vDYo.jpeg",
  },
  {
    name: "In-Suite Spa",
    image: "https://framerusercontent.com/images/xkqcmy2HLpAureaxizpjN81R1MU.jpeg",
  },
  {
    name: "Cultural Tours",
    image: "https://framerusercontent.com/images/zZ4K9ayzKsj7b1UKbge8VFh5R4.jpeg",
  },
  {
    name: "Cooking Masterclass",
    image: "https://framerusercontent.com/images/daykgghqMCkN9fs1BjQHznEtFvs.jpeg?scale-down-to=2048",
  },
  {
    name: "Chauffeured Trips",
    image: "https://framerusercontent.com/images/HzkWON3mAk2LAcXjOwj91UdeQE.jpeg",
  },
  {
    name: "Yoga & Meditation",
    image: "https://framerusercontent.com/images/NAGUw3JCkLxPRp2nlHVgvwlqnw.jpeg",
  },
];

function splitWords(text: string, italic?: boolean) {
  return text.split(" ").map((word, i) => (
    <span
      key={i}
      data-w
      className={`inline-block mr-[0.25em] will-change-[filter,opacity,transform] ${italic ? "title-italic" : ""}`}
    >
      {word}
    </span>
  ));
}

export default function Activities() {
  const [activeIndex, setActiveIndex] = useState(4);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Word-by-word blur title animation
      if (headerRef.current) {
        const words = headerRef.current.querySelectorAll("[data-w]");
        gsap.set(words, { opacity: 0, filter: "blur(10px)", y: 15 });

        ScrollTrigger.create({
          trigger: headerRef.current,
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

      // Parallax image
      if (imageContainerRef.current && parallaxRef.current) {
        gsap.to(parallaxRef.current, {
          y: "-12%",
          ease: "none",
          scrollTrigger: {
            trigger: imageContainerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      // Activity list items stagger in from right with blur
      if (listRef.current) {
        const items = listRef.current.children;
        gsap.set(items, { opacity: 0, filter: "blur(6px)", x: 30 });

        ScrollTrigger.create({
          trigger: listRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(items, {
              opacity: 1,
              filter: "blur(0px)",
              x: 0,
              duration: 0.7,
              stagger: 0.08,
              ease: "power3.out",
            });
          },
        });
      }

      // Bottom text and link fade up
      if (bottomRef.current) {
        gsap.set(bottomRef.current, { opacity: 0, y: 30 });

        ScrollTrigger.create({
          trigger: bottomRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(bottomRef.current, {
              opacity: 1,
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

  const handleHover = (index: number) => {
    setActiveIndex(index);
    if (parallaxRef.current) {
      gsap.fromTo(
        parallaxRef.current.querySelectorAll("img"),
        { opacity: 0.6, scale: 1.02 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
      );
    }
  };

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-brand-background">
      <div className="max-w-[1400px] mx-auto">
        <h2
          ref={headerRef}
          className="title-display text-4xl md:text-[80px] mb-16 md:mb-24 text-center"
        >
          {splitWords("Where Every Day is")}
          <br />
          {splitWords("Designed for You", true)}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {/* Left: Parallax image that changes based on hover */}
          <div
            ref={imageContainerRef}
            className="relative aspect-square md:aspect-[4/5] overflow-hidden"
          >
            <div
              ref={parallaxRef}
              className="absolute inset-0 w-full h-[125%] -top-[12%] will-change-transform"
            >
              {activities.map((activity, i) => (
                <Image
                  key={activity.name}
                  src={activity.image}
                  alt={activity.name}
                  fill
                  unoptimized
                  className={`object-cover transition-opacity duration-500 ${
                    i === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: Activity List */}
          <div ref={listRef} className="flex flex-col justify-center border-t border-brand-text/10">
            {activities.map((activity, i) => (
              <button
                key={activity.name}
                onMouseEnter={() => handleHover(i)}
                className={`text-left text-2xl md:text-3xl py-6 px-4 border-b border-brand-text/10 transition-all duration-300 font-serif
                  ${i === activeIndex ? "font-medium bg-black/5 text-brand-text" : ""}
                  ${i > activeIndex && i !== activeIndex ? "text-brand-text/40" : ""}
                  ${i < activeIndex && i !== activeIndex ? "text-brand-text hover:bg-black/5" : ""}
                `}
              >
                {activity.name}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom text and link */}
        <div ref={bottomRef} className="text-center mt-16">
          <p className="text-brand-text/60 text-sm max-w-md mx-auto mb-6 leading-relaxed">
            Bellevoire presents a curated collection of experiences, from serene
            riverside strolls to immersive art and cultural tours.
          </p>
          <a
            href="#"
            className="inline-block font-sans text-xs uppercase tracking-widest border-b border-brand-text pb-1 hover:border-transparent transition-colors"
          >
            View all activities
          </a>
        </div>
      </div>
    </section>
  );
}
