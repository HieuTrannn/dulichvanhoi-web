export type Lead = {
    name: string;
    phone: string;
    car: string;
    tripType: "trong-ngay" | "nhieu-ngay";
    startDate: string;
    endDate: string;
    pickup: string;
    dropoff: string;
    note: string;
    /** Ngôn ngữ trang khách dùng khi gửi form. */
    lang: "vi" | "en";
    createdAt: string;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);

/** Kiểm tra dữ liệu từ form. Trả về null nếu không hợp lệ, "spam" nếu dính bẫy honeypot. */
export function buildLead(body: unknown): Lead | null | "spam" {
    if (!body || typeof body !== "object") return null;
    const b = body as Record<string, unknown>;
    if (str(b.website, 200)) return "spam";

    const lead: Lead = {
        name: str(b.name, 100),
        phone: str(b.phone, 20).replace(/[\s.-]/g, ""),
        car: str(b.car, 100),
        tripType: b.tripType === "nhieu-ngay" ? "nhieu-ngay" : "trong-ngay",
        startDate: str(b.startDate, 10),
        endDate: str(b.endDate, 10),
        pickup: str(b.pickup, 200),
        dropoff: str(b.dropoff, 200),
        note: str(b.note, 1000),
        lang: b.lang === "en" ? "en" : "vi",
        createdAt: new Date().toISOString(),
    };
    if (!lead.name || !/^(?:(?:\+?84|0)\d{9,10}|\+\d{8,15})$/.test(lead.phone) || !isDate(lead.startDate) || !lead.pickup || !lead.dropoff) return null;
    if (lead.tripType === "nhieu-ngay" && (!isDate(lead.endDate) || lead.endDate < lead.startDate)) return null;
    if (lead.tripType === "trong-ngay") lead.endDate = "";
    return lead;
}

const vnDate = (d: string) => d.split("-").reverse().join("/");

type Translated = Partial<Pick<Lead, "pickup" | "dropoff" | "note">>;

/** `vi`: bản dịch tiếng Việt của các ô khách tự gõ (khách nước ngoài); hiện kèm nguyên văn để đối chiếu. */
export function formatLeadMessage(l: Lead, vi: Translated = {}) {
    const show = (k: keyof Translated) => (vi[k] && vi[k] !== l[k] ? `${vi[k]} (gốc: ${l[k]})` : l[k]);
    return [
        l.lang === "en" ? "🚐 KHÁCH ĐẶT XE MỚI (Khách nước ngoài)" : "🚐 KHÁCH ĐẶT XE MỚI",
        `👤 ${l.name}`,
        `📞 ${l.phone}`,
        `🚗 Xe: ${l.car || "Cần tư vấn"}`,
        l.tripType === "nhieu-ngay" ? `📅 ${vnDate(l.startDate)} → ${vnDate(l.endDate)}` : `📅 ${vnDate(l.startDate)} (đi về trong ngày)`,
        `📍 Đón: ${show("pickup")}`,
        `🏁 Đến/trả: ${show("dropoff")}`,
        l.note && `📝 ${show("note")}`,
    ]
        .filter(Boolean)
        .join("\n");
}
