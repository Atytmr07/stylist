"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={cn(
                    "inline-flex items-center justify-center rounded-none font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50",
                    {
                        'bg-accent text-accent-foreground hover:bg-accent/90 shadow-md': variant === 'primary',
                        'bg-primary text-primary-foreground hover:bg-primary/90': variant === 'secondary',
                        'border border-accent text-accent hover:bg-accent/10': variant === 'outline',
                        'hover:bg-accent/10 hover:text-accent': variant === 'ghost',
                        'h-9 px-4 text-xs': size === 'sm',
                        'h-11 px-8 text-sm': size === 'md',
                        'h-14 px-10 text-base': size === 'lg',
                    },
                    className
                )}
                {...props}
            >
                {children}
            </motion.button>
        );
    }
);

Button.displayName = "Button";
