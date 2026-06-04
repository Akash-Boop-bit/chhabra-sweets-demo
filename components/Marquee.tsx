import React from "react";

const Marquee = () => {
  const items = [
    "Pure Desi Ghee",
    "Since 1951",
    "70+ Years of Trust",
    "Panipat's Favourite",
    "Handcrafted Daily",
    "Wedding Orders Welcome",
  ];

  const content = items.map((item, index) => (
    <React.Fragment key={index}>
      <span className="font-ui text-[13px] text-gold tracking-[0.12em] uppercase whitespace-nowrap">
        ✦ {item}
      </span>
      <span className="mx-8 text-gold/30">·</span>
    </React.Fragment>
  ));

  return (
    <div className="w-full bg-brown-surface border-y border-gold-muted/30 h-12 overflow-hidden flex items-center">
      <div className="animate-marquee flex items-center">
        <div className="flex items-center">{content}</div>
        <div className="flex items-center">{content}</div>
        <div className="flex items-center">{content}</div>
        <div className="flex items-center">{content}</div>
      </div>
    </div>
  );
};

export default Marquee;
