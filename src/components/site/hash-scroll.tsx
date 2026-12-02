"use client";

import { useEffect } from "react";

/**
 * Bấm lại một link neo (VD "Đặt xe ngay" → #dat-xe) khi URL đã có sẵn đúng neo đó: URL không đổi nên
 * Next.js không cuộn nữa. Trường hợp này tự cuộn tới phần tử. Gắn một lần trong layout.
 */
export const HashScroll = () => {
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const a = e.target instanceof Element ? e.target.closest("a[href*='#']") : null;
            if (!(a instanceof HTMLAnchorElement)) return;
            const url = new URL(a.href);
            // Chỉ xử lý neo trên chính trang này và trùng neo hiện tại; các trường hợp khác để Next.js / trình duyệt lo.
            if (url.pathname !== location.pathname || !url.hash || url.hash !== location.hash) return;
            const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView(); // dùng scroll-behavior / scroll-padding đã khai báo trên <html>
        };
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, []);
    return null;
};
