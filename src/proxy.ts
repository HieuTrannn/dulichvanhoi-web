import { type NextRequest, NextResponse } from "next/server";

// Trang nằm trong app/[lang]. Tiếng Việt giữ đường dẫn cũ không tiền tố (/diem-den/x → phục vụ bởi /vi/diem-den/x),
// tiếng Anh nằm dưới /en. Ai gõ /vi/... thì chuyển về đường dẫn gốc để mỗi trang chỉ có một địa chỉ (tốt cho SEO).
export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    if (pathname === "/en" || pathname.startsWith("/en/")) return;

    const url = request.nextUrl.clone();
    if (pathname === "/vi" || pathname.startsWith("/vi/")) {
        url.pathname = pathname.slice(3) || "/";
        return NextResponse.redirect(url, 308);
    }
    url.pathname = `/vi${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
}

export const config = {
    // Bỏ qua API, file nội bộ của Next và mọi file có đuôi (ảnh, icon.png, sitemap.xml, robots.txt...).
    matcher: ["/((?!api|_next|.*\\..*).*)"],
};
