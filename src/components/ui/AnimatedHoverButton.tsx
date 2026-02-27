"use client";

import React, { useRef, useState } from "react";
import { HTMLMotionProps, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedHoverButtonProps extends HTMLMotionProps<"button"> {
    children: React.ReactNode;
    glowColor?: string;
    containerClassName?: string;
}

export function AnimatedHoverButton({
    children,
    glowColor = "rgba(195, 160, 90, 0.4)", // Default to accent color
    containerClassName,
    className,
    ...props
}: AnimatedHoverButtonProps) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [hover, setHover] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!buttonRef.current) return;
        const rect = buttonRef.current.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <motion.button
            ref={buttonRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "relative overflow-hidden rounded-2xl transition-colors duration-300",
                className
            )}
            {...props}
        >
            {/* The cursor-following glow */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300"
                animate={{
                    opacity: hover ? 1 : 0,
                    background: `radial-gradient(120px circle at ${mousePosition.x}px ${mousePosition.y}px, ${glowColor}, transparent 40%)`,
                }}
            />
            {/* Inner Content Wrapper to stay above the glow */}
            <div className={cn("relative z-10 flex h-full w-full items-center justify-center", containerClassName)}>
                {children}
            </div>
        </motion.button>
    );
}
