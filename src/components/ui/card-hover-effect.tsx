"use client";

// Aceternity UI – Card Hover Effect (https://ui.aceternity.com/components/card-hover-effect)
// Chỉnh: thẻ không phải link, có icon, màu sáng/tối theo thương hiệu.
import { type ReactNode, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

type Item = { title: string; description: string; icon: ReactNode };

export const HoverEffect = ({ items, className }: { items: Item[]; className?: string }) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div className={cn("grid grid-cols-2 lg:grid-cols-4", className)}>
            {items.map(({ title, description, icon }, idx) => (
                <div
                    key={title}
                    className="group relative block h-full w-full p-1 sm:p-2"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    <AnimatePresence>
                        {hoveredIndex === idx && (
                            <motion.span
                                className="absolute inset-0 block h-full w-full rounded-3xl bg-brand-100 dark:bg-brand-900/60"
                                layoutId="hoverBackground"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1, transition: { duration: 0.15 } }}
                                exit={{ opacity: 0, transition: { duration: 0.15, delay: 0.2 } }}
                            />
                        )}
                    </AnimatePresence>
                    <div className="relative z-20 h-full w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 group-hover:border-brand-300 sm:p-6 dark:border-white/[0.2] dark:bg-neutral-950 dark:group-hover:border-brand-700">
                        <span className="flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                            {icon}
                        </span>
                        <h3 className="mt-3 text-sm font-bold tracking-wide text-neutral-900 sm:mt-4 sm:text-base dark:text-zinc-100">{title}</h3>
                        <p className="mt-2 text-sm leading-relaxed tracking-wide text-neutral-600 dark:text-zinc-400">{description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};
