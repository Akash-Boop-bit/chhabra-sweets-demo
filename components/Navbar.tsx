"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const navbar = navRef.current;
    if (!navbar) return;

    const scrollTrigger = gsap.to(navbar, {
      backgroundColor: "rgba(26, 10, 0, 0.92)",
      backdropFilter: "blur(12px)",
      duration: 0.4,
      scrollTrigger: {
        start: "top -80",
        toggleActions: "play none none reverse",
      },
    });

    return () => {
      scrollTrigger.kill();
    };
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full h-[72px] z-50 flex items-center justify-between px-6 md:px-12 transition-colors duration-300"
    >
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--gold-primary)"
          strokeWidth="1.5"
          className="w-6 h-6"
        >
          <path d="M12 3L4 9v12h16V9l-8-6z" />
          <path d="M12 3v18" />
          <path d="M4 9h16" />
        </svg>
        <span className="font-accent text-gold text-xl tracking-wider">CHHABRA</span>
      </div>

      {/* Center: Links */}
      <div className="hidden md:flex items-center gap-8">
        {["Home", "Menu", "Our Story", "Contact"].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(" ", "-")}`}
            className="font-ui text-[13px] text-gold tracking-[0.15em] uppercase hover:text-gold-light transition-colors"
          >
            {link}
          </a>
        ))}
      </div>

      {/* Right: CTA */}
      <div className="flex items-center gap-4">
        <button className="hidden md:block font-ui text-[13px] px-6 py-2 border border-gold text-cream hover:bg-gold hover:text-brown-deep transition-all duration-300 uppercase tracking-widest">
          Order Now
        </button>
        <button className="md:hidden text-gold">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
