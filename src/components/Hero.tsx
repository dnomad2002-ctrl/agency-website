'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Hero() {
    const [isConnected, setIsConnected] = useState(false);

    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center px-4 md:px-12 bg-background text-foreground">
            <div className="flex flex-col items-center text-center gap-6 max-w-[90vw]">
                <motion.h1
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="text-6xl md:text-8xl lg:text-9xl font-bold font-heading tracking-tighter leading-[0.9] text-center uppercase"
                >
                    Future-Proof <br />
                    Your <span className="italic relative inline-block">
                        Local
                        <motion.span
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 0.8, delay: 1 }}
                            className="absolute top-1/2 left-0 h-[2px] bg-red-500"
                        />
                        <motion.span
                            initial={{ height: 0 }}
                            animate={{ height: '500vh' }}
                            transition={{ duration: 2, delay: 1.5, ease: "easeOut" }}
                            onAnimationStart={() => {
                                setTimeout(() => setIsConnected(true), 250);
                            }}
                            className="absolute top-1/2 left-1/2 w-[2px] bg-red-500 -translate-x-1/2 -z-10"
                        />
                    </span> Business
                </motion.h1>

                <motion.p
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                    className="max-w-2xl text-lg md:text-xl text-gray-500 font-light"
                >
                    Where local SEO, strategic content, and AI automation converge to build a dominant digital presence that captures attention and turns neighbors into loyal customers
                </motion.p>

                <motion.button
                    initial={{ y: 50, opacity: 0, backgroundColor: "#000000" }}
                    animate={{
                        y: 0,
                        opacity: 1,
                        backgroundColor: isConnected ? "#f97316" : "#000000",
                        scale: isConnected ? 1.05 : 1
                    }}
                    transition={{
                        y: { duration: 1, delay: 0.5, ease: 'easeOut' },
                        opacity: { duration: 1, delay: 0.5, ease: 'easeOut' },
                        backgroundColor: { duration: 0.3 },
                        scale: { duration: 0.3, type: "spring" }
                    }}
                    className="mt-8 px-8 py-4 text-white rounded-full text-lg font-medium hover:scale-105 transition-transform duration-300 z-20"
                >
                    Let's Collab
                </motion.button>
            </div>

            {/* Decorative subtle background element */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.05 }}
                transition={{ duration: 2 }}
                className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--color-foreground)_0%,_transparent_70%)]"
            />
        </section>
    );
}
