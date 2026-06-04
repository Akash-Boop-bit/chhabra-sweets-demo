"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const testimonials = [
  {
    text: "Chhabra Sweets is our family's tradition. Every Diwali, every wedding, every celebration — it's always Chhabra. The Kaju Katli is simply unmatched anywhere in Haryana.",
    name: "Ramesh Sharma",
    location: "Model Town, Panipat",
    rating: 5,
  },
  {
    text: "I've been buying sweets from here since I was a child. Now I bring my own children. 70 years and the taste is exactly the same — that says everything.",
    name: "Sunita Gupta",
    location: "Sector 13, Panipat",
    rating: 5,
  },
  {
    text: "For our daughter's wedding, we ordered 50kg of mixed sweets. The quality, the packaging, the delivery — everything was perfect. Chhabra Sweets never disappoints.",
    name: "Vikram Malhotra",
    location: "Panipat",
    rating: 5,
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="py-24 px-6 md:px-12 bg-brown-mid relative overflow-hidden"
    >
      {/* Subtle Diamond Pattern Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(circle_at_center,_var(--gold-primary)_1px,_transparent_1px)] bg-[length:40px_40px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="font-accent text-[10px] text-gold tracking-[0.3em] uppercase mb-4">
            TESTIMONIALS
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream mb-6">
            What Panipat Says
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="testimonial-card bg-white/5 border border-gold/20 p-8 relative flex flex-col rounded-[2px]"
            >
              {/* Quote Mark */}
              <span className="font-serif text-8xl text-gold/15 absolute top-4 left-4 leading-none select-none">
                "
              </span>

              <div className="relative z-10 flex flex-col h-full">
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(item.rating)].map((_, i) => (
                    <span key={i} className="text-gold text-sm">★</span>
                  ))}
                </div>

                <p className="font-body text-cream text-lg italic mb-8 flex-grow leading-relaxed">
                  "{item.text}"
                </p>

                <div>
                  <h4 className="font-ui text-gold text-sm tracking-widest uppercase mb-1">
                    {item.name}
                  </h4>
                  <p className="font-accent text-[10px] text-cream-muted uppercase tracking-wider">
                    {item.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
