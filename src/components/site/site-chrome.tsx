import { IconArmchair, IconArrowRight, IconBrandFacebookFilled } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { getI18n } from "@/i18n/server";
import { ZaloIcon } from "./brand-icons";
import { LangSwitch } from "./lang-switch";
import { ServicesMenu } from "./services-menu";
import { ThemeToggle } from "./theme-toggle";

type I18n = Awaited<ReturnType<typeof getI18n>>;

const outlineBtn =
    "hidden size-10 items-center sm:inline-flex justify-center gap-2 rounded-xl text-sm font-semibold text-neutral-800 ring-1 ring-neutral-300 transition hover:ring-brand-500 xl:w-auto xl:px-4 dark:text-white dark:ring-neutral-700";

/** Các mục menu; mục thứ 2 là menu Dịch vụ xổ xuống. */
const NavLinks = ({ i18n: { t, offerings, href }, className }: { i18n: I18n; className: string }) => {
    const nav = [
        { href: href("/#xe"), label: t.nav.fleet },
        { href: href("/#diem-den"), label: t.nav.destinations },
        { href: href("/#danh-gia"), label: t.nav.reviews },
        { href: href("/#dat-xe"), label: t.nav.contact },
    ];
    return (
        <>
            <Link href={nav[0].href} className={className}>
                {nav[0].label}
            </Link>
            <ServicesMenu label={t.nav.services} heading={t.nav.ourServices} href={href("/#dat-xe")} offerings={offerings} className={className} />
            {nav.slice(1).map((n) => (
                <Link key={n.href} href={n.href} className={className}>
                    {n.label}
                </Link>
            ))}
        </>
    );
};

export const SiteHeader = async () => {
    const i18n = await getI18n();
    const { t, site, href } = i18n;
    return (
        <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-8">
                <Link href={href("/")} className="flex shrink-0 items-center gap-2" aria-label={site.name}>
                    <Image src={site.logo} alt="" width={78} height={40} priority className="h-10 w-auto rounded-md" />
                    <span className="hidden leading-tight font-bold text-brand-700 sm:block dark:text-brand-400">
                        <span className="block text-xs font-semibold">{t.brand.top}</span>
                        {t.brand.bottom}
                    </span>
                </Link>
                <nav aria-label={t.nav.main} className="hidden items-center gap-6 lg:flex">
                    <NavLinks
                        i18n={i18n}
                        className="text-sm font-semibold text-neutral-600 hover:text-brand-600 dark:text-neutral-300 dark:hover:text-brand-400"
                    />
                </nav>
                <div className="flex items-center gap-2">
                    <ThemeToggle label={t.theme} />
                    <a href={site.zalo} target="_blank" rel="noopener" aria-label={t.actions.zalo} className={outlineBtn}>
                        <ZaloIcon className="size-5" />
                        <span className="hidden xl:inline">{t.actions.zalo}</span>
                    </a>
                    <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook" className={outlineBtn}>
                        <IconBrandFacebookFilled className="size-5 text-[#1877F2]" aria-hidden="true" />
                        <span className="hidden xl:inline">Facebook</span>
                    </a>
                    <Link
                        href={href("/#dat-xe")}
                        className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-brand-600 px-3 text-sm font-semibold whitespace-nowrap text-white shadow-md shadow-brand-500/30 transition hover:bg-brand-700 sm:px-4"
                    >
                        {t.actions.book}
                        <span className="hidden sm:inline">{t.actions.bookSuffix}</span>
                        <IconArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <LangSwitch label={t.lang.aria} />
                </div>
            </div>
            <nav
                aria-label={t.nav.quick}
                className="flex items-center justify-center-safe gap-5 overflow-x-auto border-t border-neutral-200 px-4 py-2 text-sm font-semibold whitespace-nowrap text-neutral-600 lg:hidden dark:border-neutral-800 dark:text-neutral-300"
            >
                <NavLinks i18n={i18n} className="hover:text-brand-600" />
            </nav>
        </header>
    );
};

/** Thẻ nhỏ ngay dưới banner trang chủ, giới thiệu nhanh 3 loại xe; nổi đè nhẹ lên mép dưới banner. */
export const CarStrip = async () => {
    const { cars, href } = await getI18n();
    return (
        <div className="relative z-10 mx-auto -mt-6 max-w-5xl px-4 md:-mt-10 md:px-8">
            <ul className="grid grid-cols-3 gap-2 rounded-2xl bg-white p-2 shadow-[0_8px_30px_-8px_rgb(0_0_0/0.15)] ring-1 ring-neutral-100 md:p-3 dark:bg-neutral-900 dark:ring-neutral-800">
                {cars.map((c) => (
                    <li key={c.slug}>
                        <Link
                            href={href(`/xe/${c.slug}`)}
                            className="flex items-center justify-center gap-3 rounded-xl p-1.5 transition hover:bg-brand-50 md:justify-start dark:hover:bg-neutral-900"
                        >
                            <span className="hidden size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 sm:flex dark:bg-brand-950 dark:text-brand-300">
                                <IconArmchair className="size-5" aria-hidden="true" />
                            </span>
                            <span className="text-center sm:text-left">
                                <span className="block text-sm font-bold text-balance text-neutral-900 md:text-base dark:text-white">{c.name}</span>
                                <span className="block text-xs text-neutral-500 md:text-sm dark:text-neutral-400">{c.use}</span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export const SiteFooter = async () => {
    const { t, site, destinations, areas, href } = await getI18n();
    return (
        <footer className="bg-neutral-950 pt-12 pb-24 text-neutral-400">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
                <div>
                    <Image src="/images/logo.webp" alt={site.name} width={1200} height={896} className="w-44 rounded-xl bg-white p-2" />
                    <p className="mt-4 text-sm">{site.tagline}</p>
                </div>
                <div>
                    <p className="font-semibold text-white">{t.footer.contact}</p>
                    <ul className="mt-3 space-y-2 text-sm">
                        {site.phones.map((p) => (
                            <li key={p.tel}>
                                <a href={`tel:${p.tel}`} className="hover:text-white">
                                    Hotline: {p.display}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a href={site.zalo} className="hover:text-white">
                                Zalo
                            </a>{" "}
                            ·{" "}
                            <a href={site.facebook} className="hover:text-white">
                                Facebook
                            </a>{" "}
                            ·{" "}
                            <a href={site.googleMaps.url} className="hover:text-white">
                                Google Maps
                            </a>
                        </li>
                    </ul>
                </div>
                <div className="lg:col-span-2">
                    <p className="font-semibold text-white">{t.footer.destinations}</p>
                    <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                        {destinations.map((d) => (
                            <li key={d.slug}>
                                <Link href={href(`/diem-den/${d.slug}`)} className="hover:text-white">
                                    {d.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-sm">
                        {t.footer.areas}: {areas.map((a) => a.title).join(" · ")}
                    </p>
                </div>
            </div>
            <p className="mt-10 text-center text-xs text-neutral-500">
                © {new Date().getFullYear()} {site.name}
            </p>
        </footer>
    );
};
