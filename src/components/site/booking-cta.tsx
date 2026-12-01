import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { ContactButtons } from "./contact";

export const BookingCta = ({ destination }: { destination: string }) => (
    <section className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white md:p-8">
        <h2 className="text-2xl font-bold">Đặt xe đi {destination}</h2>
        <p className="mt-2 text-white/90">Báo giá trọn gói, đón tận nơi tại Đồng Nai – TP.HCM. Gọi hoặc nhắn ngay để giữ xe.</p>
        <ContactButtons className="mt-5" />
        <Link
            href="/#dat-xe"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-brand-700 transition hover:bg-brand-50"
        >
            Gửi yêu cầu tư vấn <IconArrowRight className="size-5" aria-hidden="true" />
        </Link>
    </section>
);
