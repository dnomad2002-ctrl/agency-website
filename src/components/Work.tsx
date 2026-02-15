'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: 'Nebula Stream',
        category: 'App Development',
        image: 'bg-neutral-800' // Placeholder color
    },
    {
        id: 2,
        title: 'Apex Finance',
        category: 'Web Design & Strategy',
        image: 'bg-stone-900'
    },
    {
        id: 3,
        title: 'Lumina Art',
        category: 'Brand Identity',
        image: 'bg-zinc-800'
    },
    {
        id: 4,
        title: 'Echo Systems',
        category: 'AI Integration',
        image: 'bg-slate-900'
    }
];

export default function Work() {
    return (
        <section id="work" className="py-24 bg-background text-foreground border-t border-gray-100">
            <div className="container mx-auto px-6 md:px-12">
                <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Selected Works</h2>
                        <h3 className="text-4xl md:text-6xl font-heading uppercase leading-none">
                            Recent <br /> Projects
                        </h3>
                    </div>
                    <button className="hidden md:flex items-center gap-2 text-sm font-medium uppercase tracking-wide border-b border-black pb-1 hover:opacity-50 transition-opacity">
                        View All Work <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group cursor-pointer"
                        >
                            {/* Image Placeholder */}
                            <div className={`w-full aspect-[4/3] ${project.image} mb-6 overflow-hidden rounded-sm relative`}>
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="bg-white/10 backdrop-blur-md rounded-full p-4">
                                        <ArrowUpRight className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="text-2xl font-heading uppercase mb-1">{project.title}</h4>
                                    <p className="text-sm text-gray-500 font-mono">{project.category}</p>
                                </div>
                                <span className="text-xs font-mono border border-gray-200 px-2 py-1 rounded-full text-gray-400 group-hover:border-black group-hover:text-black transition-colors">
                                    2025
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 md:hidden flex justify-center">
                    <button className="flex items-center gap-2 text-sm font-medium uppercase tracking-wide border-b border-black pb-1">
                        View All Work <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}
