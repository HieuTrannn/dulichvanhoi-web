import { Skeleton } from "@/components/ui/skeleton";
import { getI18n } from "@/i18n/server";

/** Khung chờ khi mở trang chi tiết điểm đến: cùng bố cục với trang thật để không bị nhảy giao diện. */
export default async function Loading() {
    const { t } = await getI18n();
    return (
        <div role="status" aria-label={t.detail.loading}>
            <Skeleton className="h-[45vh] rounded-none md:h-[55vh]" />
            <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 md:px-8">
                <div className="grid gap-4 sm:grid-cols-2">
                    {Array.from({ length: 4 }, (_, i) => (
                        <Skeleton key={i} className="h-24 rounded-2xl" />
                    ))}
                </div>
                <div className="space-y-3">
                    <Skeleton className="h-8 w-2/3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    {Array.from({ length: 4 }, (_, i) => (
                        <Skeleton key={i} className="h-28 rounded-xl" />
                    ))}
                </div>
            </div>
        </div>
    );
}
