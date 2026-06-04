"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import Image from "next/image";

const sweets = [
  {
    name: "Kaju Katli",
    description: "Silky smooth cashew fudge with a silver leaf finish",
    price: "480",
    tag: "BESTSELLER",
    image: "/images/sweet-1.jpg",
  },
  {
    name: "Motichoor Ladoo",
    description: "Delicate saffron-kissed chickpea pearls, melt-in-mouth",
    price: "420",
    tag: "BESTSELLER",
    image: "/images/sweet-2.jpg",
  },
  {
    name: "Gulab Jamun",
    description: "Soft milk-solid dumplings soaked in rose cardamom syrup",
    price: "380",
    tag: "CLASSIC",
    image: "/images/sweet-3.jpg",
  },
  {
    name: "Besan Barfi",
    description: "Pure desi ghee roasted gram flour with pistachios",
    price: "440",
    tag: "SEASONAL",
    image: "/images/sweet-4.jpg",
  },
  {
    name: "Jalebi",
    description: "Crispy spirals soaked in saffron sugar syrup, served hot",
    price: "320",
    tag: "FRESH DAILY",
    image: "/images/sweet-5.jpg",
  },
  {
    name: "Rasgulla",
    description: "Spongy cottage cheese balls in light rose syrup",
    price: "360",
    tag: "CLASSIC",
    image: "/images/sweet-6.jpg",
  },
];

const Bestsellers = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sweet-card", {
        scrollTrigger: {
          trigger: ".bestsellers-grid",
          start: "top 75%",
        },
        opacity: 0,
        y: 60,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 md:px-12 bg-brown-deep">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="font-accent text-[10px] text-gold tracking-[0.3em] uppercase mb-4">
            OUR SPECIALITIES
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream mb-6">
            Sweets That Made Us Famous
          </h2>
          <p className="font-body text-lg text-cream-muted max-w-2xl mx-auto">
            Every piece made fresh each morning with pure desi ghee and the finest ingredients.
          </p>
        </div>

        {/* Grid */}
        <div className="bestsellers-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sweets.map((sweet, index) => (
            <div
              key={index}
              className="sweet-card group bg-brown-mid border border-gold/20 rounded-[2px] overflow-hidden flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden border-b border-gold/10 bg-brown-surface">
                <Image
                  src={sweet.image}
                  alt={sweet.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e: any) => {
                    // Fallback to Unsplash if local image is missing
                    e.currentTarget.src = `https://images.unsplash.com/photo-1589113103503-49655038317e?q=60&w=600&auto=format&fit=crop`;
                  }}
                />
                <div className="absolute top-4 right-4 bg-gold text-brown-deep font-ui text-[10px] px-3 py-1 tracking-widest uppercase">
                  {sweet.tag}
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-serif text-2xl text-cream mb-2">{sweet.name}</h3>
                <p className="font-body text-cream-muted text-base mb-6 line-clamp-2">
                  {sweet.description}
                </p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="font-ui text-sm text-gold tracking-wide">
                    ₹ {sweet.price} / kg
                  </span>
                  <a
                    href="#"
                    className="font-ui text-[12px] text-gold uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all"
                  >
                    Order <span className="text-lg leading-none">→</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
