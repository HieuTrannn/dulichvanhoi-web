"use client";

// Aceternity UI – Hero Highlight (https://ui.aceternity.com/components/hero-highlight), đổi màu theo thương hiệu.
import React from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { cn } from "@/lib/utils";

const dot = (fill: string) =>
    `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16' fill='none'%3E%3Ccircle fill='${fill}' cx='10' cy='10' r='2.5'%3E%3C/circle%3E%3C/svg%3E")`;

export const HeroHighlight = ({ children, className, containerClassName }: { children: React.ReactNode; className?: string; containerClassName?: string }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const mask = useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`;

    return (
        <div
            className={cn("group relative flex w-full items-center justify-center bg-white dark:bg-black", containerClassName)}
            onMouseMove={({ currentTarget, clientX, clientY }) => {
                const { left, top } = currentTarget.getBoundingClientRect();
                mouseX.set(clientX - left);
                mouseY.set(clientY - top);
            }}
        >
            <div className="pointer-events-none absolute inset-0 dark:hidden" style={{ backgroundImage: dot("%23d4d4d4") }} />
            <div className="pointer-events-none absolute inset-0 hidden dark:block" style={{ backgroundImage: dot("%23404040") }} />
            <motion.div
                className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 dark:hidden"
                style={{ backgroundImage: dot("%230ec0c3"), WebkitMaskImage: mask, maskImage: mask }}
            />
            <motion.div
                className="pointer-events-none absolute inset-0 hidden opacity-0 transition duration-300 group-hover:opacity-100 dark:block"
                style={{ backgroundImage: dot("%2322d6da"), WebkitMaskImage: mask, maskImage: mask }}
            />
            <div className={cn("relative z-20", className)}>{children}</div>
        </div>
    );
};

export const Highlight = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <motion.span
        initial={{ backgroundSize: "0% 100%" }}
        animate={{ backgroundSize: "100% 100%" }}
        transition={{ duration: 2, ease: "linear", delay: 0.5 }}
        style={{ backgroundRepeat: "no-repeat", backgroundPosition: "left center", display: "inline" }}
        className={cn(
            "relative inline-block rounded-lg bg-gradient-to-r from-brand-200 to-brand-300 px-1 pb-1 dark:from-brand-600 dark:to-brand-500",
            className,
        )}
    >
        {children}
    </motion.span>
);
