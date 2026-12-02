"use client";

// Lưới ảnh xe + khung xem ảnh lớn ngay trên trang (không mở tab mới), có nút Đóng, trước/sau.
// Nút "quay lại" của điện thoại cũng đóng khung: mở khung thì thêm một bước vào lịch sử trình duyệt.
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { IconChevronLeft, IconChevronRight, IconX } from "@tabler/icons-react";
import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/vi";

type Photo = { src: string; alt: string; width: number; height: number };

const navBtn =
    "absolute top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-lg transition hover:bg-white active:scale-95";

export function CarGallery({ images, t }: { images: Photo[]; t: Dictionary["carDetail"] }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const startX = useRef<number | null>(null);
    const [i, setI] = useState(0);
    const n = images.length;
    const go = (d: number) => setI((x) => (x + d + n) % n);

    const open = (k: number) => {
        setI(k);
        dialog.current?.showModal();
        history.pushState({ lightbox: true }, "");
    };
    // Nút Đóng / Esc / bấm nền: đóng khung, rồi bỏ bước lịch sử đã thêm khi mở.
    const onClose = () => {
        if (history.state?.lightbox) history.back();
    };

    useEffect(() => {
        const onPop = () => dialog.current?.open && dialog.current.close();
        addEventListener("popstate", onPop);
        return () => removeEventListener("popstate", onPop);
    }, []);

    const onPointerUp = (e: PointerEvent) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    };

    const photo = images[i];
    return (
        <>
            {/* Lưới so le (CSS columns): ảnh ngang và ảnh dọc giữ nguyên tỉ lệ, không bị cắt. */}
            <ul className="mt-5 columns-2 gap-3 md:columns-3">
                {images.map((g, k) => (
                    <li key={g.src} className="mb-3 break-inside-avoid">
                        <button
                            type="button"
                            onClick={() => open(k)}
                            aria-label={`${t.viewPhoto}: ${g.alt}`}
                            className="group block w-full cursor-zoom-in overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-900"
                        >
                            <Image
                                src={g.src}
                                alt={g.alt}
                                width={g.width}
                                height={g.height}
                                sizes="(min-width: 768px) 320px, 50vw"
                                className="h-auto w-full transition duration-300 group-hover:scale-[1.03]"
                            />
                        </button>
                    </li>
                ))}
            </ul>

            <dialog
                ref={dialog}
                onClose={onClose}
                onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
                onKeyDown={(e) => (e.key === "ArrowLeft" ? go(-1) : e.key === "ArrowRight" ? go(1) : null)}
                aria-label={t.gallery}
                className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-0 backdrop:bg-black/60 open:flex open:flex-col"
            >
                <div className="flex items-center justify-between gap-3 px-4 py-3 text-white">
                    <span className="text-sm font-semibold">
                        {i + 1} / {n}
                    </span>
                    <button
                        type="button"
                        onClick={() => dialog.current?.close()}
                        autoFocus
                        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-semibold text-neutral-900 shadow-lg transition hover:bg-neutral-100 active:scale-95"
                    >
                        <IconX className="size-5" aria-hidden="true" /> {t.close}
                    </button>
                </div>
                <div
                    className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-2 pb-2 select-none md:px-20"
                    onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
                    onPointerDown={(e) => (startX.current = e.clientX)}
                    onPointerUp={onPointerUp}
                    onPointerCancel={() => (startX.current = null)}
                >
                    <Image
                        key={photo.src}
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes="100vw"
                        draggable={false}
                        className="max-h-full w-auto max-w-full rounded-lg object-contain"
                    />
                    {n > 1 && (
                        <>
                            <button type="button" onClick={() => go(-1)} aria-label={t.prevPhoto} className={`${navBtn} left-2 md:left-6`}>
                                <IconChevronLeft className="size-6" aria-hidden="true" />
                            </button>
                            <button type="button" onClick={() => go(1)} aria-label={t.nextPhoto} className={`${navBtn} right-2 md:right-6`}>
                                <IconChevronRight className="size-6" aria-hidden="true" />
                            </button>
                        </>
                    )}
                </div>
                <p className="px-4 pb-4 text-center text-sm text-white/80">{photo.alt}</p>
            </dialog>
        </>
    );
}
