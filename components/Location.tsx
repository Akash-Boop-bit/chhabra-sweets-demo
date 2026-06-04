import React from "react";
import { MapPin, Clock, Phone, MessageSquare } from "lucide-react";

const Location = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-brown-deep">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Map */}
          <div className="h-[400px] w-full border border-gold/30 rounded-[2px] overflow-hidden grayscale invert-[0.9] contrast-[1.2] opacity-80">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3464.312948956!2d76.9634!3d29.3909!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390dd975XXXXX!2sChhabra%20Sweets!5e0!3m2!1sen!2sin!4v16228XXXXXX"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Right: Contact Details */}
          <div className="flex flex-col justify-center">
            <p className="font-accent text-[10px] text-gold tracking-[0.3em] uppercase mb-4">
              VISIT US
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-cream mb-10">
              Find Us in Panipat
            </h2>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold w-6 h-6 mt-1 shrink-0" />
                <div>
                  <h4 className="font-ui text-sm text-gold uppercase tracking-widest mb-2">Address</h4>
                  <p className="font-body text-cream-muted text-lg">
                    307L, Model Town Rd, Model Town, <br />
                    Panipat, Haryana 132103
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="text-gold w-6 h-6 mt-1 shrink-0" />
                <div>
                  <h4 className="font-ui text-sm text-gold uppercase tracking-widest mb-2">Hours</h4>
                  <p className="font-body text-cream-muted text-lg">
                    Monday – Sunday: 8:00 AM – 10:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-gold w-6 h-6 mt-1 shrink-0" />
                <div>
                  <h4 className="font-ui text-sm text-gold uppercase tracking-widest mb-2">Phone</h4>
                  <p className="font-body text-cream-muted text-lg">
                    +91 180 263 0307 <span className="text-sm opacity-50 ml-2">(Placeholder)</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366]/20 border border-[#25D366]/50 text-[#25D366] font-ui text-sm uppercase tracking-widest hover:bg-[#25D366]/30 transition-all">
                <MessageSquare size={18} />
                Chat on WhatsApp
              </button>
              <button className="px-8 py-4 border border-gold text-gold font-ui text-sm uppercase tracking-widest hover:bg-gold hover:text-brown-deep transition-all">
                Bulk Orders
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
