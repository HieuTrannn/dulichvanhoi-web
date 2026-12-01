import { IconArrowLeft, IconBulb, IconCalendarTime, IconCar, IconCircleCheck, IconClock, IconMapPin, IconRoute } from "@tabler/icons-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingCta } from "@/components/site/booking-cta";
import { FocusCards } from "@/components/ui/focus-cards";
import { Skeleton } from "@/components/ui/skeleton";
import { destinations, site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => destinations.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const d = destinations.find((x) => x.slug === slug);
    if (!d) return {};
    const title = `Thuê xe du lịch đi ${d.name} – xe 7, 16, 18 chỗ`;
    const description = `${d.summary} Thuê xe hợp đồng đi ${d.name} từ Đồng Nai, TP.HCM (${d.distance}). Gọi ${site.phones[0].display}.`;
    return {
        title,
        description,
        alternates: { canonical: `/diem-den/${d.slug}` },
        openGraph: { title, description, images: [{ url: d.image, width: 1280, height: 880, alt: d.name }] },
    };
}

const Fact = ({ icon: Icon, label, value }: { icon: typeof IconRoute; label: string; value: string }) => (
    <div className="flex gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
        <Icon className="size-6 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
        <div>
            <dt className="text-sm text-neutral-500 dark:text-neutral-400">{label}</dt>
            <dd className="font-semibold text-neutral-900 dark:text-white">{value}</dd>
        </div>
    </div>
);

export default async function DestinationPage({ params }: Props) {
    const { slug } = await params;
    const d = destinations.find((x) => x.slug === slug);
    if (!d) notFound();
    const others = destinations.filter((x) => x.slug !== d.slug).slice(0, 4);
    const url = `${site.url}/diem-den/${d.slug}`;
    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "TouristDestination",
            name: d.name,
            description: d.summary,
            url,
            image: new URL(d.image, site.url).href,
            touristType: ["Gia đình", "Đoàn công ty", "Hành hương"],
            includesAttraction: d.highlights.map((h) => ({ "@type": "TouristAttraction", name: h.name, description: h.text })),
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Trang chủ", item: site.url },
                { "@type": "ListItem", position: 2, name: "Điểm đến", item: `${site.url}/#diem-den` },
                { "@type": "ListItem", position: 3, name: d.name, item: url },
            ],
        },
    ];

    return (
        <article>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <div className="relative isolate flex min-h-[45vh] items-end md:min-h-[55vh]">
                <Image src={d.image} alt={d.name} fill priority sizes="100vw" className="-z-10 object-cover" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
                <div className="mx-auto w-full max-w-5xl px-4 py-10 md:px-8">
                    <Link
                        href="/#diem-den"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2.5 text-sm font-semibold text-neutral-900 shadow-md backdrop-blur transition hover:bg-white active:scale-95"
                    >
                        <IconArrowLeft className="size-5" aria-hidden="true" /> Trở về
                    </Link>
                    <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl">Thuê xe đi {d.name}</h1>
                    <p className="mt-2 flex items-center gap-1 text-white/85">
                        <IconMapPin className="size-4 shrink-0" aria-hidden="true" /> {d.region}
                    </p>
                </div>
            </div>
            <p className="mx-auto max-w-5xl px-4 pt-2 text-right text-xs text-neutral-500 md:px-8">
                Ảnh:{" "}
                <a href={d.credit.source} target="_blank" rel="noopener nofollow" className="underline">
                    {d.credit.author}
                </a>{" "}
                / Wikimedia Commons, {d.credit.license}
            </p>

            <div className="mx-auto max-w-5xl space-y-12 px-4 py-10 md:px-8">
                <dl className="grid gap-4 sm:grid-cols-2">
                    <Fact icon={IconRoute} label="Quãng đường" value={d.distance} />
                    <Fact icon={IconClock} label="Lịch trình gợi ý" value={d.duration} />
                    <Fact icon={IconCalendarTime} label="Thời điểm đẹp" value={d.bestTime} />
                    <Fact icon={IconCar} label="Xe gợi ý" value={d.suggestedCar} />
                </dl>

                <section className="space-y-4 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Giới thiệu {d.name}</h2>
                    {d.intro.map((p) => (
                        <p key={p.slice(0, 20)}>{p}</p>
                    ))}
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Điểm tham quan nổi bật</h2>
                    <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                        {d.highlights.map((h) => (
                            <li
                                key={h.name}
                                className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
                            >
                                {h.image && (
                                    <figure className="relative aspect-[4/3]">
                                        <Skeleton className="absolute inset-0 rounded-none" />
                                        <Image
                                            src={h.image}
                                            alt={`${h.name} – ${d.name}`}
                                            fill
                                            sizes="(min-width: 640px) 480px, 100vw"
                                            className="object-cover"
                                        />
                                        {h.credit && (
                                            <figcaption className="absolute right-0 bottom-0 max-w-full truncate rounded-tl-lg bg-black/55 px-2 py-0.5 text-[11px] text-white/85">
                                                Ảnh:{" "}
                                                <a href={h.credit.source} target="_blank" rel="noopener nofollow" className="underline">
                                                    {h.credit.author}
                                                </a>
                                                , {h.credit.license}
                                            </figcaption>
                                        )}
                                    </figure>
                                )}
                                <div className="flex gap-3 p-4">
                                    <IconCircleCheck className="size-6 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                                    <div>
                                        <h3 className="font-semibold text-neutral-900 dark:text-white">{h.name}</h3>
                                        <p className="mt-1 text-neutral-600 dark:text-neutral-400">{h.text}</p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="rounded-2xl bg-amber-50 p-6 dark:bg-amber-950/30">
                    <h2 className="flex items-center gap-2 text-xl font-bold text-neutral-900 dark:text-white">
                        <IconBulb className="size-6 text-amber-500" aria-hidden="true" /> Kinh nghiệm đi {d.name}
                    </h2>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700 dark:text-neutral-300">
                        {d.tips.map((t) => (
                            <li key={t}>{t}</li>
                        ))}
                    </ul>
                </section>

                <BookingCta destination={d.name} />

                <nav aria-label="Điểm đến khác">
                    <h2 className="mb-5 text-2xl font-bold text-neutral-900 dark:text-white">Điểm đến khác</h2>
                    <FocusCards cards={others.map((o) => ({ title: o.name, subtitle: o.distance.split(",")[0], src: o.image, href: `/diem-den/${o.slug}` }))} />
                </nav>
            </div>
        </article>
    );
}
