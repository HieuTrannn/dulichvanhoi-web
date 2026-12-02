import { NextResponse } from "next/server";
import { buildLead, formatLeadMessage } from "./lead";
import { toVietnamese } from "./translate";

// Zalo Bot Platform (bot.zaloplatforms.com): API kiểu Telegram, token đặt trong URL.
const ZALO_API = "https://bot-api.zaloplatforms.com";

export async function POST(req: Request) {
    const body = await req.json().catch(() => null);
    const lead = buildLead(body);
    if (lead === "spam") return NextResponse.json({ ok: true }); // giả vờ thành công với bot
    if (!lead) return NextResponse.json({ ok: false, error: "Thông tin chưa hợp lệ" }, { status: 400 });

    const { ZALO_BOT_TOKEN, ZALO_CHAT_ID, SHEETS_WEBHOOK_URL } = process.env;
    const tasks: Promise<void>[] = [];
    // ZALO_CHAT_ID có thể gồm nhiều người nhận, cách nhau bằng dấu phẩy: "id1,id2".
    const chatIds = (ZALO_CHAT_ID ?? "")
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean);
    if (!ZALO_BOT_TOKEN || !chatIds.length) console.warn("[lien-he] Bỏ qua Zalo: thiếu ZALO_BOT_TOKEN hoặc ZALO_CHAT_ID");
    else {
        // Khách nước ngoài: dịch các ô khách tự gõ sang tiếng Việt cho người nhận tin (Google Sheet vẫn lưu nguyên văn).
        const text =
            lead.lang === "en"
                ? Promise.all([toVietnamese(lead.pickup), toVietnamese(lead.dropoff), toVietnamese(lead.note)]).then(([pickup, dropoff, note]) =>
                      formatLeadMessage(lead, { pickup, dropoff, note }),
                  )
                : Promise.resolve(formatLeadMessage(lead));
        for (const chat_id of chatIds)
            tasks.push(
                text
                    .then((t) =>
                        fetch(`${ZALO_API}/bot${ZALO_BOT_TOKEN}/sendMessage`, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ chat_id, text: t }),
                        }),
                    )
                    .then(async (r) => {
                        // Zalo báo lỗi bằng {"ok": false, ...} kể cả khi HTTP 200, nên phải đọc nội dung.
                        const res = await r.json().catch(() => null);
                        if (!r.ok || !res?.ok) throw new Error(`Zalo chat_id ${chat_id}: ${res?.error_code ?? r.status} ${res?.description ?? ""}`);
                    }),
            );
    }
    if (SHEETS_WEBHOOK_URL)
        tasks.push(
            fetch(SHEETS_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }).then((r) => {
                if (!r.ok) throw new Error(`Google Sheets: HTTP ${r.status}`);
            }),
        );

    if (!tasks.length) {
        console.error("[lien-he] Chưa cấu hình ZALO_BOT_TOKEN/ZALO_CHAT_ID hoặc SHEETS_WEBHOOK_URL", lead);
        return NextResponse.json({ ok: false }, { status: 500 });
    }

    const results = await Promise.allSettled(tasks);
    results.forEach((r) => r.status === "rejected" && console.error("[lien-he] gửi lỗi:", r.reason, lead));
    // Chỉ cần 1 kênh nhận được là không mất khách.
    const delivered = results.some((r) => r.status === "fulfilled");
    return NextResponse.json({ ok: delivered }, { status: delivered ? 200 : 502 });
}
