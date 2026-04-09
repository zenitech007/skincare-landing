"use client";

import { motion } from "framer-motion";
import { Droplets, Sparkles, ShieldCheck } from "lucide-react";

const steps = [
  { icon: <Droplets size={28} />, title: "Step 1: Cleanse", desc: "Remove impurities gently without stripping your skin's natural moisture barrier." },
  { icon: <Sparkles size={28} />, title: "Step 2: Treat", desc: "Apply targeted serums to address specific concerns like texture, tone, and elasticity." },
  { icon: <ShieldCheck size={28} />, title: "Step 3: Protect", desc: "Lock in hydration and defend against environmental stressors with our daily moisturizer." },
];

export default function RoutineSteps() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="text-center mb-16"
      >
        <h2 className="font-heading text-4xl text-brand-900 mb-4">Your Daily Routine</h2>
        <p className="text-brand-800">Three simple steps to healthier, more resilient skin.</p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="bg-brand-50 p-10 rounded-2xl text-center border border-brand-100"
          >
            <div className="w-16 h-16 bg-brand-300/30 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-500">
              {step.icon}
            </div>
            <h3 className="font-heading text-xl font-semibold mb-4">{step.title}</h3>
            <p className="text-brand-800 text-sm leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}