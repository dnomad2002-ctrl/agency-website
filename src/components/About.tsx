'use client';

import { motion } from 'framer-motion';

export default function About() {
    return (
        <section id="about" className="py-24 md:py-32 bg-background border-t border-gray-200">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-heading font-medium tracking-tight uppercase leading-tight">
                            LOCAL VISION <br /> MEASURABLE IMPACT
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col gap-6 text-lg md:text-xl font-light text-gray-600 leading-relaxed"
                    >
                        <div className="bg-orange-50 p-8 rounded-2xl border border-orange-100">
                            <p className="text-lg md:text-xl font-light text-gray-800 leading-relaxed">
                                We are a specialized growth partner that bridges the gap between neighborhood roots and digital dominance.
                                Our methodology is built on high-precision marketing—stripping away the vanity metrics to focus on the
                                local search visibility and automated systems that actually drive revenue.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
