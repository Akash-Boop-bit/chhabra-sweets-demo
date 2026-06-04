"use client";

import React, { useEffect } from "react";
import { gsap } from "@/lib/gsap";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Bestsellers from "@/components/Bestsellers";
import Heritage from "@/components/Heritage";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    // Global Section Reveals
    const sections = ["section-label", "section-title"];
    sections.forEach((className) => {
      gsap.utils.toArray(`.${className}`).forEach((el: any) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
          },
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: "power2.out",
        });
      });
    });

    // Custom Cursor Logic
    const cursor = document.querySelector(".cursor-dot") as HTMLElement;
    if (cursor) {
      const xTo = gsap.quickTo(cursor, "left", { duration: 0.4, ease: "power3" });
      const yTo = gsap.quickTo(cursor, "top", { duration: 0.4, ease: "power3" });

      window.addEventListener("mousemove", (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
      });
    }
  }, []);

  return (
    <main className="min-h-screen bg-brown-deep selection:bg-gold selection:text-brown-deep">
      <Navbar />
      <Hero />
      <Marquee />
      <div id="menu">
        <Bestsellers />
      </div>
      <div id="our-story">
        <Heritage />
      </div>
      <Testimonials />
      <div id="contact">
        <Location />
      </div>
      <Footer />

      {/* Custom Cursor */}
      <div className="hidden lg:block fixed w-4 h-4 bg-gold rounded-full pointer-events-none z-[9999] mix-blend-difference cursor-dot -translate-x-1/2 -translate-y-1/2" />
    </main>
  );
}
