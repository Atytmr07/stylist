"use client";

import React, { useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Check, Star, Sparkles } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/Button';

export function PricingSection() {
    const [isAnnual, setIsAnnual] = useState(false);

    // 3D Tilt Logic
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth the motion values
    const smoothX = useSpring(mouseX, { damping: 30, stiffness: 200, mass: 0.5 });
    const smoothY = useSpring(mouseY, { damping: 30, stiffness: 200, mass: 0.5 });

    // Map mouse position to rotation degrees
    const rotateX = useMotionTemplate`${smoothY}deg`;
    const rotateY = useMotionTemplate`${smoothX}deg`;

    const handleMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();

        // Calculate center relative to card
        const x = clientX - left - width / 2;
        const y = clientY - top - height / 2;

        // Map to degrees (-10 to 10 for Y, -10 to 10 for X (inverted))
        // Reduced from *20 to *6 for a much more subtle, premium tilt
        mouseX.set((x / width) * 6);
        mouseY.set(-(y / height) * 6);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    const features = [
        "Unlimited AI style & wardrobe analyses",
        "Smart Wardrobe 3D digitization",
        "Shopping Inspector smart scanner",
        "Personalized Outfit Generator",
        "Priority AI processing power",
        "Exclusive Ad-free premium experience"
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
    };

    return (
        <section className="py-32 px-6 lg:px-24 bg-gradient-to-b from-background to-muted/30 flex flex-col items-center relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C3A05A] rounded-full blur-[150px] opacity-[0.1] pointer-events-none" />

            <SectionLabel
                title="Elite Membership"
                subtitle="Exclusive access to the ultimate AI styling ecosystem."
                centered
            />

            {/* Premium Toggle */}
            <div className="flex items-center gap-2 bg-[#1A110B] p-1.5 rounded-full mb-16 border border-[#2A1B12] shadow-xl z-10">
                <button
                    onClick={() => setIsAnnual(false)}
                    className={`px-8 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${!isAnnual ? "bg-[#322620] text-[#F8F4EE] shadow-md border border-[#4B3C34]" : "text-[#E8E2D9]/60 hover:text-[#C3A05A]"
                        }`}
                >
                    Weekly
                </button>
                <button
                    onClick={() => setIsAnnual(true)}
                    className={`px-8 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${isAnnual ? "bg-[#322620] text-[#F8F4EE] shadow-md border border-[#4B3C34]" : "text-[#E8E2D9]/60 hover:text-[#C3A05A]"
                        }`}
                >
                    Monthly <span className="ml-1 text-[#C3A05A] text-[10px] uppercase font-bold">-50%</span>
                </button>
            </div>

            {/* 3D Black Card Container */}
            <div
                className="perspective-[2000px] z-10 w-full max-w-lg"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                <motion.div
                    style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                    className="relative w-full rounded-3xl p-[1px] bg-gradient-to-b from-[#C3A05A]/40 via-[#2A1B12] to-[#110B07] shadow-2xl"
                >
                    {/* Inner Black Card */}
                    <div className="bg-gradient-to-br from-[#1E120A] to-[#0A0604] rounded-3xl p-10 md:p-12 relative overflow-hidden">

                        {/* Shimmer Effect overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#F8F4EE]/5 to-transparent -translate-x-full hover:animate-[shimmer_2s_infinite] pointer-events-none" />

                        {/* Elite Badge */}
                        <div className="flex justify-between items-start mb-10 w-full translate-z-[50px]">
                            <div className="px-4 py-1.5 rounded-full bg-[#1A110B] border border-[#C3A05A]/30 flex items-center gap-2">
                                <Star className="w-3.5 h-3.5 fill-[#C3A05A] text-[#C3A05A]" />
                                <span className="text-[#C3A05A] text-[10px] uppercase tracking-[0.2em] font-bold">Elite Tier</span>
                            </div>
                            <Sparkles className="text-[#4B3C34] w-8 h-8 opacity-50" />
                        </div>

                        {/* Price */}
                        <motion.div
                            key={isAnnual ? "annual" : "weekly"}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="mb-10 translate-z-[30px]"
                        >
                            <div className="flex items-baseline gap-2 mb-2">
                                <span className="text-5xl md:text-6xl font-heading font-bold text-[#F8F4EE] tracking-tight">
                                    ${isAnnual ? "9.99" : "4.99"}
                                </span>
                                <span className="text-[#E8E2D9]/50 font-body text-sm tracking-wide">
                                    /{isAnnual ? "month" : "week"}
                                </span>
                            </div>
                            <p className="text-[#C3A05A] text-sm font-medium tracking-wide opacity-80">Cancel anytime. Zero commitments.</p>
                        </motion.div>

                        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#322620] to-transparent mb-10" />

                        {/* Staggered Features */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="space-y-5 mb-12 translate-z-[20px]"
                        >
                            {features.map((feature, idx) => (
                                <motion.div key={idx} variants={itemVariants} className="flex items-center gap-4 group">
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1A110B] border border-[#322620] group-hover:border-[#C3A05A]/50 flex items-center justify-center transition-colors">
                                        <Check className="w-3.5 h-3.5 text-[#C3A05A]" />
                                    </div>
                                    <span className="text-[#E8E2D9]/80 group-hover:text-[#F8F4EE] transition-colors font-body text-sm md:text-base">{feature}</span>
                                </motion.div>
                            ))}
                        </motion.div>

                        <Button
                            className="w-full h-14 rounded-2xl bg-[#F8F4EE] hover:bg-[#C3A05A] text-[#0A0604] text-lg font-bold tracking-wide transition-all duration-300 translate-z-[40px] shadow-[0_10px_40px_-10px_rgba(248,244,238,0.3)] hover:shadow-[0_10px_40px_-10px_rgba(195,160,90,0.6)]"
                        >
                            Acquire Elite Status
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
