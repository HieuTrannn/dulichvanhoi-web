import { Skeleton } from "@/components/ui/skeleton";

/** Khung chờ trang chủ: banner chữ + ảnh. */
export default function Loading() {
    return (
        <div role="status" aria-label="Đang tải" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:px-8 md:py-16 lg:grid-cols-2 lg:py-24">
            <div className="space-y-5">
                <Skeleton className="h-7 w-52 rounded-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-2/3" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-4/5" />
                <div className="grid max-w-lg grid-cols-2 gap-3 pt-3">
                    {Array.from({ length: 4 }, (_, i) => (
                        <Skeleton key={i} className="h-12 rounded-xl" />
                    ))}
                </div>
            </div>
            <Skeleton className="mx-auto aspect-[4/3] w-full max-w-xl rounded-3xl lg:aspect-[4/5] lg:max-w-md" />
        </div>
    );
}
