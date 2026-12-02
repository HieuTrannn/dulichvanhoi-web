// Chạy: npm test. Bắt lỗi quên dịch khi thêm/sửa nội dung ở site.ts.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carsEn, destinationsEn, offeringsEn, servicesEn } from "../data/site.en.ts";
import { cars, destinations, offerings, services } from "../data/site.ts";
import { fmt, localePath } from "./config.ts";
import { getContent } from "./content.ts";

test("bản tiếng Anh đủ xe, dịch vụ, điểm đến và số điểm tham quan", () => {
    for (const c of cars) {
        const t = carsEn[c.slug];
        assert.ok(t, `thiếu bản dịch xe ${c.slug}`);
        assert.equal(t.facts.length, c.facts.length, `lệch số dòng thông số xe ${c.slug}`);
        assert.equal(t.amenities.length, c.amenities.length, `lệch số tiện ích xe ${c.slug}`);
        assert.equal(t.intro.length, c.intro.length, `lệch số đoạn giới thiệu xe ${c.slug}`);
        if (c.gallery.length) assert.equal(t.galleryAlt?.length, c.gallery.length, `thiếu mô tả ảnh tiếng Anh xe ${c.slug}`);
    }
    assert.equal(offeringsEn.length, offerings.length);
    assert.equal(servicesEn.length, services.length);
    for (const d of destinations) {
        const t = destinationsEn[d.slug];
        assert.ok(t, `thiếu bản dịch điểm đến ${d.slug}`);
        assert.equal(t.highlights.length, d.highlights.length, `lệch số điểm tham quan ở ${d.slug}`);
    }
});

test("ghép nội dung tiếng Anh giữ ảnh, đổi chữ", () => {
    const en = getContent("en");
    const d = en.destinations.find((x) => x.slug === "vung-tau");
    assert.equal(d.name, "Vung Tau");
    assert.equal(d.image, "/images/diem-den/vung-tau.webp");
    assert.equal(d.highlights[0].image, "/images/diem-den/vung-tau/0.webp");
    assert.equal(en.site.phones.length, 2);
    assert.equal(getContent("vi").destinations[0].name, "Vũng Tàu");
});

test("đường dẫn theo ngôn ngữ", () => {
    assert.equal(localePath("vi", "/#xe"), "/#xe");
    assert.equal(localePath("en", "/"), "/en");
    assert.equal(localePath("en", "/#xe"), "/en#xe");
    assert.equal(localePath("en", "/diem-den/vung-tau"), "/en/diem-den/vung-tau");
    assert.equal(fmt("Đặt xe đi {name}", { name: "Đà Lạt" }), "Đặt xe đi Đà Lạt");
});
