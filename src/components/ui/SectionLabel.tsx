import React from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';
import { RevealText } from '@/components/ui/RevealText';

interface SectionLabelProps extends HTMLMotionProps<"div"> {
    title: string;
    subtitle?: string;
    centered?: boolean;
}

export function SectionLabel({
    title,
    subtitle,
    centered = false,
    className,
    ...props
}: SectionLabelProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={cn("mb-16", centered && "text-center mx-auto max-w-2xl", className)}
            {...props}
        >
            <h2 className="text-4xl md:text-5xl font-heading mb-4 text-foreground">
                <RevealText text={title} />
            </h2>
            {subtitle && (
                <p className="text-lg text-muted-foreground font-body">
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
}
