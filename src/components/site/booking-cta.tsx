import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { fmt } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { ContactButtons } from "./contact";

export const BookingCta = async ({ destination }: { destination: string }) => {
    const { t, href } = await getI18n();
    return (
        <section className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white md:p-8">
            <h2 className="text-2xl font-bold">{fmt(t.detail.ctaTitle, { name: destination })}</h2>
            <p className="mt-2 text-white/90">{t.detail.ctaText}</p>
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
