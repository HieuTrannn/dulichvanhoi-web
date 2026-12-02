import { IconBrandGoogleMaps, IconMapPin, IconStarFilled } from "@tabler/icons-react";
import { getI18n } from "@/i18n/server";

/**
 * Link nhúng theo mã địa điểm (định dạng của nút "Chia sẻ → Nhúng bản đồ" trên Google Maps, không cần API key):
 * hiện thẻ tên doanh nghiệp + nút chỉ đường, thay vì chỉ một ghim trống như khi nhúng theo toạ độ.
 */
const embedUrl = ({ placeId, name, lat, lng }: { placeId: string; name: string; lat: number; lng: number }, lang: string) =>
    `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s${encodeURIComponent(placeId)}!2z${Buffer.from(name).toString("base64")}!5e0!3m2!1s${lang}!2s!4v1!5m2!1s${lang}!2s`;

/** Bản đồ Google Maps nhúng (không cần API key) có ghim nhà xe, kèm nút mở Maps và nút viết đánh giá Google. */
export const LocationMap = async () => {
    const { t, site, lang } = await getI18n();
    const { url, review, name } = site.googleMaps;
    const l = t.location;
    return (
        <section id="dia-chi" className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:px-8 md:py-24 lg:grid-cols-5 lg:gap-12">
            <div className="lg:col-span-2">
                <p className="text-sm font-semibold tracking-[0.2em] text-brand-600 uppercase dark:text-brand-400">{l.eyebrow}</p>
                <h2 className="mt-3 text-[1.75rem] leading-tight font-bold text-neutral-900 md:text-[2.5rem] dark:text-white">{l.title}</h2>
                <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">{l.text}</p>
                <p className="mt-5 flex items-center gap-2 font-semibold text-neutral-900 dark:text-white">
                    <IconMapPin className="size-5 shrink-0 text-red-500" aria-hidden="true" /> {name}
                </p>
                <p className="mt-1 pl-7 text-neutral-600 dark:text-neutral-400">
                    {site.address.street}, {site.address.locality}, {site.address.region}
                </p>
                <div className="mt-6 flex flex-col gap-3 whitespace-nowrap sm:flex-row lg:flex-col">
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 font-semibold text-white shadow-md transition hover:bg-brand-700 active:scale-[0.98]"
                    >
                        <IconBrandGoogleMaps className="size-5" aria-hidden="true" /> {l.open}
                    </a>
                    <a
                        href={review}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 font-semibold text-neutral-900 ring-1 ring-neutral-300 transition hover:ring-amber-400 active:scale-[0.98] dark:bg-neutral-900 dark:text-white dark:ring-neutral-700"
                    >
                        <IconStarFilled className="size-5 text-amber-400" aria-hidden="true" /> {l.review}
                    </a>
                </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-100 shadow-[0_8px_30px_-8px_rgb(0_0_0/0.2)] ring-1 ring-neutral-200 lg:col-span-3 dark:bg-neutral-900 dark:ring-neutral-800">
                <iframe
                    src={embedUrl(site.googleMaps, lang)}
                    title={l.mapTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 size-full border-0"
                />
            </div>
        </section>
    );
};
