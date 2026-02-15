'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useMotionValueEvent(scrollY, 'change', (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <motion.nav
            variants={{
                visible: { y: 0 },
                hidden: { y: '-100%' },
            }}
            animate={hidden ? 'hidden' : 'visible'}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 mix-blend-difference text-white"
        >
            <div className="cursor-pointer">
                <img src="/logo.png" alt="Ente Brand" className="h-8 md:h-10 w-auto invert brightness-0" />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8 items-center text-sm font-medium tracking-wide">
                {['About', 'Services', 'Work', 'Pricing'].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="hover:opacity-50 transition-opacity"
                    >
                        {item}
                    </a>
                ))}
                <button className="px-5 py-2 border border-white rounded-full hover:bg-white hover:text-black transition-colors duration-300">
                    Let's Talk
                </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
                className="md:hidden z-50"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Overlay */}
            {isOpen && (
                <div className="fixed inset-0 bg-black text-white flex flex-col items-center justify-center gap-8 text-2xl font-heading z-40">
                    {['About', 'Services', 'Work', 'Pricing'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            onClick={() => setIsOpen(false)}
                        >
                            {item}
                        </a>
                    ))}
                </div>
            )}
        </motion.nav>
    );
}
