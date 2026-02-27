"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AccordionItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
    index: number;
}

function AccordionItem({ question, answer, isOpen, onClick, index }: AccordionItemProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className={cn(
                "group mb-4 overflow-hidden rounded-2xl border transition-all duration-500",
                isOpen
                    ? "border-accent/30 bg-background shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)]"
                    : "border-transparent bg-transparent hover:bg-black/5 hover:dark:bg-white/5"
            )}
        >
            <button
                className="flex w-full items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                onClick={onClick}
                aria-expanded={isOpen}
            >
                <span className={cn(
                    "font-heading text-xl md:text-2xl transition-colors duration-300",
                    isOpen ? "text-accent" : "text-foreground"
                )}>
                    {question}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                        isOpen ? "border-accent text-accent bg-accent/10" : "border-border text-muted-foreground group-hover:border-foreground group-hover:text-foreground"
                    )}
                >
                    <Plus className="h-5 w-5" />
                </motion.div>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="px-6 pb-6 pt-0 text-muted-foreground font-body text-lg leading-relaxed md:pr-12">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

interface AccordionProps {
    items: { question: string; answer: string }[];
    className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(0); // Open the first one by default for engagement

    const toggleItem = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className={cn("w-full max-w-3xl mx-auto", className)}>
            {items.map((item, index) => (
                <AccordionItem
                    key={index}
                    index={index}
                    question={item.question}
                    answer={item.answer}
                    isOpen={openIndex === index}
                    onClick={() => toggleItem(index)}
                />
            ))}
        </div>
    );
}
