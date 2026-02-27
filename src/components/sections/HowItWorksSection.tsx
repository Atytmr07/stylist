"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { SectionLabel } from '@/components/ui/SectionLabel';

const steps = [
    {
        number: "01",
        title: "Upload",
        description: "Take a photo or pick from your gallery. Ensure good lighting for the best results."
    },
    {
        number: "02",
        title: "AI Analyzes",
        description: "Get honest, objective feedback on color harmony, fit matching, and occasion appropriateness."
    },
    {
        number: "03",
        title: "Level Up",
        description: "Follow personalized advice and curated shopping recommendations to perfect your aesthetic."
    }
];

export function HowItWorksSection() {
    return (
        <section className="py-32 px-6 lg:px-24 bg-background relative overflow-hidden">
            {/* Subtle radial gradient background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(195,160,90,0.03)_0%,transparent_70%)] pointer-events-none" />

            <SectionLabel
                title="The Process"
                subtitle="Three refined steps to unlock your sartorial potential."
                centered
            />

            <div className="relative max-w-4xl mx-auto mt-24">
                <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[#E8E2D9] -translate-x-1/2">
                    <motion.div
                        className="absolute top-0 w-full bg-[#C3A05A] origin-top"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        style={{ height: '100%' }}
                    />
                </div>

                <div className="space-y-24">
                    {steps.map((step, idx) => {
                        const isEven = idx % 2 === 0;
                        return (
                            <div key={idx} className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : ''}`}>

                                {/* Timeline Node */}
                                <div className="absolute left-6 md:left-1/2 w-12 h-12 rounded-full bg-background border-2 border-accent flex items-center justify-center -translate-x-1/2 z-10 shadow-[0_0_20px_rgba(195,160,90,0.2)]">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + (idx * 0.2), type: "spring" }}
                                        className="w-4 h-4 rounded-full bg-accent"
                                    />
                                </div>

                                {/* Empty space for desktop alternating layout */}
                                <div className="hidden md:block w-1/2" />

                                {/* Content Card */}
                                <motion.div
                                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{ duration: 0.7, delay: idx * 0.2, ease: "easeOut" }}
                                    className={`w-full md:w-1/2 pl-20 md:pl-0 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}
                                >
                                    <div className="text-[#C3A05A]/20 font-heading text-6xl md:text-8xl absolute -top-10 -z-10 font-bold tracking-tighter pointer-events-none">
                                        {step.number}
                                    </div>
                                    <h3 className="text-3xl font-heading mb-4 text-[#4B3C34]">{step.title}</h3>
                                    <p className="text-[#75655A] font-body text-lg leading-relaxed">
                                        {step.description}
                                    </p>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
