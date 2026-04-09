"use client";

import { motion } from "framer-motion";

const products = [
  { name: "Hydrating Serum", img: "/product-serum.jpg" }, // Pointing to public folder
  { name: "Nourishing Night Cream", img: "/product-cream.jpg" }, // Pointing to public folder
  { name: "Purifying Cleanser", img: "/product-cleanser.jpg" }, // Pointing to public folder
];

export default function ExploreProducts() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="bg-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl text-brand-900 mb-4">Explore Our Collection</h2>
          <p className="text-brand-800 max-w-2xl mx-auto">
            Carefully curated formulations designed to bring life, balance, and radiance to your skin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((prod, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group flex flex-col items-center bg-brand-50 p-6 rounded-2xl"
            >
              <div className="w-full h-64 overflow-hidden rounded-xl mb-6 bg-white">
                <img
                  src={prod.img}
                  alt={prod.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-6">{prod.name}</h3>
              <button className="px-6 py-2 bg-brand-500 text-white rounded-full hover:bg-brand-900 transition-colors">
                Shop Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}