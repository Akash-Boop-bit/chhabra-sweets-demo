"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import Image from "next/image";

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.from(".hero-label", { opacity: 0, y: 20, duration: 0.6 })
      .from(".hero-rule", { scaleX: 0, duration: 0.8, transformOrigin: "center" }, "-=0.2")
      .from(".hero-headline", { opacity: 0, y: 40, duration: 1, ease: "power3.out" }, "-=0.4")
      .from(".hero-sub", { opacity: 0, y: 20, duration: 0.8 }, "-=0.5")
      .from(".hero-badge", { opacity: 0, duration: 0.6 }, "-=0.3")
      .from(".hero-ctas", { opacity: 0, y: 16, duration: 0.6 }, "-=0.2");

    // Parallax Effect
    if (bgRef.current) {
      gsap.to(bgRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Scroll Indicator Fade
    gsap.to(".scroll-indicator", {
      opacity: 0,
      scrollTrigger: {
        start: "top -100",
        toggleActions: "play none none reverse",
      },
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with cinematic overlay */}
      <div ref={bgRef} className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Indian Sweets Hero"
          fill
          priority
          className="object-cover scale-110 grayscale-[0.2] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brown-deep/55 via-brown-deep/82 to-brown-deep" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] opacity-[0.04]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-6 text-center">
        <p className="hero-label font-accent text-[10px] text-gold tracking-[0.3em] uppercase mb-4">
          PANIPAT · HARYANA
        </p>
        <div className="hero-rule h-px w-[60px] bg-gold mx-auto mb-8" />
        
        <h1 className="hero-headline font-serif text-4xl md:text-7xl italic text-cream mb-6 leading-tight">
          Where Every Sweet <br /> Tells a Story
        </h1>
        
        <p className="hero-sub font-body text-lg md:text-xl text-cream-muted max-w-2xl mx-auto mb-8 leading-relaxed">
          Handcrafted mithai served with love since 1951. <br className="hidden md:block" />
          Three generations, one promise — purity in every bite.
        </p>

        <div className="hero-rule h-px w-[60px] bg-gold mx-auto mb-6" />
        
        <p className="hero-badge font-accent text-xs text-gold tracking-widest mb-10">
          ✦ EST. 1951 ✦
        </p>

        <div className="hero-ctas flex flex-col md:flex-row items-center justify-center gap-6">
          <button className="gold-shimmer px-10 py-4 bg-gold text-brown-deep font-ui text-sm uppercase tracking-widest transition-transform hover:scale-[1.04]">
            Explore Our Menu
          </button>
          <button className="px-10 py-4 border border-gold text-gold font-ui text-sm uppercase tracking-widest hover:text-cream transition-colors">
            Our Story
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-ui text-[10px] text-gold-muted tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
