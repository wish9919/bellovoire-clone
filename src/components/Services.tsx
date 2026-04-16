"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    title: "Private Chef",
    description:
      "Indulge in exquisite culinary experiences crafted by a dedicated private chef, tailored to your tastes and dietary preferences.",
  },
  {
    number: "02",
    title: "Boarding Assistance",
    description:
      "Seamless arrival and departure support, ensuring every transition is handled with care and precision.",
  },
  {
    number: "03",
    title: "Personal Concierge",
    description:
      "A devoted concierge anticipates your every need, from restaurant reservations to curated local experiences.",
  },
  {
    number: "04",
    title: "Chauffeur-Driven",
    description:
      "Travel in elegance with a professional chauffeur service, available around the clock for your convenience.",
  },
];

const images = [
  {
    src: "https://framerusercontent.com/images/lKpDzeIuywTEJsw0tNeb31HcvHQ.jpeg",
    aspect: "aspect-[4/3]",
    alt: "Luxury dining experience",
  },
  {
    src: "https://framerusercontent.com/images/y4uceA2nsmLqcTmGk7OOUF9vDYo.jpeg",
    aspect: "aspect-[21/9]",
    alt: "Scenic countryside view",
  },
  {
    src: "https://framerusercontent.com/images/xkqcmy2HLpAureaxizpjN81R1MU.jpeg",
    aspect: "aspect-[4/3]",
    alt: "Premium concierge service",
  },
  {
    src: "https://framerusercontent.com/images/zZ4K9ayzKsj7b1UKbge8VFh5R4.jpeg",
    aspect: "aspect-[4/3]",
    alt: "Chauffeur-driven travel",
  },
];

function useParallax() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapRef.current || !imgRef.current) return;
    const anim = gsap.to(imgRef.current, {
      y: "-12%",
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
  }, []);

  return { wrapRef, imgRef };
}

export default function Services() {
  const titleRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLParagraphElement>(null);

  // Parallax refs for each image
  const parallax0 = useParallax();
  const parallax1 = useParallax();
  const parallax2 = useParallax();
  const parallax3 = useParallax();
  const parallaxRefs = [parallax0, parallax1, parallax2, parallax3];

  useEffect(() => {
    // Word-by-word blur title animation
    if (titleRef.current) {
      const els = titleRef.current.querySelectorAll("[data-w]");
      gsap.set(els, { opacity: 0, filter: "blur(10px)", y: 15 });
      ScrollTrigger.create({
        trigger: titleRef.current,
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
    }

    // Service items stagger in from left
    if (listRef.current) {
      const items = listRef.current.querySelectorAll("[data-service]");
      gsap.set(items, { opacity: 0, x: -40 });
      ScrollTrigger.create({
        trigger: listRef.current,
        start: "top 80%",
        once: true,
        onEnter: () => {
          gsap.to(items, {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
          });
        },
      });
    }

    // Bottom text fade up
    if (bottomRef.current) {
      gsap.set(bottomRef.current, { opacity: 0, y: 20 });
      ScrollTrigger.create({
        trigger: bottomRef.current,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(bottomRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.2,
            ease: "power3.out",
          });
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (
          t.trigger === titleRef.current ||
          t.trigger === listRef.current ||
          t.trigger === bottomRef.current
        )
          t.kill();
      });
    };
  }, []);

  const titleWords = ["Personalized", "/", "Services"];

  return (
    <section className="py-32 px-6 md:px-12 bg-brand-background">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <span ref={titleRef} className="block">
            {titleWords.map((word, i) => (
              <span
                key={i}
                data-w
                className={`inline-block mr-[0.25em] will-change-[filter,opacity,transform] ${
                  word === "Services"
                    ? "title-italic text-5xl md:text-[70px] leading-none"
                    : "title-display text-5xl md:text-[70px] leading-none"
                }`}
              >
                {word}
              </span>
            ))}
          </span>
        </div>

        {/* Two-column grid */}
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left column — service items */}
          <div ref={listRef}>
            {services.map((service) => (
              <div
                key={service.number}
                data-service
                className="border-t border-brand-text/10 py-10 flex gap-8 will-change-[opacity,transform]"
              >
                <span className="text-sm text-brand-text/40 pt-1 shrink-0">
                  {service.number}
                </span>
                <div>
                  <h3 className="title-display text-2xl md:text-3xl mb-3">
                    {service.title}
                  </h3>
                  <p className="text-brand-text/60 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right column — stacked images with parallax */}
          <div className="flex flex-col gap-6">
            {images.map((image, i) => (
              <div
                key={image.src}
                ref={parallaxRefs[i].wrapRef}
                className={`relative w-full ${image.aspect} overflow-hidden rounded-sm`}
              >
                <div
                  ref={parallaxRefs[i].imgRef}
                  className="absolute inset-0 w-full h-[125%] -top-[12%] will-change-transform"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom text */}
        <p
          ref={bottomRef}
          className="text-center text-brand-text/50 text-sm md:text-base max-w-2xl mx-auto mt-24 leading-relaxed"
        >
          Your comfort and desires shape every detail of your stay. Whether
          you&apos;re eager to immerse yourself in handpicked Parisian
          experiences.
        </p>
      </div>
    </section>
  );
}
