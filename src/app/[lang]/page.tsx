import { IconArrowRight, IconCar, IconClock24, IconCoin, IconMapPin, IconMessageCircle, IconPhone, IconUserCheck, IconWorld } from "@tabler/icons-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "@/components/site/booking-form";
import { CarSlider } from "@/components/site/car-slider";
import { QuickContact } from "@/components/site/contact";
import { DestinationsGrid } from "@/components/site/destinations-grid";
import { LocationMap } from "@/components/site/location-map";
import { offeringIcons } from "@/components/site/offering-icons";
import { ServiceMap } from "@/components/site/service-map";
import { CarStrip } from "@/components/site/site-chrome";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { HeroHighlight, Highlight } from "@/components/ui/hero-highlight";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { Skeleton } from "@/components/ui/skeleton";
import { cars as viCars } from "@/data/site";
import { fmt } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
    const { href } = await getI18n();
    return { alternates: { canonical: href("/"), languages: { vi: "/", en: "/en", "x-default": "/" } } };
}

const serviceIcons = {
    car: <IconCar className="size-6" aria-hidden="true" />,
    driver: <IconUserCheck className="size-6" aria-hidden="true" />,
    price: <IconCoin className="size-6" aria-hidden="true" />,
    clock: <IconClock24 className="size-6" aria-hidden="true" />,
};

const heroBtn =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 font-semibold whitespace-nowrap text-white shadow-md transition hover:brightness-110 active:scale-[0.98] sm:py-3";

const SectionTitle = ({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) => (
    <div className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
        <p className="text-sm font-semibold tracking-wide text-brand-600 uppercase dark:text-brand-400">{eyebrow}</p>
        <h2 className="mt-2 text-[1.75rem] leading-tight font-bold text-neutral-900 md:text-4xl dark:text-white">{title}</h2>
        {text && <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">{text}</p>}
    </div>
);

export default async function HomePage() {
    const { lang, t, site, cars, offerings, services, areas, destinations, reviews, href } = await getI18n();
    const s = t.sections;
    // Giá trị gửi đi luôn là tên xe tiếng Việt để tin Zalo / Google Sheet thống nhất.
    const formCars = cars.map((c, i) => ({ slug: c.slug, value: viCars[i].name, label: `${c.name} (${c.color})` }));

    return (
        <>
            {/* Banner */}
            <HeroHighlight containerClassName="overflow-hidden" className="w-full">
                <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 md:px-8 md:py-16 lg:grid-cols-2 lg:py-24">
                    <div>
                        <p className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 ring-1 ring-brand-200 dark:bg-brand-950 dark:text-brand-300 dark:ring-brand-800">
                            {t.hero.badge}
                        </p>
                        <h1 className="mt-4 text-4xl leading-tight font-bold text-neutral-900 sm:text-5xl xl:text-6xl dark:text-white">
                            {t.hero.titleLead} <Highlight className="text-neutral-900 dark:text-white">{t.hero.titleHighlight}</Highlight>
                        </h1>
                        <p className="mt-5 max-w-xl text-lg text-neutral-600 md:text-xl dark:text-neutral-300">{site.tagline}</p>
                        <ul aria-label={t.nav.ourServices} className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                            {offerings.map((o, i) => {
                                const Icon = offeringIcons[o.icon];
                                return (
                                    <li
                                        key={o.title}
                                        // Dòng đầu (dải số chỗ) dài nên chiếm trọn 2 cột cho nằm một hàng.
                                        className={cn(
                                            "flex items-center gap-3 text-lg font-semibold text-neutral-800 dark:text-neutral-100",
                                            i === 0 && "sm:col-span-2",
                                        )}
                                    >
                                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm">
                                            <Icon className="size-5" aria-hidden="true" />
                                        </span>
                                        {o.title}
                                    </li>
                                );
                            })}
                        </ul>
                        {/* Điện thoại: nút chính + Zalo full hàng, 2 số gọi chia đôi; từ sm: lưới 2x2 */}
                        <div className="mt-8 grid max-w-lg grid-cols-2 gap-3">
                            <Link
                                href="#dat-xe"
                                className="col-span-2 inline-flex items-center justify-center gap-3 rounded-xl bg-brand-600 px-6 py-3.5 text-lg font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-700 active:scale-[0.98] sm:col-span-1 sm:px-5 sm:py-3 sm:text-base"
                            >
                                {t.actions.bookNow} <IconArrowRight className="size-6" aria-hidden="true" />
                            </Link>
                            <a
                                href={site.zalo}
                                target="_blank"
                                rel="noopener"
                                className={cn(heroBtn, "col-span-2 bg-[#0068FF] shadow-blue-500/30 sm:col-span-1")}
                            >
                                <IconMessageCircle className="size-5" aria-hidden="true" /> {t.actions.zalo}
                            </a>
                            {site.phones.map((p) => (
                                <a
                                    key={p.tel}
                                    href={`tel:${p.tel}`}
                                    aria-label={fmt(t.actions.call, { phone: p.display })}
                                    className={cn(heroBtn, "bg-green-600 shadow-green-600/30")}
                                >
                                    <IconPhone className="size-5" aria-hidden="true" />
                                    {p.display}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5 lg:aspect-[4/5] lg:max-w-md dark:ring-white/10">
                        <Skeleton className="absolute inset-0 rounded-none" />
                        <Image
                            src={site.heroImage}
                            alt={t.hero.imageAlt}
                            fill
                            priority
                            sizes="(min-width: 1024px) 448px, (min-width: 640px) 576px, 100vw"
                            className="object-cover object-[50%_65%]"
                        />
                    </div>
                </div>
            </HeroHighlight>

            <CarStrip />

            {/* Trưng bày xe */}
            <section id="xe" className="overflow-hidden py-12 md:py-24">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionTitle eyebrow={s.fleet.eyebrow} title={s.fleet.title} text={s.fleet.text} />
                    <CarSlider cars={cars} t={t.slider} detailBase={href("/xe/")} />
                </div>
            </section>

            {/* Form liên hệ: đặt ngay dưới Đội xe để khách (nhất là người lớn tuổi) không phải cuộn xa */}
            <section id="dat-xe" className="bg-gradient-to-br from-brand-900 to-brand-950 py-12 md:py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-8 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <p className="text-sm font-semibold tracking-[0.2em] text-brand-300 uppercase">{s.contact.eyebrow}</p>
                        <h2 className="mt-3 text-[1.75rem] leading-tight font-bold text-white md:text-[2.5rem]">{s.contact.title}</h2>
                        <p className="mt-3 text-lg text-white/80">{s.contact.text}</p>
                        <ol className="mt-6 space-y-4">
                            {s.contact.steps.map((step, i) => (
                                <li key={step} className="flex items-center gap-3 font-medium text-white">
                                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-brand-300 ring-2 ring-brand-400">
                                        {i + 1}
                                    </span>
                                    {step}
                                </li>
                            ))}
                        </ol>
                        <QuickContact className="mt-8" />
                    </div>
                    <div className="rounded-3xl bg-white p-5 shadow-2xl md:p-8 lg:col-span-3 dark:bg-neutral-950">
                        <BookingForm t={t.form} cars={formCars} lang={lang} />
                    </div>
                </div>
            </section>

            {/* Giới thiệu dịch vụ */}
            <section id="dich-vu" className="bg-neutral-50 py-12 md:py-24 dark:bg-neutral-900/40">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionTitle eyebrow={s.why.eyebrow} title={s.why.title} />
                    <HoverEffect items={services.map((x) => ({ title: x.title, description: x.text, icon: serviceIcons[x.icon] }))} />
                </div>
            </section>

            {/* Khu vực phục vụ */}
            <section id="khu-vuc" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:px-8 md:py-24 lg:grid-cols-2 lg:gap-16">
                <div>
                    <p className="text-sm font-semibold tracking-[0.2em] text-brand-600 uppercase dark:text-brand-400">{s.area.eyebrow}</p>
                    <h2 className="mt-3 text-[1.75rem] leading-tight font-bold text-neutral-900 md:text-[2.5rem] dark:text-white">{s.area.title}</h2>
                    <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">{s.area.text}</p>
                    <ul className="mt-6 space-y-3">
                        {areas.map((a, i) => {
                            const Icon = i === 2 ? IconWorld : IconMapPin;
                            return (
                                <li
                                    key={a.title}
                                    className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_4px_20px_-6px_rgb(0_0_0/0.12)] ring-1 ring-neutral-100 md:p-5 dark:bg-neutral-900 dark:ring-neutral-800"
                                >
                                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                                        <Icon className="size-5" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white">{a.title}</h3>
                                        <p className="text-sm text-neutral-600 md:text-base dark:text-neutral-400">{a.text}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <ServiceMap />
            </section>

            {/* Điểm du lịch */}
            <section id="diem-den" className="bg-neutral-50 py-12 md:py-24 dark:bg-neutral-900/40">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionTitle eyebrow={s.destinations.eyebrow} title={s.destinations.title} text={s.destinations.text} />
                    <DestinationsGrid
                        cards={destinations.map((d) => ({
                            title: d.name,
                            subtitle: d.distance.split(",")[0],
                            src: d.image,
                            href: href(`/diem-den/${d.slug}`),
                            alt: fmt(t.destinationsGrid.alt, { name: d.name }),
                        }))}
                        t={t.destinationsGrid}
                    />
                </div>
            </section>

            {/* Đánh giá */}
            <section id="danh-gia" className="py-12 md:py-24">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionTitle eyebrow={s.reviews.eyebrow} title={s.reviews.title} />
                    <InfiniteMovingCards items={reviews} starsLabel={s.reviews.stars} />
                </div>
            </section>

            {/* Địa chỉ Google Maps + nút đánh giá */}
            <LocationMap />
        </>
    );
}
