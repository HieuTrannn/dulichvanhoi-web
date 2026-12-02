"use client";

// Carousel 3D: card giữa nổi, 2 card bên xoay 3D, mờ dần. Vòng lặp, tự chuyển sang phải mỗi 5 giây; vuốt / nút / chấm / bấm card bên.
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { IconChevronLeft, IconChevronRight, IconUsers } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import type { Car } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries/vi";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 5000;

const navBtn =
    "flex size-12 items-center justify-center rounded-full bg-white text-neutral-800 shadow-md ring-1 ring-neutral-200 transition hover:bg-brand-50 active:scale-95 dark:bg-neutral-900 dark:text-white dark:ring-neutral-700";

/** Chọn sẵn xe trong form đặt xe (theo slug, vì tên xe đổi theo ngôn ngữ); thẻ <a href="#dat-xe"> tự cuộn xuống form. */
const preselect = (slug: string) => {
    const option = document.querySelector<HTMLOptionElement>(`#car option[data-slug="${slug}"]`);
    if (option) option.selected = true;
};

/** `detailBase`: đường dẫn trang chi tiết xe theo ngôn ngữ, VD "/xe/" hoặc "/en/xe/". */
export function CarSlider({ cars, t, detailBase }: { cars: Car[]; t: Dictionary["slider"]; detailBase: string }) {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const startX = useRef<number | null>(null);
    const n = cars.length;
    const go = (dir: number) => setActive((a) => (a + dir + n) % n);

    // Tự chuyển: đếm lại 5 giây sau mỗi lần đổi xe (kể cả khi khách tự bấm).
    useEffect(() => {
        if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const t = setTimeout(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
        return () => clearTimeout(t);
    }, [active, paused, n]);

    const onPointerDown = (e: PointerEvent) => (startX.current = e.clientX);
    const onPointerUp = (e: PointerEvent) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    };

    return (
        <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            <div
                role="region"
                aria-roledescription="carousel"
                aria-label={t.region}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (startX.current = null)}
                onKeyDown={(e) => (e.key === "ArrowLeft" ? go(-1) : e.key === "ArrowRight" ? go(1) : null)}
                className="relative grid touch-pan-y select-none [--spread:58%] [perspective:1200px] sm:[--spread:75%] md:[--spread:88%] lg:[--spread:95%] [&>*]:[grid-area:1/1]"
            >
                {cars.map((car, i) => {
                    // Khoảng cách ngắn nhất tới card đang chọn (vòng lặp): -1 trái, 0 giữa, 1 phải.
                    let offset = (i - active + n) % n;
                    if (offset > n / 2) offset -= n;
                    const isActive = offset === 0;
                    const visible = Math.abs(offset) <= 1;

                    return (
                        <article
                            key={car.slug}
                            aria-hidden={!isActive}
                            inert={!isActive}
                            className={cn(
                                "relative mx-auto w-[78%] max-w-sm transition-all duration-500 ease-out sm:w-[60%]",
                                !visible && "pointer-events-none opacity-0",
                                visible && !isActive && "opacity-50 brightness-75",
                            )}
                            style={{
                                transform: `translateX(calc(var(--spread) * ${offset})) rotateY(${offset * -35}deg) scale(${isActive ? 1 : 0.82})`,
                                zIndex: isActive ? 30 : 20 - Math.abs(offset),
                            }}
                        >
                            <div
                                className={cn(
                                    "relative flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-shadow duration-500 dark:border-neutral-800 dark:bg-neutral-900",
                                    isActive ? "shadow-2xl" : "shadow-md",
                                )}
                            >
                                <div className="relative aspect-[4/3]">
                                    <Skeleton className="absolute inset-0 rounded-none" />
                                    <Image
                                        src={car.image}
                                        alt={`${car.name} – ${car.color}`}
                                        fill
                                        draggable={false}
                                        sizes="(min-width: 640px) 384px, 78vw"
                                        className="object-cover"
                                        style={{ objectPosition: car.imagePosition }}
                                    />
                                </div>
                                <div className="flex flex-1 flex-col p-5">
                                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white">{car.name}</h3>
                                    <p className="mt-1 flex items-center gap-3 text-sm text-neutral-500 dark:text-neutral-400">
                                        <span className="inline-flex items-center gap-1">
                                            <IconUsers className="size-4" aria-hidden="true" /> {car.seats} {t.seats}
                                        </span>
                                        <span>
                                            {t.color} {car.color.toLowerCase()}
                                        </span>
                                    </p>
                                    <ul className="mt-3 flex-1 space-y-1.5 text-sm text-neutral-700 sm:text-base dark:text-neutral-300">
                                        {car.specs.map((s) => (
                                            <li key={s}>✓ {s}</li>
                                        ))}
                                    </ul>
                                    <div className="mt-5 grid grid-cols-2 gap-2">
                                        <Link
                                            href={detailBase + car.slug}
                                            className="rounded-xl px-3 py-3.5 text-center font-semibold text-brand-700 ring-1 ring-brand-300 transition hover:bg-brand-50 active:scale-[0.98] dark:text-brand-300 dark:ring-brand-700 dark:hover:bg-neutral-800"
                                        >
                                            {t.details}
                                        </Link>
                                        <a
                                            href="#dat-xe"
                                            onClick={() => preselect(car.slug)}
                                            className="rounded-xl bg-brand-600 px-3 py-3.5 text-center font-semibold text-white transition hover:bg-brand-700 active:scale-[0.98]"
                                        >
                                            {t.book}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </article>
                    );
                })}
                {cars.map((car, i) => {
                    let offset = (i - active + n) % n;
                    if (offset > n / 2) offset -= n;
                    if (Math.abs(offset) !== 1) return null;
                    return (
                        <button
                            key={`pick-${car.slug}`}
                            type="button"
                            onClick={() => setActive(i)}
                            aria-label={`${t.show} ${car.name}`}
                            className={cn("z-40 h-full w-[18%] self-stretch", offset < 0 ? "justify-self-start" : "justify-self-end")}
                        />
                    );
                })}
            </div>

            <div className="mt-8 flex items-center justify-center gap-5">
                <button type="button" onClick={() => go(-1)} aria-label={t.prev} className={navBtn}>
                    <IconChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <div className="flex gap-2">
                    {cars.map((car, i) => (
                        <button
                            key={car.slug}
                            type="button"
                            onClick={() => setActive(i)}
                            aria-label={`${t.show} ${car.name}`}
                            aria-current={i === active}
                            className={cn(
                                "h-2.5 rounded-full transition-all duration-300",
                                i === active ? "w-8 bg-brand-500" : "w-2.5 bg-neutral-300 hover:bg-neutral-400 dark:bg-neutral-700",
                            )}
                        />
                    ))}
                </div>
                <button type="button" onClick={() => go(1)} aria-label={t.next} className={navBtn}>
                    <IconChevronRight className="size-6" aria-hidden="true" />
                </button>
            </div>
            <p className="sr-only" aria-live={paused ? "polite" : "off"}>
                {t.viewing} {cars[active].name}
            </p>
        </div>
    );
}
