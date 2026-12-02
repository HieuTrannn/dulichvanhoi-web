import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { AutoClosePopups } from "@/components/site/auto-close-popups";
import { FloatingContact } from "@/components/site/contact";
import { HashScroll } from "@/components/site/hash-scroll";
import { SiteFooter, SiteHeader } from "@/components/site/site-chrome";
import { fmt, hasLocale, locales } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { Theme } from "@/providers/theme";
import "@/styles/globals.css";

const inter = Inter({
    subsets: ["latin", "vietnamese"],
    display: "swap",
    variable: "--font-inter",
});

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) return {};
    const t = getDictionary(lang);
    const { site } = getContent(lang);
    return {
        metadataBase: new URL(site.url),
        title: { default: fmt(t.meta.titleDefault, { name: site.name }), template: `%s | ${site.shortName}` },
        description: site.description,
        keywords: t.meta.keywords,
        openGraph: {
            type: "website",
            locale: t.meta.ogLocale,
            alternateLocale: lang === "vi" ? "en_US" : "vi_VN",
            siteName: site.name,
            title: site.name,
            description: site.description,
        },
        robots: { index: true, follow: true },
    };
}

export const viewport: Viewport = {
    themeColor: "#0ec0c3",
};

export default async function RootLayout({ children, params }: Props) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const { site, areas } = getContent(lang);

    // Dữ liệu có cấu trúc giúp Google hiểu đây là doanh nghiệp cho thuê xe địa phương.
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "AutoRental",
        name: site.name,
        description: site.description,
        url: lang === "vi" ? site.url : `${site.url}/en`,
        image: new URL(site.heroImage, site.url).href,
        logo: new URL(site.logo, site.url).href,
        telephone: site.phones.map((p) => p.tel),
        address: {
            "@type": "PostalAddress",
            streetAddress: site.address.street,
            addressLocality: site.address.locality,
            addressRegion: site.address.region,
            addressCountry: site.address.country,
        },
        areaServed: areas.map((a) => a.title),
        geo: { "@type": "GeoCoordinates", latitude: site.googleMaps.lat, longitude: site.googleMaps.lng },
        hasMap: site.googleMaps.url,
        availableLanguage: ["vi", "en"],
        openingHours: "Mo-Su 00:00-23:59",
        sameAs: [site.facebook, site.googleMaps.url],
    };

    return (
        <html lang={lang} className="scroll-pt-28 scroll-smooth md:scroll-pt-16" suppressHydrationWarning>
            {/* suppressHydrationWarning: tiện ích trình duyệt (VD ColorZilla) hay chèn thuộc tính vào <body> trước khi React chạy */}
            <body
                className={cn(inter.variable, "bg-white font-sans text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100")}
                suppressHydrationWarning
            >
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <Theme>
                    <SiteHeader />
                    <main>{children}</main>
                    <SiteFooter />
                    <FloatingContact />
                    <AutoClosePopups />
                    <HashScroll />
                </Theme>
            </body>
        </html>
    );
}
