import type { SVGProps } from "react";

// Untitled UI free icons không có logo Zalo/Messenger nên vẽ bản đơn giản.
export const ZaloIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
        <circle cx="24" cy="24" r="24" fill="#0068FF" />
        <text x="24" y="29" fill="#fff" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700" textAnchor="middle">
            Zalo
        </text>
    </svg>
);

export const MessengerIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
        <defs>
            <linearGradient id="msg-g" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#0099FF" />
                <stop offset="0.6" stopColor="#A033FF" />
                <stop offset="1" stopColor="#FF5280" />
            </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="24" fill="url(#msg-g)" />
        <path d="M24 11c-7.5 0-13 5.4-13 12.3 0 3.9 1.8 7.2 4.7 9.4V38l4.3-2.4c1.3.4 2.6.6 4 .6 7.5 0 13-5.4 13-12.3S31.5 11 24 11Z" fill="#fff" />
        <path d="m15.5 27 6-6.5 3.3 3.3 6-3.3-6 6.5-3.3-3.3-6 3.3Z" fill="url(#msg-g)" />
    </svg>
);
