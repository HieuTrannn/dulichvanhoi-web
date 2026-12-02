import type { MetadataRoute } from "next";
import { cars, destinations, site } from "@/data/site";

// Mỗi trang có 2 bản (vi ở gốc, en dưới /en); khai báo bản ngôn ngữ còn lại để Google không coi là trùng lặp.
const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly") => {
    const languages = { vi: `${site.url}${path}`, en: `${site.url}/en${path === "/" ? "" : path}` };
    return (["vi", "en"] as const).map((lang) => ({
        url: languages[lang].replace(/\/$/, ""),
        changeFrequency,
        priority: lang === "vi" ? priority : priority - 0.1,
        alternates: { languages },
    }));
};

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        ...entry("/", 1, "weekly"),
        ...cars.flatMap((c) => entry(`/xe/${c.slug}`, 0.8, "monthly")),
        ...destinations.flatMap((d) => entry(`/diem-den/${d.slug}`, 0.8, "monthly")),
    ];
}
