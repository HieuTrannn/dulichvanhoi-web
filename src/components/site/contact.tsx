import { IconArrowRight, IconBrandFacebookFilled, IconPhone, IconPhoneCall } from "@tabler/icons-react";
import { site } from "@/data/site";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { ZaloIcon } from "./brand-icons";

const pill = "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold shadow-sm transition duration-150 hover:-translate-y-0.5";

/** Hàng nút liên hệ nhanh dùng inline trong các section. */
export const ContactButtons = async ({ className }: { className?: string }) => {
    const { t } = await getI18n();
    return (
        <div className={cn("flex flex-wrap gap-3", className)}>
            {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className={cn(pill, "bg-green-600 text-white hover:bg-green-700")}>
                    <IconPhoneCall className="size-5" aria-hidden="true" />
                    {p.display}
                </a>
            ))}
            <a href={site.zalo} target="_blank" rel="noopener" className={cn(pill, "bg-[#0068FF] text-white")}>
                <ZaloIcon className="size-5" /> {t.actions.zalo}
            </a>
            <a href={site.facebook} target="_blank" rel="noopener" className={cn(pill, "bg-[#1877F2] text-white")}>
                <IconBrandFacebookFilled className="size-5" aria-hidden="true" /> Facebook
            </a>
        </div>
    );
};

const row =
    "group flex items-center gap-4 rounded-2xl bg-white p-3.5 text-neutral-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg md:p-4 dark:bg-neutral-900 dark:text-white";

const RowText = ({ title, sub, open }: { title: string; sub: string; open: string }) => (
    <>
        <span className="min-w-0 flex-1">
            <span className="block font-bold">{title}</span>
            <span className="block text-sm text-neutral-600 dark:text-neutral-400">{sub}</span>
        </span>
        <span className="flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-400">
            <IconArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" /> {open}
        </span>
    </>
);

/** Danh sách số gọi trong popup (dùng chung cho nút gọi nổi và khung "Cần xe gấp?"). */
const CallPopup = ({ title, className }: { title: string; className?: string }) => (
    <div
        className={cn(
            "absolute z-20 flex w-56 flex-col gap-2 rounded-xl bg-white p-3 shadow-xl ring-1 ring-neutral-200 dark:bg-neutral-900 dark:ring-neutral-700",
            className,
        )}
    >
        <p className="text-sm font-semibold text-neutral-900 dark:text-white">{title}</p>
        {site.phones.map((p) => (
            <a
                key={p.tel}
                href={`tel:${p.tel}`}
                className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2.5 font-semibold text-green-700 hover:bg-green-100 dark:bg-green-950 dark:text-green-400"
            >
                <IconPhoneCall className="size-5" aria-hidden="true" />
                {p.display}
            </a>
        ))}
    </div>
);

const iconBox = "flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl";

/** Khung "Cần xe gấp?" trong section đặt xe: Gọi điện mở popup 2 số, Zalo/Facebook mở thẳng. */
export const QuickContact = async ({ className }: { className?: string }) => {
    const { t } = await getI18n();
    return (
        <div className={cn("rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur md:p-6", className)}>
            <p className="text-xl font-bold text-white">{t.contact.quickTitle}</p>
            <p className="mt-1 text-white/75">{t.contact.quickText}</p>
            <ul className="mt-4 space-y-3">
                <li>
                    <details data-autoclose className="relative">
                        <summary className={cn(row, "cursor-pointer list-none [&::-webkit-details-marker]:hidden")}>
                            <span className={cn(iconBox, "bg-green-600 text-white")}>
                                <IconPhoneCall className="size-6" aria-hidden="true" />
                            </span>
                            <RowText title={t.contact.call} sub={site.phones.map((p) => p.display).join(" · ")} open={t.actions.open} />
                        </summary>
                        <CallPopup title={t.contact.callNow} className="top-full right-0 mt-2" />
                    </details>
                </li>
                <li>
                    <a href={site.zalo} target="_blank" rel="noopener" className={row}>
                        <span className={iconBox}>
                            <ZaloIcon className="size-12" />
                        </span>
                        <RowText title={t.actions.zalo} sub={t.contact.zaloSub} open={t.actions.open} />
                    </a>
                </li>
                <li>
                    <a href={site.facebook} target="_blank" rel="noopener" className={row}>
                        <span className={cn(iconBox, "bg-[#1877F2] text-white")}>
                            <IconBrandFacebookFilled className="size-7" aria-hidden="true" />
                        </span>
                        <RowText title="Facebook" sub={t.contact.facebookSub} open={t.actions.open} />
                    </a>
                </li>
            </ul>
        </div>
    );
};

const circle = "flex size-12 items-center justify-center rounded-full shadow-lg transition duration-150 hover:scale-105 md:size-14";

/** 3 nút tròn nổi góc dưới phải, hiển thị trên mọi trang. Dùng <details> để không cần JS. */
export const FloatingContact = async () => {
    const { t } = await getI18n();
    return (
        <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3">
            <a href={site.zalo} target="_blank" rel="noopener" aria-label={t.actions.zalo} className={circle}>
                <ZaloIcon className="size-12 md:size-14" />
            </a>
            <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook" className={cn(circle, "bg-[#1877F2] text-white")}>
                <IconBrandFacebookFilled className="size-7 md:size-8" aria-hidden="true" />
            </a>
            <details data-autoclose className="group relative">
                <summary aria-label={t.contact.call} className={cn(circle, "cursor-pointer list-none bg-green-600 text-white")}>
                    <IconPhone className="size-6 group-not-open:animate-pulse" aria-hidden="true" />
                    {/* Lời nhắc hiện ~7 giây khi mới mở trang rồi tự ẩn */}
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 animate-contact-hint rounded-full bg-green-600 px-4 py-2 text-sm font-semibold whitespace-nowrap text-white opacity-0 shadow-lg group-open:hidden after:absolute after:top-1/2 after:-right-1 after:size-2.5 after:-translate-y-1/2 after:rotate-45 after:bg-green-600"
                    >
                        {t.contact.hint}
                    </span>
                </summary>
                <CallPopup title={t.contact.callNow} className="right-0 bottom-14 md:bottom-16" />
            </details>
        </div>
    );
};
