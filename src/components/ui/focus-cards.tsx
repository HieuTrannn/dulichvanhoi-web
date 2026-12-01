// Aceternity UI – Focus Cards (https://ui.aceternity.com/components/focus-cards)
// Chỉnh: bỏ hiệu ứng làm mờ card khác; card được rê chuột phóng to nhẹ, chạm trên điện thoại thì nhún nhẹ.
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Skeleton } from "./skeleton";

export type FocusCard = { title: string; subtitle?: string; src: string; href: string };

export function FocusCards({ cards, className }: { cards: FocusCard[]; className?: string }) {
    return (
        <div className={cn("grid w-full grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:grid-cols-4", className)}>
            {cards.map((card) => (
                <Link
                    key={card.href}
                    href={card.href}
                    className="relative block h-52 w-full overflow-hidden rounded-xl bg-gray-100 shadow-sm transition duration-300 ease-out hover:z-10 hover:scale-[1.04] hover:shadow-2xl active:scale-[0.98] sm:h-72 lg:h-80 dark:bg-neutral-900"
                >
                    <Skeleton className="absolute inset-0 rounded-none" />
                    <Image src={card.src} alt={`Thuê xe đi ${card.title}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-black/20 to-transparent px-3 py-4 sm:px-4 sm:py-5">
                        <div>
                            <h3 className="text-base font-semibold text-white sm:text-lg md:text-2xl">{card.title}</h3>
                            {card.subtitle && <p className="mt-0.5 text-xs text-white/80 md:text-sm">{card.subtitle}</p>}
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}
