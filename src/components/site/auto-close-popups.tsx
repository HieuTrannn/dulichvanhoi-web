"use client";

import { useEffect } from "react";

/** Đóng các popup <details data-autoclose> khi bấm ra ngoài hoặc nhấn Esc. Gắn một lần trong layout. */
export const AutoClosePopups = () => {
    useEffect(() => {
        const close = (e: Event) => {
            const esc = e instanceof KeyboardEvent;
            if (esc && e.key !== "Escape") return;
            document.querySelectorAll<HTMLDetailsElement>("details[data-autoclose][open]").forEach((d) => {
                if (esc || !d.contains(e.target as Node)) d.open = false;
            });
        };
        document.addEventListener("pointerdown", close);
        document.addEventListener("keydown", close);
        return () => {
            document.removeEventListener("pointerdown", close);
            document.removeEventListener("keydown", close);
        };
    }, []);
    return null;
};
