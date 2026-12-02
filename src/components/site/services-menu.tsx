"use client";

// Menu "Dịch vụ" trên navbar. Bảng xổ xuống bám theo <header> (thẻ cha có position gần nhất) nên luôn rộng hết khung, kể cả trong hàng menu cuộn ngang trên điện thoại.
import { useEffect, useRef, useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { offeringIcons as icons } from "./offering-icons";

type Props = {
    label: string;
    heading: string;
    /** Link mỗi dịch vụ (tới form đặt xe theo ngôn ngữ). */
    href: string;
    offerings: readonly { icon: keyof typeof icons; title: string }[];
    className?: string;
};

export const ServicesMenu = ({ label, heading, href, offerings, className }: Props) => {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const close = (e: Event) => {
            if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("pointerdown", close);
        document.addEventListener("keydown", close);
        return () => {
            document.removeEventListener("pointerdown", close);
            document.removeEventListener("keydown", close);
        };
    }, [open]);

    return (
        <div ref={ref}>
            <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
                className={cn(
                    "inline-flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400",
                    open && "text-brand-600 dark:text-brand-400",
                    className,
                )}
            >
                {label}
                <IconChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
            </button>
            {open && (
                <div className="absolute inset-x-0 top-full z-50 border-b border-neutral-200 bg-white shadow-xl dark:border-neutral-800 dark:bg-neutral-950">
                    <div className="mx-auto max-w-7xl px-4 py-5 md:px-8">
                        <p className="text-sm font-bold tracking-wide text-neutral-900 uppercase dark:text-white">
                            {heading}
                            <span className="mt-1 block h-1 w-12 rounded-full bg-brand-500" />
                        </p>
                        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                            {offerings.map((o) => {
                                const Icon = icons[o.icon];
                                return (
                                    <li key={o.title}>
                                        <Link
                                            href={href}
                                            onClick={() => setOpen(false)}
                                            className="flex items-center gap-3 rounded-xl p-2 text-base font-semibold whitespace-normal text-neutral-800 transition hover:bg-brand-50 dark:text-neutral-100 dark:hover:bg-neutral-900"
                                        >
                                            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                                                <Icon className="size-5" aria-hidden="true" />
                                            </span>
                                            {o.title}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};
