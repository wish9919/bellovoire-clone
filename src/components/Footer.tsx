"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo section fade up
      if (logoRef.current) {
        gsap.set(logoRef.current, { opacity: 0, y: 40 });
        ScrollTrigger.create({
          trigger: logoRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(logoRef.current, {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
            });
          },
        });
      }

      // 4-column link grid stagger
      if (gridRef.current) {
        const columns = gridRef.current.children;
        gsap.set(columns, { opacity: 0, y: 30 });
        ScrollTrigger.create({
          trigger: gridRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(columns, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.12,
              ease: "power3.out",
            });
          },
        });
      }

      // Bottom bar fade in
      if (bottomRef.current) {
        gsap.set(bottomRef.current, { opacity: 0 });
        ScrollTrigger.create({
          trigger: bottomRef.current,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.to(bottomRef.current, {
              opacity: 1,
              duration: 0.8,
              delay: 0.3,
              ease: "power3.out",
            });
          },
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-brand-dark text-white w-full">
      {/* Top: Logo */}
      <div
        ref={logoRef}
        className="flex flex-col items-center py-16 md:py-24 border-b border-white/10"
      >
        {/* Star SVG */}
        <svg
          className="mb-4"
          width="24"
          height="20"
          viewBox="0 0 24 20"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 0C12 5.523 16.477 10 22 10C16.477 10 12 14.477 12 20C12 14.477 7.523 10 2 10C7.523 10 12 5.523 12 0Z" />
        </svg>

        {/* Logo Text */}
        <h3 className="title-display text-3xl md:text-4xl mb-2">Bellevoire</h3>
        <p className="font-sans text-xs uppercase tracking-widest text-white/50">
          Paris, France
        </p>
      </div>

      {/* 4-Column Link Grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 px-8 md:px-16 lg:px-24 py-16 md:py-20 max-w-7xl mx-auto"
      >
        {/* Contact */}
        <div>
          <h4 className="font-sans text-xs uppercase tracking-widest mb-6 text-white/50">
            Contact
          </h4>
          <ul className="space-y-3 font-sans text-sm text-white/80">
            <li>12 Rue de Rivoli</li>
            <li>75001 Paris, France</li>
            <li className="pt-2">
              <a
                href="mailto:hello@bellevoire.com"
                className="hover:text-white transition-colors"
              >
                hello@bellevoire.com
              </a>
            </li>
            <li>
              <a
                href="tel:+33142601234"
                className="hover:text-white transition-colors"
              >
                +33 1 42 60 12 34
              </a>
            </li>
          </ul>
        </div>

        {/* Hotels */}
        <div>
          <h4 className="font-sans text-xs uppercase tracking-widest mb-6 text-white/50">
            Hotels
          </h4>
          <ul className="space-y-3 font-sans text-sm text-white/80">
            <li>
              <a
                href="#"
                className="title-italic underline hover:text-white transition-colors"
              >
                Montmartre
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Champs-&Eacute;lys&eacute;es
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Saint-Germain
              </a>
            </li>
          </ul>
        </div>

        {/* Sitemap */}
        <div>
          <h4 className="font-sans text-xs uppercase tracking-widest mb-6 text-white/50">
            Sitemap
          </h4>
          <ul className="space-y-3 font-sans text-sm text-white/80">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                About us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Activities
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Gallery
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h4 className="font-sans text-xs uppercase tracking-widest mb-6 text-white/50">
            Socials
          </h4>
          <ul className="space-y-3 font-sans text-sm text-white/80">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Twitter
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Store
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        ref={bottomRef}
        className="border-t border-white/10 px-8 md:px-16 lg:px-24 py-6 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto gap-4"
      >
        <p className="font-sans text-xs text-white/40">
          &copy; 2023 All rights reserved
        </p>
        <div className="flex gap-6 font-sans text-xs text-white/40">
          <a href="#" className="hover:text-white/60 transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-white/60 transition-colors">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
}
