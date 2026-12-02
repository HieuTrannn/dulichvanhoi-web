import type { SVGProps } from "react";

// Untitled UI free icons không có logo Zalo nên vẽ bản đơn giản.
export const ZaloIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
        <circle cx="24" cy="24" r="24" fill="#0068FF" />
        <text x="24" y="29" fill="#fff" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700" textAnchor="middle">
            Zalo
        </text>
    </svg>
);
