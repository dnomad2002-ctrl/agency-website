'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const services = [
    { id: '01', title: 'Brand Identity', desc: 'Logo, Typography, Color System' },
    { id: '02', title: 'Web Development', desc: 'Next.js, Tailwind, Framer Motion' },
    { id: '03', title: 'Digital Strategy', desc: 'Market Analysis, UX Research' },
    { id: '04', title: 'Content Creation', desc: 'Photography, Copywriting' },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-background text-foreground">
            <div className="container mx-auto px-6 md:px-12">
                <div className="mb-16">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Our Capabilities</h2>
                    <h3 className="text-3xl md:text-5xl font-heading uppercase">What We Do</h3>
                </div>

                <div className="flex flex-col">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group border-t border-gray-200 py-12 flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer transition-colors hover:bg-gray-50/50"
                        >
                            <div className="flex items-baseline gap-6 md:gap-12">
                                <span className="text-sm font-mono text-gray-400">{service.id}</span>
                                <img />
                                <h4 className="text-2xl md:text-4xl font-heading font-medium uppercase group-hover:pl-4 transition-all duration-300">
                                    {service.title}
                                </h4>
                            </div>

                            <div className="flex items-center gap-4 mt-4 md:mt-0 opacity-0 md:opacity-100 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-sm text-gray-500 hidden md:block">{service.desc}</span>
                                <ArrowUpRight className="w-6 h-6 transform group-hover:rotate-45 transition-transform duration-300" />
                            </div>
                        </motion.div>
                    ))}
                    <div className="border-t border-gray-200" />
                </div>
            </div>
        </section>
    );
}
