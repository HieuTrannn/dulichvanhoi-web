// Dán vào Google Sheet: Tiện ích mở rộng → Apps Script, rồi Triển khai → Ứng dụng web
// (Thực thi với: Tôi, Ai có quyền truy cập: Bất kỳ ai). Copy URL /exec vào SHEETS_WEBHOOK_URL.
function doPost(e) {
    const d = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0)
        sheet.appendRow(["Thời gian", "Họ tên", "SĐT", "Xe", "Hình thức", "Ngày đi", "Ngày về", "Điểm đón", "Điểm đến/trả", "Ghi chú"]);
    sheet.appendRow([
        new Date(d.createdAt),
        d.name,
        "'" + d.phone,
        d.car,
        d.tripType === "nhieu-ngay" ? "Nhiều ngày" : "Trong ngày",
        d.startDate,
        d.endDate,
        d.pickup,
        d.dropoff,
        d.note,
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
