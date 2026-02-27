"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PageWrapper({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // 2 seconds loading duration for dramatic effect
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    const text = "THE STYLIST.";
    const letters = text.split("");

    return (
        <>
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        key="preloader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                        className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0d0705]"
                    >
                        <div className="font-heading tracking-[0.2em] text-[#C3A05A] text-2xl md:text-3xl flex">
                            {letters.map((char, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                                    transition={{ duration: 0.8, delay: index * 0.08 + 0.2 }}
                                    className={index < 4 ? "font-bold text-[#E8E2D9]" : "font-light"}
                                >
                                    {char === " " ? "\u00A0" : char}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: isLoading ? 120 : 0, opacity: isLoading ? 0 : 1 }}
                transition={{ type: "spring", damping: 30, stiffness: 80, mass: 1, delay: isLoading ? 0 : 0.4 }}
                className="w-full flex flex-col min-h-screen relative"
            >
                {children}
            </motion.div>
        </>
    );
}
