// Ghép nội dung theo ngôn ngữ: tiếng Việt lấy nguyên site.ts; tiếng Anh lấy chữ từ site.en.ts, còn ảnh/slug/nguồn ảnh vẫn từ site.ts.
// Import tương đối (không dùng "@/") để test Node (`npm test`) chạy được.
import { areasEn, carsEn, destinationsEn, offeringsEn, reviewsEn, servicesEn, siteEn } from "../data/site.en.ts";
import { areas, cars, destinations, offerings, reviews, services, site } from "../data/site.ts";
import type { Locale } from "./config.ts";

export function getContent(lang: Locale) {
    if (lang === "vi") return { site, cars, offerings, services, areas, destinations, reviews };
    return {
        site: { ...site, ...siteEn },
        cars: cars.map((c) => {
            const { galleryAlt, ...t } = carsEn[c.slug];
            return { ...c, ...t, gallery: c.gallery.map((g, i) => ({ ...g, alt: galleryAlt?.[i] ?? g.alt })) };
        }),
        offerings: offerings.map((o, i) => ({ ...o, title: offeringsEn[i] })),
        services: services.map((s, i) => ({ ...s, ...servicesEn[i] })),
        areas: areasEn,
        destinations: destinations.map((d) => {
            const t = destinationsEn[d.slug];
            return { ...d, ...t, highlights: d.highlights.map((h, i) => ({ ...h, ...t.highlights[i] })) };
        }),
        reviews: reviewsEn,
    };
}

export type Content = ReturnType<typeof getContent>;
