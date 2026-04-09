"use client";

import { motion } from "framer-motion";

const team = [
    { name: "Dr. Jane Piper", role: "Lead Dermatologist", img: "/team-jane.jpg" }, // Local public folder image
    { name: "Isaac Smith", role: "Formulation Chemist", img: "/team-isaac.jpg" }, // Local public folder image
    { name: "Chloe Grace", role: "Botanical Expert", img: "/team-chloe.jpg" }, // Local public folder image
    { name: "Phil Vance", role: "Skin Specialist", img: "/team-phil.jpg" }, // Local public folder image
];

export default function TeamSection() {
    return (
        <section className="bg-brand-100 py-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-heading text-4xl text-brand-900">Meet The Experts</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {team.map((member, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative rounded-xl overflow-hidden cursor-pointer"
                        >
                            <img
                                src={member.img}
                                alt={member.name}
                                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* Gradient overlay for text readability */}
                            <div className="absolute inset-0 bg-linear-to-t from-brand-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="absolute bottom-0 w-full p-4 text-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                <h4 className="font-heading text-lg text-white">{member.name}</h4>
                                <p className="text-brand-300 text-xs uppercase tracking-wider">{member.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}