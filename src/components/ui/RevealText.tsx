"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';

interface RevealTextProps extends React.ComponentPropsWithoutRef<"span"> {
    text: string;
    className?: string;
    delay?: number;
}

export function RevealText({ text, className = "", delay = 0 }: RevealTextProps) {
    // Split text into words
    const words = text.split(" ");

    const containerVariants: Variants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.05,
                delayChildren: delay,
            },
        },
    };

    const wordVariants: Variants = {
        hidden: {
            y: "120%",
            opacity: 0,
            rotateZ: 3,
        },
        visible: {
            y: "0%",
            opacity: 1,
            rotateZ: 0,
            transition: {
                type: "spring",
                damping: 20,
                stiffness: 100,
            },
        },
    };

    return (
        <span className={`${className} inline-flex flex-wrap overflow-hidden`}>
            <motion.span
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-10%" }}
                className="inline-flex flex-wrap overflow-hidden"
            >
                {words.map((word, wordIndex) => (
                    <span key={wordIndex} className="inline-block overflow-hidden mr-[0.25em]">
                        <motion.span
                            variants={wordVariants}
                            className="inline-block origin-bottom-left"
                            style={{ display: "inline-block", willChange: "transform, opacity" }}
                        >
                            {word}
                        </motion.span>
                    </span>
                ))}
            </motion.span>
        </span>
    );
}
