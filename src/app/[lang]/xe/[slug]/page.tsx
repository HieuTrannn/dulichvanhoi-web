import { IconArrowLeft, IconArrowRight, IconCircleCheck, IconGift, IconMessageCircle, IconPhoneCall, IconUsers } from "@tabler/icons-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingCta } from "@/components/site/booking-cta";
import { Skeleton } from "@/components/ui/skeleton";
import { cars as allCars } from "@/data/site";
import { fmt } from "@/i18n/config";
import { getI18n } from "@/i18n/server";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => allCars.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const { t, site, cars, href } = await getI18n();
    const c = cars.find((x) => x.slug === slug);
    if (!c) return {};
    const title = fmt(t.carDetail.metaTitle, { name: c.name });
    const description = fmt(t.carDetail.metaDescription, { name: c.name, intro: c.intro[0], phone: site.phones[0].display });
    const path = `/xe/${c.slug}`;
    return {
        title,
        description,
        alternates: { canonical: href(path), languages: { vi: path, en: `/en${path}`, "x-default": path } },
        openGraph: { title, description, images: [{ url: c.image, alt: c.name }] },
    };
}

export default async function CarPage({ params }: Props) {
    const { slug } = await params;
    const { t, site, cars, href } = await getI18n();
    const c = cars.find((x) => x.slug === slug);
    if (!c) notFound();
    const d = t.carDetail;
    const url = `${site.url}${href(`/xe/${c.slug}`)}`;
    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "Car",
            name: c.name,
            description: c.intro.join(" "),
            image: new URL(c.image, site.url).href,
            url,
            brand: { "@type": "Brand", name: c.name.split(" ")[0] },
            color: c.color,
            vehicleSeatingCapacity: c.seats,
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: t.meta.home, item: `${site.url}${href("/")}` },
                { "@type": "ListItem", position: 2, name: t.nav.fleet, item: `${site.url}${href("/#xe")}` },
                { "@type": "ListItem", position: 3, name: c.name, item: url },
            ],
        },
    ];

    return (
        <article>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            {/* Đầu trang: ảnh xe + tên, số chỗ, nút đặt */}
            <div className="bg-neutral-50 dark:bg-neutral-900/40">
                <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-8 md:grid-cols-2 md:px-8 md:py-12">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5 dark:ring-white/10">
                        <Skeleton className="absolute inset-0 rounded-none" />
                        <Image
                            src={c.image}
                            alt={`${c.name} – ${c.color}`}
                            fill
                            priority
                            sizes="(min-width: 768px) 480px, 100vw"
                            className="object-cover"
                            style={{ objectPosition: c.imagePosition }}
                        />
                    </div>
                    <div>
                        <Link
                            href={href("/#xe")}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-400"
                        >
                            <IconArrowLeft className="size-4" aria-hidden="true" /> {d.back}
                        </Link>
                        <h1 className="mt-3 text-3xl leading-tight font-bold text-neutral-900 md:text-4xl dark:text-white">{c.name}</h1>
                        <p className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 font-semibold text-brand-700 ring-1 ring-brand-200 dark:bg-brand-950 dark:text-brand-300 dark:ring-brand-800">
                                <IconUsers className="size-4" aria-hidden="true" /> {c.seats} {t.slider.seats}
                            </span>
                            <span className="rounded-full bg-white px-3 py-1 font-medium text-neutral-700 ring-1 ring-neutral-200 dark:bg-neutral-900 dark:text-neutral-300 dark:ring-neutral-700">
                                {t.slider.color} {c.color.toLowerCase()}
                            </span>
                        </p>
                        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">{c.use}</p>
                        {/* Lưới 2×2 giống banner trang chủ: Đặt xe, Zalo, 2 số gọi */}
                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <Link
                                href={href("/#dat-xe")}
                                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3.5 font-semibold whitespace-nowrap text-white shadow-md transition hover:bg-brand-700 sm:col-span-1"
                            >
                                {t.actions.bookNow} <IconArrowRight className="size-5" aria-hidden="true" />
                            </Link>
                            <a
                                href={site.zalo}
                                target="_blank"
                                rel="noopener"
                                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0068FF] px-4 py-3.5 font-semibold whitespace-nowrap text-white shadow-md transition hover:brightness-110 sm:col-span-1"
                            >
                                <IconMessageCircle className="size-5" aria-hidden="true" /> {t.actions.zalo}
                            </a>
                            {site.phones.map((p) => (
                                <a
                                    key={p.tel}
                                    href={`tel:${p.tel}`}
                                    aria-label={fmt(t.actions.call, { phone: p.display })}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-3 py-3.5 font-semibold whitespace-nowrap text-white shadow-md transition hover:brightness-110"
                                >
                                    <IconPhoneCall className="size-5" aria-hidden="true" /> {p.display}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-5xl space-y-12 px-4 py-10 md:px-8">
                <section className="space-y-4 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">{d.intro}</h2>
                    {c.intro.map((p) => (
                        <p key={p.slice(0, 20)}>{p}</p>
                    ))}
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">{d.facts}</h2>
                    <dl className="mt-5 divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
                        {c.facts.map((f) => (
                            <div key={f.label} className="grid gap-1 bg-white px-4 py-3 sm:grid-cols-3 sm:gap-4 dark:bg-neutral-900">
                                <dt className="text-sm text-neutral-500 dark:text-neutral-400">{f.label}</dt>
                                <dd className="font-semibold text-neutral-900 sm:col-span-2 dark:text-white">{f.value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">{d.amenities}</h2>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                        {c.amenities.map((a) => (
                            <li key={a} className="flex gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
                                <IconCircleCheck className="size-6 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                                <span className="text-neutral-800 dark:text-neutral-200">{a}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200 dark:bg-amber-950/30 dark:ring-amber-900">
                        <p className="flex items-center gap-2 font-bold text-neutral-900 dark:text-white">
                            <IconGift className="size-6 text-amber-500" aria-hidden="true" /> {d.extrasTitle}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {d.extras.map((x) => (
                                <li
                                    key={x}
                                    className="rounded-full bg-white px-4 py-1.5 font-semibold text-amber-800 ring-1 ring-amber-200 dark:bg-neutral-900 dark:text-amber-300 dark:ring-amber-900"
                                >
                                    ✓ {x}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">{d.gallery}</h2>
                    {c.gallery.length ? (
                        // Lưới so le (CSS columns): ảnh ngang và ảnh dọc giữ nguyên tỉ lệ, không bị cắt.
                        <ul className="mt-5 columns-2 gap-3 md:columns-3">
                            {c.gallery.map((g) => (
                                <li key={g.src} className="mb-3 break-inside-avoid">
                                    <a
                                        href={g.src}
                                        target="_blank"
                                        rel="noopener"
                                        className="group block overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-900"
                                    >
                                        <Image
                                            src={g.src}
                                            alt={g.alt}
                                            width={g.width}
                                            height={g.height}
                                            sizes="(min-width: 768px) 320px, 50vw"
                                            className="h-auto w-full transition duration-300 group-hover:scale-[1.03]"
                                        />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="mt-3 rounded-xl border border-dashed border-neutral-300 p-5 text-neutral-600 dark:border-neutral-700 dark:text-neutral-400">
                            {d.galleryEmpty}
                        </p>
                    )}
                </section>

                <BookingCta title={fmt(d.ctaTitle, { name: c.name })} text={d.ctaText} />

                <nav aria-label={d.others}>
                    <h2 className="mb-5 text-2xl font-bold text-neutral-900 dark:text-white">{d.others}</h2>
                    <ul className="grid gap-4 sm:grid-cols-2">
                        {cars
                            .filter((x) => x.slug !== c.slug)
                            .map((x) => (
                                <li key={x.slug}>
                                    <Link
                                        href={href(`/xe/${x.slug}`)}
                                        className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-3 transition hover:border-brand-400 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
                                    >
                                        <span className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl">
                                            <Image
                                                src={x.image}
                                                alt={x.name}
                                                fill
                                                sizes="112px"
                                                className="object-cover"
                                                style={{ objectPosition: x.imagePosition }}
                                            />
                                        </span>
                                        <span>
                                            <span className="block font-bold text-neutral-900 dark:text-white">{x.name}</span>
                                            <span className="block text-sm text-neutral-500 dark:text-neutral-400">{x.use}</span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                    </ul>
                </nav>
            </div>
        </article>
    );
}
