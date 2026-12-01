# Dịch Vụ Xe Du Lịch Văn Hồi – Website

Website giới thiệu dịch vụ cho thuê xe du lịch hợp đồng (Fortuner 7 chỗ, Ford Transit 16 – 18 chỗ). Khách xem xe thật, xem điểm du lịch, gọi điện / nhắn Zalo / Messenger một chạm, hoặc gửi form tư vấn — thông tin được **gửi về Zalo qua Zalo Bot** và **lưu vào Google Sheets**.

## Công nghệ

| Phần | Dùng |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Giao diện | Tailwind CSS v4, component [Aceternity UI](https://ui.aceternity.com) (copy vào `src/components/ui`), icon [Tabler](https://tabler.io/icons) |
| Sáng / tối | `next-themes` (nút mặt trăng / mặt trời trên header) |
| Màu chủ đạo | `#0EC0C3` (`brand-500` trong `src/styles/globals.css`) |
| Thông báo | Zalo Bot Platform + Google Apps Script (Sheets) |
| Hosting | Vercel (gói Hobby miễn phí) |

## Chạy trên máy

```bash
npm install
cp .env.example .env.local   # điền biến môi trường (xem docs/huong-dan-trien-khai.md)
npm run dev                  # http://localhost:3000
npm test                     # kiểm tra xử lý dữ liệu form
npm run build                # build production
```

Cần Node.js 20 trở lên.

## Cấu trúc

```
src/
├── app/
│   ├── page.tsx                 # Trang chủ (tất cả section)
│   ├── diem-den/[slug]/page.tsx # Trang chi tiết từng điểm du lịch (SEO)
│   ├── api/lien-he/             # API nhận form → Zalo Bot + Google Sheets
│   ├── layout.tsx               # Header, footer, nút nổi, metadata SEO, JSON-LD
│   ├── sitemap.ts, robots.ts    # Sitemap & robots cho Google
│   └── icon.png, opengraph-image.jpg
├── components/
│   ├── ui/                      # Component Aceternity UI (đã chỉnh màu, tiếng Việt)
│   └── site/                    # Component riêng của website
├── data/site.ts                 # ⭐ TOÀN BỘ NỘI DUNG: số điện thoại, xe, điểm đến, đánh giá
└── styles/globals.css           # Màu thương hiệu, dark mode
public/images/                   # Logo, ảnh xe, ảnh điểm đến
docs/                            # Hướng dẫn triển khai + script Google Sheets
```

## Sửa nội dung

Hầu như mọi thứ nằm trong **`src/data/site.ts`**:

- `site` – tên, số điện thoại, link Zalo / Messenger / Facebook, địa chỉ.
- `cars` – 3 xe trong slider (ảnh ở `public/images/xe/`).
- `destinations` – 10 điểm du lịch; trang chủ hiện 4 điểm đầu, còn lại nằm sau nút "Xem thêm". Thứ tự trong mảng = thứ tự hiển thị.
- `reviews` – đánh giá khách hàng. **Hiện là nội dung mẫu — cần thay bằng đánh giá thật** (xin phép khách).

Đổi ảnh: chép file mới vào `public/images/...` (nên dùng `.webp` hoặc `.jpg`, ngang ~1200 – 1600px) rồi sửa đường dẫn trong `site.ts`.

## Ảnh điểm du lịch

Ảnh lấy từ [Wikimedia Commons](https://commons.wikimedia.org) theo giấy phép Creative Commons. Tên tác giả và giấy phép được ghi dưới ảnh ở trang chi tiết (trường `credit` trong `site.ts`) — **giữ nguyên phần ghi nguồn này** khi dùng ảnh. Nếu thay bằng ảnh tự chụp thì có thể xóa `credit`.

## Triển khai, SEO, Zalo Bot

Xem **[docs/huong-dan-trien-khai.md](docs/huong-dan-trien-khai.md)**.
