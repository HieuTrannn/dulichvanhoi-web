// Dùng trong Server Component: lấy ngôn ngữ hiện tại từ thư mục app/[lang] mà không phải truyền prop qua từng lớp.
import { lang as rootLang } from "next/root-params";
import { type Locale, hasLocale, localePath } from "./config";
import { getContent } from "./content";
import { en } from "./dictionaries/en";
import { vi } from "./dictionaries/vi";

const dictionaries = { vi, en };

export const getDictionary = (lang: Locale) => dictionaries[lang];

export async function getI18n() {
    const value = await rootLang();
    const lang: Locale = value && hasLocale(value) ? value : "vi";
    return { lang, t: dictionaries[lang], ...getContent(lang), href: (path: string) => localePath(lang, path) };
}
