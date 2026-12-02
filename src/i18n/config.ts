// Dùng được ở cả server lẫn client. Import tương đối (không dùng "@/") để test Node chạy được.
export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];

export const hasLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Đường dẫn theo ngôn ngữ: tiếng Việt giữ nguyên, tiếng Anh thêm /en. VD: localePath("en", "/#xe") → "/en#xe". */
export const localePath = (lang: Locale, path: string) =>
    lang === "vi" ? path : path === "/" ? "/en" : path.startsWith("/#") ? `/en${path.slice(1)}` : `/en${path}`;

/** Thay {tên} trong chuỗi từ điển: fmt("Đặt xe đi {name}", { name: "Đà Lạt" }). */
export const fmt = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
