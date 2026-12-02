import { IconArrowRight, IconCar, IconClock24, IconCoin, IconMapPin, IconMessageCircle, IconPhone, IconUserCheck, IconWorld } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "@/components/site/booking-form";
import { CarSlider } from "@/components/site/car-slider";
import { QuickContact } from "@/components/site/contact";
import { DestinationsGrid } from "@/components/site/destinations-grid";
import { offeringIcons } from "@/components/site/offering-icons";
import { ServiceMap } from "@/components/site/service-map";
import { CarStrip } from "@/components/site/site-chrome";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { HeroHighlight, Highlight } from "@/components/ui/hero-highlight";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { Skeleton } from "@/components/ui/skeleton";
import { areas, cars, destinations, offerings, reviews, services, site } from "@/data/site";
import { cn } from "@/lib/utils";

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

export default function HomePage() {
    return (
        <>
            {/* Banner */}
            <HeroHighlight containerClassName="overflow-hidden" className="w-full">
                <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 md:px-8 md:py-16 lg:grid-cols-2 lg:py-24">
                    <div>
                        <p className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 ring-1 ring-brand-200 dark:bg-brand-950 dark:text-brand-300 dark:ring-brand-800">
                            Đồng Nai · TP.HCM · Toàn quốc
                        </p>
                        <h1 className="mt-4 text-4xl leading-tight font-bold text-neutral-900 sm:text-5xl xl:text-6xl dark:text-white">
                            Dịch Vụ Xe Du Lịch <Highlight className="text-neutral-900 dark:text-white">Văn Hồi</Highlight>
                        </h1>
                        <p className="mt-5 max-w-xl text-lg text-neutral-600 md:text-xl dark:text-neutral-300">{site.tagline}</p>
                        <ul aria-label="Dịch vụ của chúng tôi" className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                            {offerings.map((o) => {
                                const Icon = offeringIcons[o.icon];
                                return (
                                    <li key={o.title} className="flex items-center gap-3 text-lg font-semibold text-neutral-800 dark:text-neutral-100">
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
                                Đặt xe ngay <IconArrowRight className="size-6" aria-hidden="true" />
                            </Link>
                            <a
                                href={site.zalo}
                                target="_blank"
                                rel="noopener"
                                className={cn(heroBtn, "col-span-2 bg-[#0068FF] shadow-blue-500/30 sm:col-span-1")}
                            >
                                <IconMessageCircle className="size-5" aria-hidden="true" /> Nhắn Zalo
                            </a>
                            {site.phones.map((p) => (
                                <a
                                    key={p.tel}
                                    href={`tel:${p.tel}`}
                                    aria-label={`Gọi ${p.display}`}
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
                            alt="Xe Ford Transit trắng của Du lịch Văn Hồi"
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
                    <SectionTitle
                        eyebrow="Đội xe"
                        title="Xe đời mới – hình ảnh thật"
                        text="Vuốt hoặc bấm nút để xem xe. Chọn xe phù hợp với số người và hành trình của bạn."
                    />
                    <CarSlider cars={cars} />
                </div>
            </section>

            {/* Giới thiệu dịch vụ */}
            <section id="dich-vu" className="bg-neutral-50 py-12 md:py-24 dark:bg-neutral-900/40">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionTitle eyebrow="Vì sao chọn chúng tôi" title="Dịch vụ tận tâm, an toàn" />
                    <HoverEffect items={services.map((s) => ({ title: s.title, description: s.text, icon: serviceIcons[s.icon] }))} />
                </div>
            </section>

            {/* Khu vực phục vụ */}
            <section id="khu-vuc" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:px-8 md:py-24 lg:grid-cols-2 lg:gap-16">
                <div>
                    <p className="text-sm font-semibold tracking-[0.2em] text-brand-600 uppercase dark:text-brand-400">— Khu vực phục vụ</p>
                    <h2 className="mt-3 text-[1.75rem] leading-tight font-bold text-neutral-900 md:text-[2.5rem] dark:text-white">
                        Xuất phát từ Đồng Nai, đi khắp mọi miền
                    </h2>
                    <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
                        Đón khách tận nơi tại Đồng Nai và TP.HCM, nhận chạy hợp đồng đi các tỉnh thành trên cả nước.
                    </p>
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
                    <SectionTitle eyebrow="Điểm đến" title="Các điểm du lịch khách chọn nhiều nhất" text="Bấm vào từng điểm để xem chi tiết hành trình." />
                    <DestinationsGrid destinations={destinations} />
                </div>
            </section>

            {/* Đánh giá */}
            <section id="danh-gia" className="py-12 md:py-24">
                <div className="mx-auto max-w-7xl px-4 md:px-8">
                    <SectionTitle eyebrow="Đánh giá" title="Khách hàng nói gì về chúng tôi" />
                    <InfiniteMovingCards items={reviews} />
                </div>
            </section>

            {/* Form liên hệ */}
            <section id="dat-xe" className="bg-gradient-to-br from-brand-900 to-brand-950 py-12 md:py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-8 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <p className="text-sm font-semibold tracking-[0.2em] text-brand-300 uppercase">— Liên hệ tư vấn</p>
                        <h2 className="mt-3 text-[1.75rem] leading-tight font-bold text-white md:text-[2.5rem]">Để lại thông tin, Văn Hồi gọi lại báo giá</h2>
                        <p className="mt-3 text-lg text-white/80">Chỉ cần tên và số điện thoại, phần còn lại nhân viên sẽ hỏi giúp bạn.</p>
                        <ol className="mt-6 space-y-4">
                            {[
                                "Điền thông tin chuyến đi vào form bên cạnh.",
                                "Văn Hồi nhận yêu cầu ngay qua Zalo.",
                                "Nhân viên gọi lại tư vấn xe và báo giá cho bạn.",
                            ].map((t, i) => (
                                <li key={t} className="flex items-center gap-3 font-medium text-white">
                                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-brand-300 ring-2 ring-brand-400">
                                        {i + 1}
                                    </span>
                                    {t}
                                </li>
                            ))}
                        </ol>
                        <QuickContact className="mt-8" />
                    </div>
                    <div className="rounded-3xl bg-white p-5 shadow-2xl md:p-8 lg:col-span-3 dark:bg-neutral-950">
                        <BookingForm />
                    </div>
                </div>
            </section>
        </>
    );
}
