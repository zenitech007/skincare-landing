"use client";

import { motion } from "framer-motion";
import { Droplets, Sparkles, Leaf, ShieldCheck } from "lucide-react";

const services = [
  {
    title: "Deep Hydration",
    desc: "Lock in moisture with our hyaluronic acid complexes.",
    image: "/service-hydration.jpg", // Pointing to public folder
    icon: <Droplets className="text-brand-500 mb-4" size={32} />
  },
  {
    title: "Anti-Aging Formulas",
    desc: "Smooth fine lines and restore youthful elasticity.",
    image: "/service-anti-aging.jpg", // Pointing to public folder
    icon: <Sparkles className="text-brand-500 mb-4" size={32} />
  },
  {
    title: "Organic Ingredients",
    desc: "Sourced directly from nature, free from harsh chemicals.",
    image: "/service-organic.jpg", // Pointing to public folder
    icon: <Leaf className="text-brand-500 mb-4" size={32} />
  },
  {
    title: "Barrier Protection",
    desc: "Strengthen your skin's natural defense against pollutants.",
    image: "/service-barrier.jpg", // Pointing to public folder
    icon: <ShieldCheck className="text-brand-500 mb-4" size={32} />
  }
];

export default function ServicesGrid() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto mt-16">
      <div className="flex justify-between items-end mb-12">
        <div>
          <span className="text-brand-500 font-semibold tracking-wider text-sm uppercase">Our Approach</span>
          <h2 className="font-heading text-4xl text-brand-900 mt-2">Elevated Skincare Services</h2>
        </div>
        <button className="hidden md:block px-6 py-3 bg-brand-900 text-white rounded-full hover:bg-brand-800 transition-colors text-sm">
          View All Services
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative h-100 rounded-2xl overflow-hidden cursor-pointer"
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${service.image})` }}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
            
            {/* Content inside the card */}
            <div className="absolute bottom-0 left-0 p-8">
              {service.icon}
              <h3 className="font-heading text-2xl text-white mb-2">{service.title}</h3>
              <p className="text-brand-100 text-sm max-w-sm">{service.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}