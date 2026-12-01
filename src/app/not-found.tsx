import Link from "next/link";
import { site } from "@/data/site";

export default function NotFound() {
    return (
        <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center gap-6 px-4 py-16 md:px-8">
            <span className="font-semibold text-brand-600">Lỗi 404</span>
            <h1 className="text-4xl font-bold text-neutral-900 md:text-6xl dark:text-white">Không tìm thấy trang</h1>
            <p className="text-lg text-neutral-600 md:text-xl dark:text-neutral-400">
                Trang bạn tìm không tồn tại hoặc đã được chuyển. Gọi ngay để đặt xe hoặc quay về trang chủ.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/" className="rounded-xl bg-brand-600 px-6 py-3 text-center font-semibold text-white hover:bg-brand-700">
                    Về trang chủ
                </Link>
                <a
                    href={`tel:${site.phones[0].tel}`}
                    className="rounded-xl px-6 py-3 text-center font-semibold text-neutral-800 ring-1 ring-neutral-300 dark:text-white dark:ring-neutral-700"
                >
                    Gọi {site.phones[0].display}
                </a>
            </div>
        </section>
    );
}
