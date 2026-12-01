// shadcn/ui – Skeleton (https://ui.shadcn.com/docs/components/skeleton), đổi màu bg-accent sang neutral vì dự án không dùng theme token của shadcn.
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
    return <div data-slot="skeleton" className={cn("animate-pulse rounded-md bg-neutral-200 dark:bg-neutral-800", className)} {...props} />;
}
