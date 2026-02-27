import React, { useRef } from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface CardProps extends HTMLMotionProps<"div"> {
    glass?: boolean;
    tilt?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, glass = false, tilt = false, ...props }, ref) => {
        const x = useMotionValue(0);
        const y = useMotionValue(0);

        const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
        const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

        const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
        const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

        const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
            if (!tilt) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const width = rect.width;
            const height = rect.height;
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            const xPct = mouseX / width - 0.5;
            const yPct = mouseY / height - 0.5;
            x.set(xPct);
            y.set(yPct);
        };

        const handleMouseLeave = () => {
            if (!tilt) return;
            x.set(0);
            y.set(0);
        };

        return (
            <motion.div
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={tilt ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
                className={cn(
                    "rounded-xl border bg-muted/30 text-foreground overflow-hidden",
                    glass ? "glass" : "border-border",
                    className
                )}
                {...props}
            />
        );
    }
);
Card.displayName = "Card";

export function CardContent({
    className,
    children,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn("p-6 pt-0", className)} {...props}>
            {children}
        </div>
    );
}

export function CardHeader({
    className,
    children,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props}>
            {children}
        </div>
    );
}
