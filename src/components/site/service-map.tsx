// Bản đồ khu vực phục vụ: hình dạng Việt Nam thật (kèm quần đảo Hoàng Sa, Trường Sa) tô theo màu thương hiệu, tuyến đường tỏa từ Đồng Nai.
// Phép chiếu tuyến tính theo Module:Location map/data/Vietnam: kinh độ 101.8 → 110.3, vĩ độ 24 → 8, khung 1200 × 2349.
import { getI18n } from "@/i18n/server";
import { HOANG_SA_BOX, TRUONG_SA_BOX, VN_INSET_ISLANDS, VN_LAND } from "./vietnam-shape";

const W = 1200;
const H = 2349;
const at = (lat: number, lon: number) => ({ x: ((lon - 101.8) / 8.5) * W, y: ((24 - lat) / 16) * H });

const hub = at(10.93, 107.24); // Long Khánh, Đồng Nai
const hcm = at(10.78, 106.7);
// Hà Nội, Đà Nẵng, Buôn Ma Thuột, Cần Thơ – đại diện các miền.
const points = { north: at(21.03, 105.85), central: at(16.05, 108.2), highlands: at(12.67, 108.04), west: at(10.03, 105.78) };
/** Đường cong nhẹ từ Đồng Nai tới điểm đích. */
const curve = (x: number, y: number) => `M${hub.x} ${hub.y} Q ${(hub.x + x) / 2 + (y - hub.y) * 0.12} ${(hub.y + y) / 2 - (x - hub.x) * 0.12} ${x} ${y}`;

// Viền chữ cùng màu nền để chữ nổi trên đất liền và đường kẻ.
const label = "fill-brand-900 font-bold [paint-order:stroke] stroke-brand-50 stroke-[16px] dark:fill-white dark:stroke-neutral-900";
const islandLabel = "fill-brand-800 font-semibold [paint-order:stroke] stroke-brand-50 stroke-[12px] dark:fill-brand-200 dark:stroke-neutral-900";

// Cắt bớt khoảng trống phía trên – trái của khung gốc.
const VIEW = { x: 30, y: 60, w: 1170, h: 2289 };

/** Chữ nhiều dòng trong SVG (nhãn quần đảo bản tiếng Anh có 2 dòng). */
const Lines = ({ lines, x, dy }: { lines: string[]; x: number; dy: number }) =>
    lines.map((line, i) => (
        <tspan key={line} x={x} dy={i ? dy : 0}>
            {line}
        </tspan>
    ));

export const ServiceMap = async () => {
    const { t } = await getI18n();
    const m = t.map;
    const spokes = (["north", "central", "highlands", "west"] as const).map((k) => ({ ...points[k], label: m[k] }));
    return (
        <figure className="mx-auto w-full max-w-md lg:w-fit lg:max-w-none">
            <svg
                viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
                role="img"
                aria-label={m.aria}
                className="h-auto w-full overflow-hidden rounded-3xl lg:h-[780px] lg:w-auto"
            >
                <defs>
                    <pattern id="map-grid" width="195" height="190" patternUnits="userSpaceOnUse" x={VIEW.x} y={VIEW.y}>
                        <path d="M195 0H0V190" fill="none" strokeWidth="3" className="stroke-brand-200/70 dark:stroke-neutral-800" />
                    </pattern>
                </defs>
                <rect x={VIEW.x} y={VIEW.y} width={VIEW.w} height={VIEW.h} className="fill-brand-50 dark:fill-neutral-900" />
                <rect x={VIEW.x} y={VIEW.y} width={VIEW.w} height={VIEW.h} fill="url(#map-grid)" />

                {/* Lãnh thổ: tô + viền cùng màu để xoá đường ranh giới tỉnh */}
                <path
                    d={VN_LAND}
                    strokeWidth="3"
                    strokeLinejoin="round"
                    className="fill-brand-200 stroke-brand-200 dark:fill-brand-900 dark:stroke-brand-900"
                />

                {/* Khung và đảo của quần đảo Hoàng Sa, Trường Sa */}
                <rect
                    x={HOANG_SA_BOX.x}
                    y={HOANG_SA_BOX.y}
                    width={HOANG_SA_BOX.w}
                    height={HOANG_SA_BOX.h}
                    rx="10"
                    fill="none"
                    strokeWidth="4"
                    strokeDasharray="12 8"
                    className="stroke-brand-400"
                />
                <path d={TRUONG_SA_BOX} fill="none" strokeWidth="4" strokeDasharray="12 8" strokeLinejoin="round" className="stroke-brand-400" />
                <path d={VN_INSET_ISLANDS} strokeWidth="3" className="fill-brand-500 stroke-brand-600 dark:fill-brand-400 dark:stroke-brand-300" />
                <text x={HOANG_SA_BOX.x + HOANG_SA_BOX.w} y={HOANG_SA_BOX.y + HOANG_SA_BOX.h + 60} textAnchor="end" fontSize="48" className={islandLabel}>
                    <Lines lines={m.hoangSa} x={HOANG_SA_BOX.x + HOANG_SA_BOX.w} dy={54} />
                </text>
                <text x="1025" y="2125" textAnchor="middle" fontSize="46" className={islandLabel}>
                    <Lines lines={m.truongSa} x={1025} dy={52} />
                </text>

                {spokes.map((s) => (
                    <path
                        key={s.label}
                        d={curve(s.x, s.y)}
                        fill="none"
                        strokeWidth="14"
                        strokeDasharray="36 28"
                        strokeLinecap="round"
                        className="animate-map-dash stroke-brand-700 dark:stroke-brand-400"
                    />
                ))}
                <path d={`M${hub.x} ${hub.y} L${hcm.x} ${hcm.y}`} strokeWidth="24" strokeLinecap="round" className="stroke-brand-500" />

                {spokes.map((s) => (
                    <g key={s.label}>
                        <circle cx={s.x} cy={s.y} r="26" strokeWidth="9" className="fill-brand-800 stroke-white dark:fill-brand-300 dark:stroke-neutral-900" />
                        <text x={s.x - 40} y={s.y + 25} textAnchor="end" fontSize="72" className={label}>
                            {s.label}
                        </text>
                    </g>
                ))}

                <circle cx={hcm.x} cy={hcm.y} r="30" strokeWidth="10" className="fill-brand-800 stroke-white dark:stroke-neutral-900" />
                <text x={hcm.x - 40} y={hcm.y + 25} textAnchor="end" fontSize="72" className={label}>
                    {m.hcm}
                </text>

                <circle cx={hub.x} cy={hub.y} r="110" className="animate-pulse fill-brand-400/40" />
                <circle cx={hub.x} cy={hub.y} r="40" strokeWidth="14" className="fill-brand-500 stroke-white dark:stroke-neutral-900" />
                <rect x={hub.x + 30} y={hub.y - 175} width="370" height="124" rx="62" className="fill-brand-700" />
                <text x={hub.x + 215} y={hub.y - 88} textAnchor="middle" fontSize="72" fontWeight="700" fill="#fff">
                    {m.hub}
                </text>
            </svg>
            <figcaption className="mt-2 text-center text-xs text-neutral-500 dark:text-neutral-400">
                {m.credit}{" "}
                <a href="https://commons.wikimedia.org/wiki/File:Vietnam_location_map.svg" target="_blank" rel="noopener nofollow" className="underline">
                    Uwe Dedering
                </a>{" "}
                / Wikimedia Commons, CC BY-SA 3.0
            </figcaption>
        </figure>
    );
};
