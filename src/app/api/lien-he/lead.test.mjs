// Chạy: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { buildLead, formatLeadMessage } from "./lead.ts";

const ok = { name: "An", phone: "0909 123 456", tripType: "trong-ngay", startDate: "2027-01-02", pickup: "Biên Hòa", dropoff: "Vũng Tàu" };

test("lead hợp lệ", () => {
    const l = buildLead(ok);
    assert.equal(l.phone, "0909123456");
    assert.equal(l.endDate, "");
    assert.match(formatLeadMessage(l), /0909123456/);
});

test("từ chối dữ liệu sai", () => {
    assert.equal(buildLead(null), null);
    assert.equal(buildLead({ ...ok, phone: "123" }), null);
    assert.equal(buildLead({ ...ok, startDate: "" }), null);
    assert.equal(buildLead({ ...ok, tripType: "nhieu-ngay", endDate: "2027-01-01" }), null); // về trước ngày đi
});

test("khách bản tiếng Anh, số quốc tế", () => {
    const l = buildLead({ ...ok, phone: "+1 415 555 0123", lang: "en" });
    assert.equal(l.phone, "+14155550123");
    assert.equal(l.lang, "en");
    assert.match(formatLeadMessage(l), /\(Khách nước ngoài\)/);
    assert.equal(buildLead(ok).lang, "vi");
    assert.doesNotMatch(formatLeadMessage(buildLead(ok)), /Khách nước ngoài/);
    // Bản dịch hiện kèm nguyên văn; ô không có bản dịch (hoặc dịch y hệt) giữ nguyên.
    const msg = formatLeadMessage({ ...l, note: "pick up at 8am" }, { pickup: "Biên Hòa", note: "đón lúc 8 giờ sáng" });
    assert.match(msg, /📝 đón lúc 8 giờ sáng \(gốc: pick up at 8am\)/);
    assert.match(msg, /📍 Đón: Biên Hòa$/m);
    assert.match(msg, /🏁 Đến\/trả: Vũng Tàu$/m);
    assert.equal(buildLead({ ...ok, phone: "+12" }), null);
});

test("honeypot", () => assert.equal(buildLead({ ...ok, website: "x" }), "spam"));
