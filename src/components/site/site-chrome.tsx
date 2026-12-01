import { IconArmchair, IconArrowRight, IconPhoneCall } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { areas, cars, destinations, site } from "@/data/site";
import { ZaloIcon } from "./brand-icons";
import { ServicesMenu } from "./services-menu";
import { ThemeToggle } from "./theme-toggle";

const nav = [
    { href: "/#xe", label: "Đội xe" },
    { href: "/#diem-den", label: "Điểm đến" },
    { href: "/#danh-gia", label: "Đánh giá" },
    { href: "/#dat-xe", label: "Liên hệ" },
];

const outlineBtn =
    "inline-flex size-10 items-center justify-center gap-2 rounded-xl text-sm font-semibold text-neutral-800 ring-1 ring-neutral-300 transition hover:ring-brand-500 xl:w-auto xl:px-4 dark:text-white dark:ring-neutral-700";

/** Các mục menu; mục thứ 2 là menu Dịch vụ xổ xuống. */
const NavLinks = ({ className }: { className: string }) => (
    <>
        <Link href={nav[0].href} className={className}>
            {nav[0].label}
        </Link>
        <ServicesMenu className={className} />
        {nav.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className={className}>
                {n.label}
            </Link>
        ))}
    </>
);

export const SiteHeader = () => (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-8">
            <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={site.name}>
                <Image src={site.logo} alt="" width={78} height={40} priority className="h-10 w-auto rounded-md" />
                <span className="hidden leading-tight font-bold text-brand-700 sm:block dark:text-brand-400">
                    <span className="block text-xs font-semibold">DU LỊCH</span>
                    VĂN HỒI
                </span>
            </Link>
            <nav aria-label="Điều hướng chính" className="hidden items-center gap-6 lg:flex">
                <NavLinks className="text-sm font-semibold text-neutral-600 hover:text-brand-600 dark:text-neutral-300 dark:hover:text-brand-400" />
            </nav>
            <div className="flex items-center gap-2">
                <ThemeToggle />
                <a href={site.zalo} target="_blank" rel="noopener" aria-label="Nhắn Zalo" className={outlineBtn}>
                    <ZaloIcon className="size-5" />
                    <span className="hidden xl:inline">Nhắn Zalo</span>
                </a>
                <a href={`tel:${site.phones[0].tel}`} aria-label={`Gọi ${site.phones[0].display}`} className={outlineBtn}>
                    <IconPhoneCall className="size-5 text-green-600" aria-hidden="true" />
                    <span className="hidden xl:inline">{site.phones[0].display}</span>
                </a>
                <Link
                    href="/#dat-xe"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-brand-600 px-3 text-sm font-semibold whitespace-nowrap text-white shadow-md shadow-brand-500/30 transition hover:bg-brand-700 sm:px-4"
                >
                    Đặt xe<span className="hidden sm:inline"> ngay</span>
                    <IconArrowRight className="size-4" aria-hidden="true" />
                </Link>
            </div>
        </div>
        <nav
            aria-label="Điều hướng nhanh"
            className="flex justify-center-safe gap-5 overflow-x-auto border-t border-neutral-200 px-4 py-2 text-sm font-semibold whitespace-nowrap text-neutral-600 lg:hidden dark:border-neutral-800 dark:text-neutral-300"
        >
            <NavLinks className="hover:text-brand-600" />
        </nav>
    </header>
);

/** Thẻ nhỏ ngay dưới banner trang chủ, giới thiệu nhanh 3 loại xe; nổi đè nhẹ lên mép dưới banner. */
export const CarStrip = () => (
    <div className="relative z-10 mx-auto -mt-6 max-w-5xl px-4 md:-mt-10 md:px-8">
        <ul className="grid grid-cols-3 gap-2 rounded-2xl bg-white p-2 shadow-[0_8px_30px_-8px_rgb(0_0_0/0.15)] ring-1 ring-neutral-100 md:p-3 dark:bg-neutral-900 dark:ring-neutral-800">
            {cars.map((c) => (
                <li key={c.slug}>
                    <Link
                        href="/#xe"
                        className="flex items-center justify-center gap-3 rounded-xl p-1.5 transition hover:bg-brand-50 md:justify-start dark:hover:bg-neutral-900"
                    >
                        <span className="hidden size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 sm:flex dark:bg-brand-950 dark:text-brand-300">
                            <IconArmchair className="size-5" aria-hidden="true" />
                        </span>
                        <span className="text-center sm:text-left">
                            <span className="block text-sm font-bold text-neutral-900 md:text-base dark:text-white">
                                {c.name.replace(/^(Ford|Toyota) /, "")}
                            </span>
                            <span className="block text-xs text-neutral-500 md:text-sm dark:text-neutral-400">{c.use}</span>
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    </div>
);

export const SiteFooter = () => (
    <footer className="bg-neutral-950 pt-12 pb-24 text-neutral-400">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
            <div>
                <Image src="/images/logo.webp" alt={site.name} width={1200} height={896} className="w-44 rounded-xl bg-white p-2" />
                <p className="mt-4 text-sm">{site.tagline}</p>
            </div>
            <div>
                <p className="font-semibold text-white">Liên hệ</p>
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
                        </a>
                    </li>
                </ul>
            </div>
            <div className="lg:col-span-2">
                <p className="font-semibold text-white">Thuê xe đi các điểm du lịch</p>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    {destinations.map((d) => (
                        <li key={d.slug}>
                            <Link href={`/diem-den/${d.slug}`} className="hover:text-white">
                                {d.name}
                            </Link>
                        </li>
                    ))}
                </ul>
                <p className="mt-4 text-sm">Khu vực phục vụ: {areas.map((a) => a.title).join(" · ")}</p>
            </div>
        </div>
        <p className="mt-10 text-center text-xs text-neutral-500">
            © {new Date().getFullYear()} {site.name}
        </p>
    </footer>
);
