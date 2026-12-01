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
        createdAt: new Date().toISOString(),
    };
    if (!lead.name || !/^(\+?84|0)\d{9,10}$/.test(lead.phone) || !isDate(lead.startDate) || !lead.pickup || !lead.dropoff) return null;
    if (lead.tripType === "nhieu-ngay" && (!isDate(lead.endDate) || lead.endDate < lead.startDate)) return null;
    if (lead.tripType === "trong-ngay") lead.endDate = "";
    return lead;
}

const vnDate = (d: string) => d.split("-").reverse().join("/");

export function formatLeadMessage(l: Lead) {
    return [
        "🚐 KHÁCH ĐẶT XE MỚI",
        `👤 ${l.name}`,
        `📞 ${l.phone}`,
        `🚗 Xe: ${l.car || "Cần tư vấn"}`,
        l.tripType === "nhieu-ngay" ? `📅 ${vnDate(l.startDate)} → ${vnDate(l.endDate)}` : `📅 ${vnDate(l.startDate)} (đi về trong ngày)`,
        `📍 Đón: ${l.pickup}`,
        `🏁 Đến/trả: ${l.dropoff}`,
        l.note && `📝 ${l.note}`,
    ]
        .filter(Boolean)
        .join("\n");
}
