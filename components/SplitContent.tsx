"use client";

import { motion } from "framer-motion";

export default function SplitContent() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const ingredients = [
    { name: "Hyaluronic Acid", val: "95%" },
    { name: "Vitamin C Extract", val: "80%" },
    { name: "Niacinamide", val: "90%" }
  ];

  return (
    <section className="bg-brand-900 text-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left: Masonry Image Grid using local public folder images */}
        <div className="grid grid-cols-2 gap-4">
          <img src="/split-skin.jpg" className="rounded-xl h-48 w-full object-cover" alt="Skin" />
          <img src="/split-botanical.jpg" className="rounded-xl h-64 w-full object-cover -mt-8" alt="Cream" />
          <img src="/split-vibe.jpg" className="rounded-xl h-56 w-full object-cover" alt="Serum" />
          <img src="/split-texture.jpg" className="rounded-xl h-40 w-full object-cover" alt="Texture" />
        </div>

        {/* Right: Text and Progress Bars */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <h2 className="font-heading text-4xl mb-6">Elevating everyday routines with cleaner, healthier formulas</h2>
          <p className="text-brand-100 mb-10">
            We believe in transparent skincare. Our active ingredients are formulated at optimal concentrations to deliver visible results without irritation.
          </p>

          <div className="space-y-6">
            {ingredients.map((bar, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="uppercase tracking-wider">{bar.name}</span>
                  <span>{bar.val}</span>
                </div>
                <div className="w-full bg-brand-800 h-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: bar.val }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="bg-brand-500 h-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}