"use client";

// Aceternity UI – Infinite Moving Cards (https://ui.aceternity.com/components/infinite-moving-cards)
// Chỉnh: thêm 5 sao, tên đậm, địa chỉ nhạt, tuyến đón/đến; bản sao để cuộn vô hạn được ẩn với trình đọc màn hình.
import React, { useEffect, useRef, useState } from "react";
import { IconMapPin, IconStarFilled } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

type Review = { quote: string; name: string; location: string; route: string };

export const InfiniteMovingCards = ({
    items,
    direction = "left",
    speed = "slow",
    pauseOnHover = true,
    starsLabel,
    className,
}: {
    items: Review[];
    starsLabel: string;
    direction?: "left" | "right";
    speed?: "fast" | "normal" | "slow";
    pauseOnHover?: boolean;
    className?: string;
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollerRef = useRef<HTMLUListElement>(null);
    const [start, setStart] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        const scroller = scrollerRef.current;
        if (!container || !scroller || scroller.dataset.cloned) return;
        Array.from(scroller.children).forEach((item) => {
            const clone = item.cloneNode(true) as HTMLElement;
            clone.setAttribute("aria-hidden", "true");
            scroller.appendChild(clone);
        });
        scroller.dataset.cloned = "1";
        container.style.setProperty("--animation-direction", direction === "left" ? "forwards" : "reverse");
        container.style.setProperty("--animation-duration", { fast: "20s", normal: "40s", slow: "80s" }[speed]);
        setStart(true);
    }, [direction, speed]);

    return (
        <div
            ref={containerRef}
            className={cn(
                "scroller relative z-20 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
                className,
            )}
        >
            <ul
                ref={scrollerRef}
                className={cn(
                    "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4",
                    start && "animate-scroll",
                    pauseOnHover && "hover:[animation-play-state:paused]",
                )}
            >
                {items.map((item) => (
                    <li
                        key={item.name}
                        className="relative w-[300px] max-w-full shrink-0 rounded-2xl border border-b-0 border-zinc-200 bg-[linear-gradient(180deg,#fafafa,#f5f5f5)] px-6 py-6 md:w-[420px] md:px-8 dark:border-zinc-700 dark:bg-[linear-gradient(180deg,#27272a,#18181b)]"
                    >
                        <figure>
                            <div className="flex gap-0.5 text-amber-400" role="img" aria-label={starsLabel}>
                                {Array.from({ length: 5 }, (_, i) => (
                                    <IconStarFilled key={i} className="size-4" aria-hidden="true" />
                                ))}
                            </div>
                            <blockquote className="mt-3 text-sm leading-[1.6] text-neutral-800 md:text-base dark:text-gray-100">“{item.quote}”</blockquote>
                            <figcaption className="mt-5">
                                <p>
                                    <span className="font-bold text-neutral-900 dark:text-white">{item.name}</span>
                                    <span className="text-neutral-400 dark:text-neutral-500"> – {item.location}</span>
                                </p>
                                <p className="mt-1 flex items-center gap-1 text-sm text-brand-700 dark:text-brand-400">
                                    <IconMapPin className="size-4 shrink-0" aria-hidden="true" />
                                    {item.route}
                                </p>
                            </figcaption>
                        </figure>
                    </li>
                ))}
            </ul>
        </div>
    );
};
