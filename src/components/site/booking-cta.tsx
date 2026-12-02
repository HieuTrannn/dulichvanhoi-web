import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { getI18n } from "@/i18n/server";
import { ContactButtons } from "./contact";

/** Khối kêu gọi đặt xe cuối trang chi tiết (điểm đến, xe). */
export const BookingCta = async ({ title, text }: { title: string; text: string }) => {
    const { t, href } = await getI18n();
    return (
        <section className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white md:p-8">
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="mt-2 text-white/90">{text}</p>
            <ContactButtons className="mt-5" />
            <Link
                href={href("/#dat-xe")}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-brand-700 transition hover:bg-brand-50"
            >
                {t.actions.sendRequest} <IconArrowRight className="size-5" aria-hidden="true" />
            </Link>
        </section>
    );
};
