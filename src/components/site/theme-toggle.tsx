"use client";

import { IconMoon, IconSun } from "@tabler/icons-react";
import { useTheme } from "next-themes";

export const ThemeToggle = () => {
    const { resolvedTheme, setTheme } = useTheme();
    return (
        <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Đổi chế độ sáng / tối"
            title="Đổi chế độ sáng / tối"
            className="flex size-10 shrink-0 items-center justify-center rounded-full text-neutral-700 ring-1 ring-neutral-200 transition hover:bg-neutral-100 dark:text-neutral-200 dark:ring-neutral-700 dark:hover:bg-neutral-800"
        >
            {/* Hiện icon theo class .dark để không bị nháy khi tải trang */}
            <IconMoon className="size-5 dark:hidden" aria-hidden="true" />
            <IconSun className="hidden size-5 dark:block" aria-hidden="true" />
        </button>
    );
};
