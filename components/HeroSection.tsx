"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[90vh] min-h-150 flex items-center justify-center">
      {/* Background Image pointing to the public folder */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      />
      {/* Overlay: bg-black/30 for darkening, backdrop-blur-[2px] removed */}
      <div className="absolute inset-0 z-0 bg-black/30" />

      {/* Main Content with Staggered Animations */}
      <div className="relative z-10 text-center max-w-3xl px-6 flex flex-col items-center mt-12">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="uppercase tracking-[0.2em] text-sm font-semibold text-brand-50 mb-4"
        >
          The Daily Ritual
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-heading text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
        >
          Transform Your Skin With Pure Botanicals
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-brand-50 mb-10 max-w-2xl"
        >
          Curated essentials formulated to restore balance, clear blemishes, and bring out your natural, radiant glow.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button className="px-8 py-4 bg-brand-500 text-white font-medium rounded-full hover:bg-brand-500/90 transition-all">
            Explore Collection
          </button>
          <button className="px-8 py-4 bg-white/20 backdrop-blur-md text-white font-medium rounded-full hover:bg-white/30 transition-all border border-white/30">
            Take the Quiz
          </button>
        </motion.div>
      </div>

      {/* Overlapping Trust Badges - Animated Slide Up */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, type: "spring" }}
        className="absolute -bottom-16 w-full max-w-6xl px-4 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-brand-100">
          <div className="text-center px-4 pt-4 md:pt-0">
            <h3 className="font-heading text-3xl font-bold text-brand-900 mb-2">100%</h3>
            <p className="text-brand-800 text-sm">Vegan & Cruelty-Free</p>
          </div>
          <div className="text-center px-4 pt-4 md:pt-0">
            <h3 className="font-heading text-3xl font-bold text-brand-900 mb-2">Clinical</h3>
            <p className="text-brand-800 text-sm">Dermatologist Tested</p>
          </div>
          <div className="text-center px-4 pt-4 md:pt-0">
            <h3 className="font-heading text-3xl font-bold text-brand-900 mb-2">Zero</h3>
            <p className="text-brand-800 text-sm">Artificial Fragrances</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}