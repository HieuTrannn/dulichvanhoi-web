import Link from "next/link";
import { fmt } from "@/i18n/config";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
    const { t, site, href } = await getI18n();
    return (
        <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center gap-6 px-4 py-16 md:px-8">
            <span className="font-semibold text-brand-600">{t.notFound.code}</span>
            <h1 className="text-4xl font-bold text-neutral-900 md:text-6xl dark:text-white">{t.notFound.title}</h1>
            <p className="text-lg text-neutral-600 md:text-xl dark:text-neutral-400">{t.notFound.text}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
                <Link href={href("/")} className="rounded-xl bg-brand-600 px-6 py-3 text-center font-semibold text-white hover:bg-brand-700">
                    {t.notFound.home}
                </Link>
                <a
                    href={`tel:${site.phones[0].tel}`}
                    className="rounded-xl px-6 py-3 text-center font-semibold text-neutral-800 ring-1 ring-neutral-300 dark:text-white dark:ring-neutral-700"
                >
                    {fmt(t.actions.call, { phone: site.phones[0].display })}
                </a>
            </div>
        </section>
    );
}
