'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-background text-foreground pt-24 pb-12 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12">
                <div className="mb-24">
                    <h2 className="text-[12vw] leading-[0.85] font-bold font-heading uppercase tracking-tighter text-center">
                        Let's Grow <br />
                        <span>Together</span>
                    </h2>
                    <div className="flex justify-center mt-8">
                        <button className="px-8 py-3 rounded-full border border-gray-300 text-black bg-white font-medium uppercase text-sm tracking-wide hover:bg-black hover:text-white hover:border-black transition-all duration-300">
                            Contact Us
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 border-t border-gray-200 pt-12">
                    <div className="md:col-span-2">
                        <img src="/logo.png" alt="Ente Brand Agency" className="h-8 mb-6" />
                        <p className="max-w-xs text-gray-500 font-light">
                            Results-First Agency that bridges the gap between Brand Identity and Local Discovery
                        </p>
                        <div className="flex gap-4 mt-6">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-black w-full max-w-xs"
                            />
                            <button className="text-sm font-bold uppercase tracking-wider hover:opacity-50">Subscribe</button>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-6 font-heading">Sitemap</h3>
                        <ul className="space-y-4 text-gray-500 font-light">
                            <li><a href="#about" className="hover:text-black transition-colors">About</a></li>
                            <li><a href="#services" className="hover:text-black transition-colors">Services</a></li>
                            <li><a href="#work" className="hover:text-black transition-colors">Work</a></li>
                            <li><a href="#pricing" className="hover:text-black transition-colors">Pricing</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-6 font-heading">Socials</h3>
                        <ul className="space-y-4 text-gray-500 font-light">
                            <li><a href="#" className="flex items-center gap-2 hover:text-black transition-colors group">Instagram <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /></a></li>
                            <li><a href="#" className="flex items-center gap-2 hover:text-black transition-colors group">Twitter <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /></a></li>
                            <li><a href="#" className="flex items-center gap-2 hover:text-black transition-colors group">LinkedIn <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /></a></li>
                            <li><a href="#" className="flex items-center gap-2 hover:text-black transition-colors group">Dribbble <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /></a></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center mt-24 pt-8 border-t border-gray-100 text-sm text-gray-400">
                    <p>&copy; 2026 Ente Brand Marketing Agency. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
}
