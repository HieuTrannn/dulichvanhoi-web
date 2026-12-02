import { notFound } from "next/navigation";

// Đường dẫn không khớp trang nào: hiện trang 404 theo đúng ngôn ngữ (app/[lang]/not-found.tsx).
export default function CatchAll() {
    notFound();
}
