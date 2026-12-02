"use client";

import { useState } from "react";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import { type FocusCard, FocusCards } from "@/components/ui/focus-cards";
import { fmt } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/vi";

const INITIAL = 4;

export function DestinationsGrid({ cards, t }: { cards: FocusCard[]; t: Dictionary["destinationsGrid"] }) {
    const [expanded, setExpanded] = useState(false);
    const shown = expanded ? cards : cards.slice(0, INITIAL);

    return (
        <>
            <FocusCards cards={shown} />
            {cards.length > INITIAL && (
                <div className="mt-8 flex justify-center">
                    <button
                        type="button"
                        onClick={() => setExpanded((v) => !v)}
                        aria-expanded={expanded}
                        className="inline-flex items-center gap-2 rounded-full border border-brand-500 px-6 py-3 font-semibold text-brand-700 transition hover:bg-brand-500 hover:text-white dark:text-brand-400 dark:hover:text-white"
                    >
                        {expanded ? t.less : fmt(t.more, { n: cards.length - INITIAL })}
                        {expanded ? <IconChevronUp className="size-5" aria-hidden="true" /> : <IconChevronDown className="size-5" aria-hidden="true" />}
                    </button>
                </div>
            )}
        </>
    );
}
