"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const blog = [
  { title: "How to Build a Minimalist Skincare Routine", img: "/blog-minimalist.jpg" }, // Pointing to public folder
  { title: "The Truth About Hyaluronic Acid", img: "/blog-hyaluronic.jpg" }, // Pointing to public folder
  { title: "Transitioning Your Skin for Colder Months", img: "/blog-winter.jpg" }, // Pointing to public folder
];

export default function BlogNewsletter() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white text-center">
      <h2 className="font-heading text-4xl text-brand-900 mb-4">Skincare Journal</h2>
      <p className="text-brand-800 mb-16">Tips, routines, and botanical insights delivered weekly.</p>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {blog.map((post, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-left group cursor-pointer"
          >
            <div className="w-full h-64 rounded-2xl overflow-hidden mb-6">
              <img
                src={post.img}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                alt={post.title}
              />
            </div>
            <h3 className="font-heading text-xl font-bold mb-4 text-brand-900">{post.title}</h3>
            <span className="text-brand-500 flex items-center font-semibold text-sm uppercase tracking-wider group-hover:text-brand-900 transition-colors">
              Read Post <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}