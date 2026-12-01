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

test("honeypot", () => assert.equal(buildLead({ ...ok, website: "x" }), "spam"));
