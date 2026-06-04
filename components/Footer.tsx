import React from "react";

const InstagramIcon = ({ size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = ({ size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-brown-deep border-t border-gold/20 pt-20 pb-10 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative gradient line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        {/* Col 1: Logo & Tagline */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--gold-primary)"
              strokeWidth="1.5"
            >
              <path d="M12 3L4 9v12h16V9l-8-6z" />
              <path d="M12 3v18" />
              <path d="M4 9h16" />
            </svg>
            <span className="font-accent text-gold text-2xl tracking-wider">CHHABRA</span>
          </div>
          <p className="font-body text-cream-muted text-lg max-w-sm mb-8 leading-relaxed">
            Crafting happiness since 1951. Panipat's most loved destination for authentic, 
            handcrafted Indian sweets made with the purest desi ghee.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gold/60 hover:text-gold transition-colors">
              <InstagramIcon />
            </a>
            <a href="#" className="text-gold/60 hover:text-gold transition-colors">
              <FacebookIcon />
            </a>
            <a href="#" className="text-gold/60 hover:text-gold transition-colors">
              <TwitterIcon />
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 className="font-ui text-gold text-sm uppercase tracking-widest mb-8">Quick Links</h4>
          <ul className="space-y-4 font-ui text-[13px] text-cream-muted tracking-widest uppercase">
            <li><a href="#" className="hover:text-gold transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Menu</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Our Story</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Bulk Orders</a></li>
          </ul>
        </div>

        {/* Col 3: Newsletter */}
        <div>
          <h4 className="font-ui text-gold text-sm uppercase tracking-widest mb-8">Newsletter</h4>
          <p className="font-body text-cream-muted text-sm mb-6">
            Get notified about seasonal specials and festive collections.
          </p>
          <div className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Your Email"
              className="bg-brown-mid border border-gold/20 px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/50 rounded-[2px]"
            />
            <button className="bg-gold text-brown-deep font-ui text-[11px] uppercase tracking-[0.2em] py-3 hover:bg-gold-light transition-all rounded-[2px]">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto border-t border-gold/10 pt-10 text-center">
        <p className="font-accent text-[10px] text-cream-muted/50 tracking-[0.2em] uppercase">
          © 2025 Chhabra Sweets. Est. 1951, Panipat, Haryana.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
