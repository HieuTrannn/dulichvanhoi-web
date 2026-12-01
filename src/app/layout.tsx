import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { AutoClosePopups } from "@/components/site/auto-close-popups";
import { FloatingContact } from "@/components/site/contact";
import { SiteFooter, SiteHeader } from "@/components/site/site-chrome";
import { areas, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { Theme } from "@/providers/theme";
import "@/styles/globals.css";

const inter = Inter({
    subsets: ["latin", "vietnamese"],
    display: "swap",
    variable: "--font-inter",
});

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: {
        default: `${site.name} | Thuê xe 7, 16, 18 chỗ Đồng Nai – TP.HCM`,
        template: `%s | ${site.shortName}`,
    },
    description: site.description,
    keywords: [
        "thuê xe du lịch",
        "thuê xe hợp đồng",
        "thuê xe 7 chỗ",
        "thuê xe 16 chỗ",
        "thuê xe 18 chỗ",
        "thuê xe Đồng Nai",
        "thuê xe Biên Hòa",
        "thuê xe TP.HCM",
        "thuê xe đi Vũng Tàu",
        "thuê xe đi Đà Lạt",
        "Văn Hồi",
    ],
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        locale: "vi_VN",
        siteName: site.name,
        title: site.name,
        description: site.description,
    },
    robots: { index: true, follow: true },
};

export const viewport: Viewport = {
    themeColor: "#0ec0c3",
};

// Dữ liệu có cấu trúc giúp Google hiểu đây là doanh nghiệp cho thuê xe địa phương.
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: site.name,
    description: site.description,
    url: site.url,
    image: new URL(site.heroImage, site.url).href,
    logo: new URL(site.logo, site.url).href,
    telephone: site.phones.map((p) => p.tel),
    address: { "@type": "PostalAddress", addressLocality: site.address.locality, addressRegion: site.address.region, addressCountry: site.address.country },
    areaServed: areas.map((a) => a.title),
    openingHours: "Mo-Su 00:00-23:59",
    sameAs: [site.facebook],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="vi" className="scroll-pt-28 scroll-smooth md:scroll-pt-16" suppressHydrationWarning>
            <body className={cn(inter.variable, "bg-white font-sans text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100")}>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <Theme>
                    <SiteHeader />
                    <main>{children}</main>
                    <SiteFooter />
                    <FloatingContact />
                    <AutoClosePopups />
                </Theme>
            </body>
        </html>
    );
}
