'use client';


import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Pricing() {
    const packages = [
        {
            name: 'Starter Package',
            subtitle: 'Brand Foundation 3-month',
            price: 299,
            features: [
                'Social Media Handling',
                'Monthly Content Suite',
                'Google Business Profile Setup & Optimization',
                'Updating StreetView in Google Maps',
                'Foundational Local SEO'
            ],
            saver: true
        },
        {
            name: 'Growth Package',
            subtitle: 'Lead Accelerator 6-month',
            price: 499,
            features: [
                'Social Media Handling',
                'Monthly Content Suite',
                'Google Business Profile Optimization',
                'Foundational Local SEO',
                'Review & Reputation Automation',
                'AI Website/Landing page Creation',
                'Updating StreetView in Google Maps'
            ],
            popular: true
        },
        {
            name: 'Custom Package',
            subtitle: 'Tailored Solution',
            custom: true,
            features: [
                'Content Creation',
                'Google Business Profile Optimization',
                'Foundational Local SEO',
                'AI Website/Landing page Creation',
                'AI Chatbot Development & Integration',
                'Review & Reputation Automation',
                'AI Automation for Chat Flows & Email',
                'Generative Engine Optimization',
                'Updating StreetView in Google Maps',
                'Meta Ads with "Instant Forms" (Lead Generation)'
            ]
        },
        {
            name: 'One time Package',
            subtitle: 'Setup & Consulting',
            price: 50,
            oneTime: true,
            features: [
                'Local SEO Setup & Local SEO Consulting',
                'Google Business Profile setup',
                'Updating StreetView in Google Maps',
                'Business Exposure Consulting',
                'AI Workflow Automation Consulting'
            ]
        }
    ];

    return (
        <section id="pricing" className="py-24 bg-foreground text-background">
            <div className="container mx-auto px-6 md:px-12 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-4xl md:text-6xl font-heading uppercase mb-8"
                >
                    Investment
                </motion.h2>

                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="mb-16 px-8 py-3 rounded-full border border-white text-white font-medium uppercase text-sm tracking-wide hover:bg-white hover:text-black transition-all duration-300"
                >
                    Contact Us
                </motion.button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-5xl mx-auto">
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={pkg.name}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
                            className={cn(
                                "p-6 md:p-8 border border-gray-800 flex flex-col h-full transition-all duration-300 relative group",
                                pkg.popular
                                    ? "bg-blue-950/20 hover:-translate-y-4 hover:bg-blue-900/30 hover:border-blue-400 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)]"
                                    : pkg.oneTime
                                        ? "bg-neutral-900/50 hover:-translate-y-2 hover:bg-neutral-800 hover:border-white hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                                        : "bg-neutral-900/50 hover:-translate-y-2 hover:bg-neutral-800 hover:border-orange-500 hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]"
                            )}
                        >
                            {pkg.popular && (
                                <div className="absolute -top-3 -right-3 bg-yellow-400 text-black text-[10px] font-bold px-3 py-1 uppercase tracking-wider shadow-lg transform rotate-3 z-10">
                                    Featured
                                </div>
                            )}
                            {/* @ts-ignore - saver property exists on some objects */}
                            {pkg.saver && (
                                <div className="absolute -top-3 -right-3 bg-orange-500 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-wider shadow-lg transform rotate-3 z-10">
                                    Saver
                                </div>
                            )}
                            <div className="mb-8">
                                <h3 className="text-xl font-heading uppercase mb-1">{pkg.name}</h3>
                                <p className="text-gray-400 text-xs mb-6 font-mono">{pkg.subtitle}</p>
                                <div className="flex items-end gap-1">
                                    <span className="text-lg font-bold font-heading">
                                        {pkg.custom ? (
                                            "Custom Pricing"
                                        ) : pkg.oneTime ? (
                                            `$${pkg.price} (One time Payment)`
                                        ) : (
                                            `$${pkg.price}/month`
                                        )}
                                    </span>
                                </div>
                            </div>

                            <ul className="flex-1 space-y-4">
                                {pkg.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3 text-xs text-gray-300">
                                        <Check className="w-4 h-4 text-white shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
