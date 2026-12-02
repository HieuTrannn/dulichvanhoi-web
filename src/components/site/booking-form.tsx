"use client";

import { type FormEvent, type ReactNode, useState } from "react";
import { IconCircleCheck, IconLoader2 } from "@tabler/icons-react";
import { DateInput, Input, Label, Select, Textarea } from "@/components/ui/input";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/vi";
import { cn } from "@/lib/utils";

const Field = ({ id, label, required, className, children }: { id: string; label: string; required?: boolean; className?: string; children: ReactNode }) => (
    <div className={cn("flex flex-col gap-2", className)}>
        <Label htmlFor={id}>
            {label}
            {required && <span className="text-brand-600"> *</span>}
        </Label>
        {children}
    </div>
);

/** `cars`: `value` là tên xe tiếng Việt (gửi đi), `label` hiển thị theo ngôn ngữ, `slug` để slider chọn sẵn xe. */
export const BookingForm = ({ t, cars, lang }: { t: Dictionary["form"]; cars: { slug: string; value: string; label: string }[]; lang: Locale }) => {
    const [tripType, setTripType] = useState("trong-ngay");
    const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus("sending");
        try {
            const res = await fetch("/api/lien-he", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), lang }),
            });
            if (!res.ok) throw new Error();
            form.reset();
            setStatus("ok");
        } catch {
            setStatus("error");
        }
    };

    if (status === "ok")
        return (
            <div role="status" className="flex flex-col items-center gap-3 rounded-2xl bg-green-50 p-8 text-center dark:bg-green-950/40">
                <IconCircleCheck className="size-12 text-green-600" aria-hidden="true" />
                <p className="text-lg font-semibold text-green-700 dark:text-green-400">{t.successTitle}</p>
                <p className="text-neutral-600 dark:text-neutral-300">{t.successText}</p>
                <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 rounded-lg px-4 py-2 font-semibold text-brand-700 ring-1 ring-brand-300 dark:text-brand-400"
                >
                    {t.again}
                </button>
            </div>
        );

    return (
        <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label={t.name} required>
                <Input id="name" name="name" placeholder={t.namePlaceholder} required autoComplete="name" maxLength={100} />
            </Field>
            <Field id="phone" label={t.phone} required>
                <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder={t.phonePlaceholder}
                    required
                    autoComplete="tel"
                    // Số Việt Nam (0… / +84…) hoặc số quốc tế bắt đầu bằng + cho khách nước ngoài; server kiểm tra lại.
                    pattern="(\+?84|0)[0-9 .\-]{9,14}|\+[0-9 .\-]{8,20}"
                    title={t.phoneTitle}
                />
            </Field>
            <Field id="car" label={t.car} className="sm:col-span-2">
                <Select id="car" name="car" defaultValue="">
                    <option value="">{t.carNone}</option>
                    {cars.map((c) => (
                        <option key={c.slug} value={c.value} data-slug={c.slug}>
                            {c.label}
                        </option>
                    ))}
                </Select>
            </Field>

            <fieldset className="flex flex-col gap-3 sm:col-span-2">
                <legend className="mb-3 text-sm font-medium text-black dark:text-white">{t.tripType}</legend>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                    {[
                        ["trong-ngay", t.sameDay],
                        ["nhieu-ngay", t.multiDay],
                    ].map(([value, label]) => (
                        <label key={value} className="flex cursor-pointer items-center gap-2 text-neutral-700 dark:text-neutral-200">
                            <input
                                type="radio"
                                name="tripType"
                                value={value}
                                checked={tripType === value}
                                onChange={() => setTripType(value)}
                                className="size-4 accent-brand-600"
                            />
                            {label}
                        </label>
                    ))}
                </div>
            </fieldset>

            <Field id="startDate" label={t.startDate} required>
                <DateInput id="startDate" name="startDate" required />
            </Field>
            {tripType === "nhieu-ngay" ? (
                <Field id="endDate" label={t.endDate} required>
                    <DateInput id="endDate" name="endDate" required />
                </Field>
            ) : (
                <div className="hidden sm:block" />
            )}

            <Field id="pickup" label={t.pickup} required>
                <Input id="pickup" name="pickup" placeholder={t.pickupPlaceholder} required maxLength={200} />
            </Field>
            <Field id="dropoff" label={t.dropoff} required>
                <Input id="dropoff" name="dropoff" placeholder={t.dropoffPlaceholder} required maxLength={200} />
            </Field>
            <Field id="note" label={t.note} className="sm:col-span-2">
                <Textarea id="note" name="note" placeholder={t.notePlaceholder} rows={3} maxLength={1000} />
            </Field>

            {/* Bẫy chống bot spam: người thật không thấy ô này */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <div className="flex flex-col gap-3 sm:col-span-2">
                <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group/btn relative flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 font-semibold text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] transition hover:brightness-110 disabled:opacity-60"
                >
                    {status === "sending" && <IconLoader2 className="size-5 animate-spin" aria-hidden="true" />}
                    {t.submit}
                    <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-white to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
                </button>
                {status === "error" && (
                    <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                        {t.error}
                    </p>
                )}
            </div>
        </form>
    );
};
