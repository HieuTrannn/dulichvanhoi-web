"use client";

import { type FormEvent, type ReactNode, useState } from "react";
import { IconCircleCheck, IconLoader2 } from "@tabler/icons-react";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { cars } from "@/data/site";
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

export const BookingForm = () => {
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
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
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
                <p className="text-lg font-semibold text-green-700 dark:text-green-400">Đã gửi thông tin thành công!</p>
                <p className="text-neutral-600 dark:text-neutral-300">Chúng tôi sẽ gọi lại tư vấn cho bạn trong ít phút.</p>
                <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 rounded-lg px-4 py-2 font-semibold text-brand-700 ring-1 ring-brand-300 dark:text-brand-400"
                >
                    Gửi yêu cầu khác
                </button>
            </div>
        );

    return (
        <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Họ và tên" required>
                <Input id="name" name="name" placeholder="Nguyễn Văn A" required autoComplete="name" maxLength={100} />
            </Field>
            <Field id="phone" label="Số điện thoại" required>
                <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="09xx xxx xxx"
                    required
                    autoComplete="tel"
                    pattern="(\+?84|0)[0-9 .\-]{9,14}"
                    title="Số điện thoại Việt Nam, VD: 0944 601 441"
                />
            </Field>
            <Field id="car" label="Chọn xe" className="sm:col-span-2">
                <Select id="car" name="car" defaultValue="">
                    <option value="">Chưa chọn / cần tư vấn</option>
                    {cars.map((c) => (
                        <option key={c.slug} value={c.name}>
                            {c.name} ({c.color})
                        </option>
                    ))}
                </Select>
            </Field>

            <fieldset className="flex flex-col gap-3 sm:col-span-2">
                <legend className="mb-3 text-sm font-medium text-black dark:text-white">Hình thức thuê</legend>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                    {[
                        ["trong-ngay", "Đi về trong ngày"],
                        ["nhieu-ngay", "Nhiều ngày (có ngày về)"],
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

            <Field id="startDate" label="Ngày đi" required>
                <Input id="startDate" name="startDate" type="date" required />
            </Field>
            {tripType === "nhieu-ngay" ? (
                <Field id="endDate" label="Ngày về" required>
                    <Input id="endDate" name="endDate" type="date" required />
                </Field>
            ) : (
                <div className="hidden sm:block" />
            )}

            <Field id="pickup" label="Điểm đón" required>
                <Input id="pickup" name="pickup" placeholder="VD: Long Khánh, Đồng Nai" required maxLength={200} />
            </Field>
            <Field id="dropoff" label="Điểm đến / trả" required>
                <Input id="dropoff" name="dropoff" placeholder="VD: Vũng Tàu" required maxLength={200} />
            </Field>
            <Field id="note" label="Ghi chú" className="sm:col-span-2">
                <Textarea id="note" name="note" placeholder="Số người, giờ đón, yêu cầu thêm..." rows={3} maxLength={1000} />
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
                    Gửi yêu cầu tư vấn →
                    <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-white to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
                </button>
                {status === "error" && (
                    <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                        Gửi chưa thành công. Vui lòng kiểm tra lại thông tin, hoặc gọi điện / nhắn Zalo trực tiếp.
                    </p>
                )}
            </div>
        </form>
    );
};
