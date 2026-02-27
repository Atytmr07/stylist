"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedHoverButton } from '@/components/ui/AnimatedHoverButton';
import { HeroPhone } from '@/components/3d/HeroPhone';
import { Apple } from 'lucide-react';

const headingVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.1,
        }
    }
};

const wordVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { type: "spring" as const, stiffness: 45, damping: 12 }
    }
};

export function HeroSection() {
    return (
        <section className="relative min-h-[90vh] flex flex-col md:flex-row items-center justify-between overflow-hidden px-6 lg:px-24">

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-transparent -z-10" />

            {/* Text Content */}
            <div className="flex-1 pt-32 md:pt-0 z-10 w-full max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="text-accent uppercase tracking-widest text-sm font-semibold mb-6 block">
                        Your AI-Powered Personal Stylist
                    </span>
                    <motion.h1
                        variants={headingVariants}
                        initial="hidden"
                        animate="visible"
                        className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading mb-6 leading-[1.1] tracking-tight text-primary"
                    >
                        <motion.span variants={wordVariants} className="inline-block">The</motion.span>{" "}
                        <motion.span variants={wordVariants} className="inline-block italic pr-2 font-medium">Stylist.</motion.span>
                        <br />
                        <motion.span variants={wordVariants} className="inline-block text-5xl md:text-6xl lg:text-7xl mt-3 text-gradient pb-2">
                            Elevate Your Look.
                        </motion.span>
                    </motion.h1>
                    <p className="text-lg md:text-xl text-primary/70 mb-10 max-w-lg font-body leading-relaxed">
                        Brutal honesty about your outfits. Smart shopping advice. All in your pocket.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-5">
                        <AnimatedHoverButton
                            className="w-full sm:w-auto bg-primary text-primary-foreground shadow-2xl shadow-primary/20 border border-primary-foreground/10"
                            containerClassName="px-8 py-4 gap-3"
                            glowColor="rgba(255, 255, 255, 0.15)"
                            onClick={() => window.location.href = '#pricing'}
                        >
                            <Apple className="w-5 h-5" />
                            <span className="font-medium text-lg tracking-wide">Download on App Store</span>
                        </AnimatedHoverButton>

                        <AnimatedHoverButton
                            className="w-full sm:w-auto bg-transparent text-accent border border-accent/30 backdrop-blur-md"
                            containerClassName="px-8 py-4"
                            glowColor="rgba(195, 160, 90, 0.2)"
                            onClick={() => window.location.href = '#how-it-works'}
                        >
                            <span className="font-medium text-lg tracking-wide">How it works</span>
                        </AnimatedHoverButton>
                    </div>
                </motion.div>
            </div>

            {/* 3D Phone Mockup Container */}
            <div className="flex-1 w-full h-full min-h-[500px] z-10 relative mt-12 md:mt-0 right-0">
                <HeroPhone />
            </div>

            {/* Decorative Blur Element */}
            <div className="absolute right-[-10%] top-[20%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -z-10" />
        </section>
    );
}
