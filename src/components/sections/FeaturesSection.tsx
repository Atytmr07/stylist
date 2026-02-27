"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Shirt, Tag, BookOpen } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

const features = [
    {
        icon: <Camera className="h-8 w-8 text-accent" />,
        title: "AI Style Analysis",
        description: "Upload your outfit, get an honest AI score out of 10 with detailed feedback."
    },
    {
        icon: <Shirt className="h-8 w-8 text-accent" />,
        title: "Smart Wardrobe",
        description: "Digitize your closet, get AI-powered outfit combinations."
    },
    {
        icon: <Tag className="h-8 w-8 text-accent" />,
        title: "Shopping Inspector",
        description: "Scan fabric tags to detect cheap materials before buying."
    },
    {
        icon: <BookOpen className="h-8 w-8 text-accent" />,
        title: "Style Journal",
        description: "Save your best looks, track your style evolution."
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: 'spring' as const, stiffness: 50, damping: 15 }
    }
};

export function FeaturesSection() {
    return (
        <section className="py-24 px-6 lg:px-24 relative z-10">
            <SectionLabel
                title="Unleash Your Wardrobe"
                subtitle="The ultimate tools for a modern gentleman's aesthetic."
                centered
            />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-transparent border-none overflow-visible"
            >
                {features.map((feature, idx) => (
                    <Card
                        key={idx}
                        variants={itemVariants}
                        className="group hover:border-accent/40 transition-colors duration-300"
                        glass
                        tilt
                    >
                        <CardHeader>
                            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-heading text-foreground">{feature.title}</h3>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground font-body">
                                {feature.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </motion.div>
        </section>
    );
}
