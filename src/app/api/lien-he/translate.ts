// shortcut: cổng Google Dịch không chính thức (client=gtx), không cần key nhưng Google có thể chặn bất cứ lúc nào;
// khi lỗi thì trả nguyên văn để tin Zalo vẫn gửi được. Cần ổn định hơn thì chuyển sang Google Cloud Translation API.
const ENDPOINT = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=vi&dt=t&q=";

/** Dịch sang tiếng Việt; lỗi hoặc quá 4 giây thì trả lại nguyên văn. */
export async function toVietnamese(text: string): Promise<string> {
    if (!text) return text;
    try {
        const res = await fetch(ENDPOINT + encodeURIComponent(text), { signal: AbortSignal.timeout(4000) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        // Kết quả dạng [[["câu đã dịch", "câu gốc", ...], ...], ...]
        const data: unknown = await res.json();
        const segments = Array.isArray(data) && Array.isArray(data[0]) ? (data[0] as unknown[][]) : [];
        const out = segments
            .map((s) => (typeof s?.[0] === "string" ? s[0] : ""))
            .join("")
            .trim();
        return out || text;
    } catch (e) {
        console.warn("[lien-he] dịch lỗi, gửi nguyên văn:", e);
        return text;
    }
}
