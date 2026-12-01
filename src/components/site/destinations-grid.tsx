"use client";

import { useState } from "react";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import { FocusCards } from "@/components/ui/focus-cards";
import type { Destination } from "@/data/site";

const INITIAL = 4;

export function DestinationsGrid({ destinations }: { destinations: Destination[] }) {
    const [expanded, setExpanded] = useState(false);
    const shown = expanded ? destinations : destinations.slice(0, INITIAL);

    return (
        <>
            <FocusCards cards={shown.map((d) => ({ title: d.name, subtitle: d.distance.split(",")[0], src: d.image, href: `/diem-den/${d.slug}` }))} />
            {destinations.length > INITIAL && (
                <div className="mt-8 flex justify-center">
                    <button
                        type="button"
                        onClick={() => setExpanded((v) => !v)}
                        aria-expanded={expanded}
                        className="inline-flex items-center gap-2 rounded-full border border-brand-500 px-6 py-3 font-semibold text-brand-700 transition hover:bg-brand-500 hover:text-white dark:text-brand-400 dark:hover:text-white"
                    >
                        {expanded ? "Thu gọn" : `Xem thêm ${destinations.length - INITIAL} điểm đến`}
                        {expanded ? <IconChevronUp className="size-5" aria-hidden="true" /> : <IconChevronDown className="size-5" aria-hidden="true" />}
                    </button>
                </div>
            )}
        </>
    );
}
