"use client";

// Aceternity UI – Input (https://ui.aceternity.com/components/signup-form), mở rộng thêm Select/Textarea cùng hiệu ứng.
import * as React from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { cn } from "@/lib/utils";

const GlowWrap = ({ children }: { children: React.ReactNode }) => {
    const radius = 100;
    const [visible, setVisible] = React.useState(false);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    return (
        <motion.div
            style={{
                background: useMotionTemplate`radial-gradient(${visible ? radius + "px" : "0px"} circle at ${mouseX}px ${mouseY}px, #0ec0c3, transparent 80%)`,
            }}
            onMouseMove={({ currentTarget, clientX, clientY }) => {
                const { left, top } = currentTarget.getBoundingClientRect();
                mouseX.set(clientX - left);
                mouseY.set(clientY - top);
            }}
            onMouseEnter={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
            className="group/input rounded-lg p-[2px] transition duration-300"
        >
            {children}
        </motion.div>
    );
};

const fieldClass =
    "shadow-input flex w-full rounded-md border-none bg-gray-50 px-3 py-2 text-base text-black transition duration-400 group-hover/input:shadow-none placeholder:text-neutral-400 focus-visible:ring-[2px] focus-visible:ring-brand-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-800 dark:text-white dark:shadow-[0px_0px_1px_1px_#404040] dark:placeholder:text-neutral-500 dark:[color-scheme:dark]";

export const Input = ({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
    <GlowWrap>
        <input className={cn(fieldClass, "h-11", className)} {...props} />
    </GlowWrap>
);

export const Textarea = ({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
    <GlowWrap>
        <textarea className={cn(fieldClass, "min-h-24", className)} {...props} />
    </GlowWrap>
);

export const Select = ({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) => (
    <GlowWrap>
        <select className={cn(fieldClass, "h-11", className)} {...props} />
    </GlowWrap>
);

export const Label = ({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) => (
    <label className={cn("text-sm leading-none font-medium text-black dark:text-white", className)} {...props} />
);
