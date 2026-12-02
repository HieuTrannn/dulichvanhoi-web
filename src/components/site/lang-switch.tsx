"use client";

// Công tắc VN | EN ở góc phải header: giữ nguyên trang đang xem (VD /diem-den/da-lat ↔ /en/diem-den/da-lat).
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const LangSwitch = ({ label, className }: { label: string; className?: string }) => {
    const path = usePathname();
    const isEn = path === "/en" || path.startsWith("/en/");
    const viPath = isEn ? path.slice(3) || "/" : path;
    const enPath = isEn ? path : path === "/" ? "/en" : `/en${path}`;
    const options = [
        { code: "vi", text: "VN", href: viPath, active: !isEn },
        { code: "en", text: "EN", href: enPath, active: isEn },
    ];
    return (
        <div
            role="group"
            aria-label={label}
            className={cn("flex shrink-0 rounded-full bg-neutral-100 p-1 ring-1 ring-neutral-200 dark:bg-neutral-900 dark:ring-neutral-700", className)}
        >
            {options.map((o) => (
                <Link
                    key={o.code}
                    href={o.href}
                    hrefLang={o.code}
                    aria-current={o.active ? "true" : undefined}
                    className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-bold transition",
                        o.active ? "bg-brand-600 text-white shadow-sm" : "text-neutral-600 hover:text-brand-700 dark:text-neutral-300",
                    )}
                >
                    {o.text}
                </Link>
            ))}
        </div>
    );
};
