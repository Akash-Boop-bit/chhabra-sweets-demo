"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import Image from "next/image";

const Heritage = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image and Text Reveals
      gsap.from(".heritage-image", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        opacity: 0,
        x: -100,
        duration: 1.2,
        ease: "power3.out",
      });

      gsap.from(".heritage-text", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        opacity: 0,
        x: 100,
        duration: 1.2,
        ease: "power3.out",
      });

      // Stats Counting Animation
      const stats = statsRef.current?.querySelectorAll(".stat-number");
      stats?.forEach((stat) => {
        const target = parseInt(stat.getAttribute("data-target") || "0");
        gsap.to(stat, {
          innerText: target,
          duration: 2,
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: stat,
            start: "top 85%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 md:px-12 bg-brown-mid overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Image with decorative frame */}
        <div className="heritage-image relative decorative-corner">
          <div className="aspect-[4/5] relative z-10 overflow-hidden bg-brown-surface">
            <Image
              src="/images/shop-interior.jpg"
              alt="Chhabra Sweets Heritage"
              fill
              className="object-cover grayscale-[0.2] sepia-[0.1]"
              onError={(e: any) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1626202378309-17387399589d?q=60&w=800&auto=format&fit=crop";
              }}
            />
          </div>
          {/* Decorative gold ornaments */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold opacity-50 z-0" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold opacity-50 z-0" />
        </div>

        {/* Right: Text Content */}
        <div className="heritage-text">
          <p className="font-accent text-[10px] text-gold tracking-[0.3em] uppercase mb-4">
            OUR LEGACY
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gold mb-8 leading-tight">
            Serving Panipat <br /> Since 1951
          </h2>
          
          <div className="space-y-6 font-body text-lg md:text-xl text-cream-muted leading-relaxed">
            <p>
              "What began as a humble sweet shop in the heart of Panipat over 70 years ago 
              has grown into a name that families trust across generations. Chhabra Sweets 
              was founded in 1951 with a single mission — to craft sweets that taste like home."
            </p>
            <p>
              "Our recipes haven't changed. The same pure desi ghee. The same hand-picked 
              dry fruits. The same dedication to quality that Panipat has loved for over 
              seven decades."
            </p>
          </div>

          {/* Stats Row */}
          <div ref={statsRef} className="mt-12 grid grid-cols-3 gap-8 border-t border-gold/20 pt-12">
            <div className="text-center md:text-left">
              <span className="stat-number font-serif text-4xl md:text-5xl text-gold block mb-2" data-target="1951">
                0
              </span>
              <span className="font-accent text-[10px] text-cream-muted uppercase tracking-wider">
                Year Established
              </span>
            </div>
            <div className="text-center md:text-left">
              <span className="stat-number font-serif text-4xl md:text-5xl text-gold block mb-2" data-target="70">
                0
              </span>
              <span className="font-accent text-[10px] text-cream-muted uppercase tracking-wider">
                Years of Service
              </span>
            </div>
            <div className="text-center md:text-left">
              <span className="stat-number font-serif text-4xl md:text-5xl text-gold block mb-2" data-target="3">
                0
              </span>
              <span className="font-accent text-[10px] text-cream-muted uppercase tracking-wider">
                Generations
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Heritage;
