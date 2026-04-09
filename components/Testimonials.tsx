"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

// 1. DATA ARRAY UPDATED WITH 4 TOTAL TESTIMONIALS (Skincare theme)
const testimonialsData = [
  {
    name: "Sarah White",
    quote: "The perfect blend of nature and science. I've tried countless luxury brands, but Aura has completely transformed my skin's texture in just three weeks.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
    role: "Verified Buyer"
  },
  {
    name: "Maria Gonzalez",
    quote: "I've tried every anti-aging serum under the sun. Aura's Botanical Glow is the only thing that's actually given me back my youthful radiance. Plus, I love that it's vegan.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
    role: "Long-term User"
  },
  {
    name: "David Chen",
    quote: "I was skeptical about organic products for sensitive skin, but the Aura line is unbelievably gentle and effective. My redness and uneven tone are significantly reduced.",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=200",
    role: "Happy Customer"
  },
  {
    name: "Alex Reed",
    quote: "This minimalist routine has been a game-changer. My skin has never been this calm, and I feel good knowing exactly what's going on my face. Highly recommend the purifier.",
    image: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=200",
    role: "Daily Ritualist"
  }
];

// Duplicate the data to create a seamless loop
const duplicatedData = [...testimonialsData, ...testimonialsData];

export default function Testimonials() {
  // Define width of a single card + gap for animation calculation
  const cardWidth = 400; // Adjusted card width for side-by-side display
  const gap = 32; // Corresponds to gap-8
  const totalItemWidth = cardWidth + gap;
  const totalWidth = testimonialsData.length * totalItemWidth;

  return (
    <section className="bg-brand-50 py-24 relative overflow-hidden">
      {/* 2. Full-width text title container, replacing the split column */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="font-heading text-4xl text-brand-900">
          Reviews from our trusted customers
        </h2>
      </div>

      {/* 3. & 4. Horizontally sliding ticker with masking for a faded edge effect */}
      {/* The relative container for the ticker track */}
      <div className="relative w-full overflow-hidden" style={{ maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}>

        {/* The motion track - Translating horizontally endlessly to create a looping effect */}
        <motion.div
          className="flex gap-8 px-4" // Use gap-8 to match card spacing
          animate={{
            x: [-totalWidth, 0], // Move left by one full set of cards, then reset
          }}
          transition={{
            duration: 30, // Adjust speed (higher is slower)
            ease: "linear",
            repeat: Infinity,
          }}
          style={{ width: `${duplicatedData.length * totalItemWidth}px` }} // track width is total data
        >
          {/* Map through the *duplicated* data array */}
          {duplicatedData.map((testimonial, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-xl border border-brand-100 w-100 shrink-0" // Fixed width for ticker logic
            >
              <div className="flex text-brand-500 mb-4">
                {[...Array(5)].map((_, starIndex) => (
                  <Star key={starIndex} fill="currentColor" size={18} />
                ))}
              </div>
              <p className="text-brand-900 text-lg italic mb-6">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-300 overflow-hidden">
                  <img src={testimonial.image} alt={`Photo of ${testimonial.name}`} />
                </div>
                <div>
                  <h5 className="font-bold text-brand-900">{testimonial.name}</h5>
                  <span className="text-sm text-brand-800">{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}