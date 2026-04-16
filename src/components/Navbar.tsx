"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const menuLinks = [
  { label: "Home", href: "#" },
  { label: "About us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Activities", href: "#activities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const hotels = [
  { label: "MONTMARTRE", href: "#" },
  { label: "CHAMPS-ELYSÉES", href: "#" },
  { label: "SAINT-GERMAIN", href: "#" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const hotelsRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLSpanElement>(null);
  const bottomBarRef = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Logo + hamburger entrance animation on load
  useEffect(() => {
    gsap.set(logoRef.current, { opacity: 0, y: -30 });
    gsap.set(hamburgerRef.current, { opacity: 0, y: -20 });

    gsap.to(logoRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      delay: 0.5,
      ease: "power3.out",
    });
    gsap.to(hamburgerRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: 0.7,
      ease: "power3.out",
    });
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ paused: true });

    // Overlay fade in
    tl.to(overlayRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: "power2.out",
    });

    // Menu slides in from right
    tl.to(
      menuRef.current,
      {
        x: 0,
        duration: 0.5,
        ease: "power3.out",
      },
      "-=0.2"
    );

    // Hamburger bars → cross + color change (white → dark)
    tl.to(
      topBarRef.current,
      {
        rotation: 45,
        y: 4,
        width: 24,
        backgroundColor: "#170F0B",
        duration: 0.35,
        ease: "power2.inOut",
      },
      0
    );
    tl.to(
      bottomBarRef.current,
      {
        rotation: -45,
        y: -4,
        width: 24,
        backgroundColor: "#170F0B",
        duration: 0.35,
        ease: "power2.inOut",
      },
      0
    );

    // Stagger menu links
    if (linksRef.current) {
      const items = linksRef.current.children;
      tl.from(
        items,
        {
          opacity: 0,
          x: 40,
          duration: 0.4,
          stagger: 0.06,
          ease: "power3.out",
        },
        "-=0.2"
      );
    }

    // Hotels links
    if (hotelsRef.current) {
      const items = hotelsRef.current.children;
      tl.from(
        items,
        {
          opacity: 0,
          x: 30,
          duration: 0.3,
          stagger: 0.05,
          ease: "power3.out",
        },
        "-=0.3"
      );
    }

    // Bottom section
    tl.from(
      bottomRef.current,
      {
        opacity: 0,
        y: 15,
        duration: 0.4,
        ease: "power3.out",
      },
      "-=0.2"
    );

    tlRef.current = tl;

    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (!tlRef.current) return;
    if (isOpen) {
      tlRef.current.play();
      document.body.style.overflow = "hidden";
    } else {
      tlRef.current.reverse();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Logo — mix-blend-difference so it's white over dark hero */}
      <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference pointer-events-none">
        <div className="flex items-center justify-between px-6 md:px-10 py-6">
          <Link ref={logoRef} href="/" className="flex items-center gap-3 group pointer-events-auto">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-700 group-hover:rotate-90"
            >
              <path
                d="M12 0C12 5.523 16.477 10 22 10C16.477 10 12 14.477 12 20C12 14.477 7.523 10 2 10C7.523 10 12 5.523 12 0Z"
                fill="white"
              />
            </svg>
            <span className="text-white font-serif text-2xl tracking-wide">
              Bellevoire
            </span>
          </Link>
        </div>
      </nav>

      {/* Hamburger button — separate from mix-blend-difference so color can change */}
      <button
        ref={hamburgerRef}
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-7 right-6 md:right-10 z-[60] flex flex-col items-end gap-[6px] cursor-pointer w-8 h-6 justify-center"
      >
        <span
          ref={topBarRef}
          className="block h-[1.5px] w-7 bg-white origin-center"
        />
        <span
          ref={bottomBarRef}
          className="block h-[1.5px] w-5 bg-white origin-center"
        />
      </button>

      {/* Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-black/40 z-40 opacity-0"
        style={{ pointerEvents: isOpen ? "auto" : "none" }}
        onClick={() => setIsOpen(false)}
      />

      {/* Slide-in Menu Panel */}
      <div
        ref={menuRef}
        className="fixed top-0 right-0 h-full w-full md:w-[55%] lg:w-[45%] bg-brand-background z-50 flex flex-col justify-between px-10 md:px-16 py-24 overflow-y-auto"
        style={{ transform: "translateX(100%)" }}
      >
        {/* Main content */}
        <div className="flex flex-col md:flex-row gap-16 md:gap-24 mt-8">
          {/* Hotels column */}
          <div ref={hotelsRef} className="flex flex-col gap-2">
            <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-brand-text/40 mb-4">
              Hotels
            </span>
            {hotels.map((hotel) => (
              <a
                key={hotel.label}
                href={hotel.href}
                onClick={() => setIsOpen(false)}
                className="font-sans text-xs uppercase tracking-widest text-brand-text/80 hover:text-brand-text transition-colors py-1"
              >
                {hotel.label}
              </a>
            ))}
          </div>

          {/* Menu links column */}
          <div ref={linksRef} className="flex flex-col gap-1">
            <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-brand-text/40 mb-4">
              Menu
            </span>
            {menuLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="title-display text-3xl md:text-4xl text-brand-text hover:text-brand-text/60 transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <div
          ref={bottomRef}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-12 border-t border-brand-text/10 mt-auto"
        >
          <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-brand-text/40">
            Stay Connected
          </span>
          <div className="flex items-center gap-8">
            <a
              href="mailto:INFO@BELLEVOIRE.COM"
              className="font-sans text-xs uppercase tracking-wider text-brand-text/80 hover:text-brand-text transition-colors"
            >
              INFO@BELLEVOIRE.COM
            </a>
            <a
              href="#"
              className="font-sans text-xs uppercase tracking-widest border border-brand-text text-brand-text px-6 py-3 hover:bg-brand-text hover:text-brand-background transition-colors"
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
