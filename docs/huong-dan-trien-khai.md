# Hướng dẫn triển khai website Xe Du Lịch Văn Hồi

Tài liệu gồm 4 phần, nên làm theo thứ tự:

1. [Tạo Zalo Bot nhận thông báo khách đặt xe](#1-zalo-bot--nhận-thông-báo-khi-khách-gửi-form)
2. [Lưu danh sách khách vào Google Sheets](#2-google-sheets--lưu-danh-sách-khách) (khuyên dùng, để không mất khách nếu Zalo lỗi)
3. [Deploy lên Vercel miễn phí](#3-deploy-lên-vercel)
4. [SEO – đưa website lên Google](#4-seo--đưa-website-lên-google)

Cuối tài liệu có bảng [xử lý sự cố](#5-xử-lý-sự-cố).

---

## Cách hệ thống hoạt động

```
Khách điền form  ──►  /api/lien-he (máy chủ Vercel)
                          │  kiểm tra dữ liệu, chặn bot spam
                          ├──►  Zalo Bot API  ──►  tin nhắn về Zalo của chủ xe
                          └──►  Google Apps Script  ──►  thêm 1 dòng vào Google Sheet
```

- Token Zalo Bot chỉ nằm trên máy chủ (biến môi trường), **không lộ ra trình duyệt**.
- Chỉ cần **1 trong 2 kênh** nhận được là form báo "gửi thành công" cho khách.
- Mỗi lỗi gửi được ghi vào log Vercel kèm thông tin khách, nên không mất dữ liệu.

---

## 1. Zalo Bot – nhận thông báo khi khách gửi form

Zalo Bot Platform hoạt động gần giống bot Telegram: bot có **token**, và gửi tin bằng API `sendMessage` tới một **chat_id**.

### Bước 1: Tạo bot, lấy token

1. Mở https://bot.zaloplatforms.com, đăng nhập bằng tài khoản Zalo.
2. Tạo bot mới (đặt tên, ví dụ: _Văn Hồi – Đặt xe_). Làm theo hướng dẫn trên trang.
3. Sau khi tạo, copy **Bot Token** — dạng `1234567890:AbCdEf...`.
    - Với một số loại bot, token được gửi trong **tin nhắn chào mừng** của bot trên Zalo.
4. Giữ token bí mật như mật khẩu. Ai có token đều gửi tin được dưới tên bot.

### Bước 2: Lấy chat_id của chủ xe

Bot chỉ nhắn được cho người **đã nhắn bot trước**.

1. Dùng **Zalo của người cần nhận thông báo** (chủ xe), tìm bot vừa tạo và gửi 1 tin bất kỳ, ví dụ `xin chào`.
2. Trên máy tính, chạy lệnh (thay `<TOKEN>`):

    ```bash
    curl -X POST "https://bot-api.zaloplatforms.com/bot<TOKEN>/getUpdates" \
         -H "Content-Type: application/json" -d '{"timeout": 30}'
    ```

    Windows PowerShell:

    ```powershell
    Invoke-RestMethod -Method Post -Uri "https://bot-api.zaloplatforms.com/bot<TOKEN>/getUpdates" -ContentType "application/json" -Body '{"timeout":30}' | ConvertTo-Json -Depth 10
    ```

3. Trong kết quả, tìm đoạn `"chat": { "id": "..." }` → giá trị `id` chính là **ZALO_CHAT_ID**.
    - Nếu kết quả rỗng: nhắn lại cho bot rồi chạy lệnh ngay sau đó (lệnh chờ tối đa 30 giây).
    - `getUpdates` **không chạy nếu bot đang cài webhook**. Website này không cần webhook. Nếu đã lỡ cài, gọi `deleteWebhook` trước:
      `curl -X POST "https://bot-api.zaloplatforms.com/bot<TOKEN>/deleteWebhook"`

### Bước 3: Thử gửi tin

```bash
curl -X POST "https://bot-api.zaloplatforms.com/bot<TOKEN>/sendMessage" \
     -H "Content-Type: application/json" \
     -d '{"chat_id": "<CHAT_ID>", "text": "Thử thông báo đặt xe"}'
```

Thấy tin nhắn trên Zalo là xong. Kết quả trả về `"ok": true`.

### Muốn nhiều người cùng nhận?

Mỗi người nhận làm lại **Bước 2** bằng Zalo của mình (nhắn bot 1 tin, lấy `chat_id`), rồi ghi tất cả vào `ZALO_CHAT_ID`, cách nhau bằng dấu phẩy:

```
ZALO_CHAT_ID=1234567890abcdef,fedcba0987654321
```

Mỗi người nhận một tin riêng. Một người lỗi (ví dụ chưa nhắn bot) thì những người còn lại vẫn nhận bình thường. Mỗi tin tính vào hạn mức tin nhắn hằng tháng của bot.

### Mẫu tin nhắn nhận được

```
🚐 KHÁCH ĐẶT XE MỚI
👤 Nguyễn Văn A
📞 0944601441
🚗 Xe: Ford Transit 16 chỗ
📅 20/12/2026 → 22/12/2026
📍 Đón: Long Khánh
🏁 Đến/trả: Đà Lạt
📝 12 người, đón 5h sáng
```

Muốn đổi nội dung tin: sửa hàm `formatLeadMessage` trong `src/app/api/lien-he/lead.ts`.

---

## 2. Google Sheets – lưu danh sách khách

1. Tạo một Google Sheet mới (ví dụ: _Khách đặt xe Văn Hồi_).
2. Menu **Tiện ích mở rộng → Apps Script**. Xóa code mẫu, dán toàn bộ nội dung file [`docs/google-apps-script.js`](google-apps-script.js), bấm **Lưu**.
3. Bấm **Triển khai → Tùy chọn triển khai mới**:
    - Loại: **Ứng dụng web**
    - Thực thi với tư cách: **Tôi**
    - Người có quyền truy cập: **Bất kỳ ai**
4. Bấm **Triển khai**, cấp quyền khi được hỏi (chọn tài khoản → _Nâng cao_ → _Đi tới …_).
5. Copy **URL ứng dụng web** (kết thúc bằng `/exec`) → đây là **SHEETS_WEBHOOK_URL**.

Mỗi lần khách gửi form, sheet có thêm 1 dòng: _Thời gian, Họ tên, SĐT, Xe, Hình thức, Ngày đi, Ngày về, Điểm đón, Điểm đến/trả, Ghi chú_.

> Nếu sửa script sau này: **Triển khai → Quản lý các bản triển khai → Chỉnh sửa → Phiên bản mới**. URL giữ nguyên.

---

## 3. Deploy lên Vercel

### Bước 1: Đưa code lên GitHub

```bash
git add .
git commit -m "Website Xe Du Lịch Văn Hồi"
git remote add origin https://github.com/<tai-khoan>/dulichvanhoi-web.git
git push -u origin main
```

`.env.local` đã nằm trong `.gitignore` nên token **không** bị đẩy lên GitHub.

### Bước 2: Import vào Vercel

1. Đăng nhập https://vercel.com bằng GitHub → **Add New… → Project** → chọn repo `dulichvanhoi-web` → **Import**.
2. Vercel tự nhận Next.js, không cần chỉnh Build Command.
3. Mở mục **Environment Variables**, thêm:

    | Tên                    | Giá trị                                                                                                             |
    | ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
    | `NEXT_PUBLIC_SITE_URL` | Tên miền chính thức, ví dụ `https://xedulichvanhoi.vn` (chưa có tên miền thì dùng `https://<ten-du-an>.vercel.app`) |
    | `ZALO_BOT_TOKEN`       | Token ở phần 1                                                                                                      |
    | `ZALO_CHAT_ID`         | chat_id ở phần 1; nhiều người nhận thì cách nhau bằng dấu phẩy                                                      |
    | `SHEETS_WEBHOOK_URL`   | URL `/exec` ở phần 2                                                                                                |

4. Bấm **Deploy**. Khoảng 1 – 2 phút sau sẽ có link `https://<ten-du-an>.vercel.app`.

### Bước 3: Gắn tên miền riêng (nên có, tốt cho SEO và uy tín)

Ví dụ dưới đây dùng tên miền `xedulichvanhoi.vn` mua ở **Hostinger**, thay bằng tên miền của bạn.

**3.1. Thêm tên miền vào Vercel**

1. Vercel → chọn Project → **Settings → Domains** → **Add Domain**.
2. Nhập `xedulichvanhoi.vn` → **Add**. Khi Vercel hỏi, chọn phương án thêm cả `www.xedulichvanhoi.vn` và **chuyển hướng www về tên miền chính** (khách gõ có hay không có `www` đều vào cùng một trang, tốt cho SEO).
3. Vercel báo **Invalid Configuration** và hiện bảng bản ghi DNS cần thêm, thường gồm:

    | Loại    | Tên (Name) | Giá trị (Value)                                        |
    | ------- | ---------- | ------------------------------------------------------ |
    | `A`     | `@`        | địa chỉ IP Vercel hiển thị (ví dụ `76.76.21.21`)       |
    | `CNAME` | `www`      | giá trị Vercel hiển thị (ví dụ `cname.vercel-dns.com`) |

    Luôn **copy đúng giá trị trên màn hình Vercel**: Vercel có thể cấp IP / CNAME riêng cho từng dự án, khác ví dụ ở trên.

Giữ tab này mở, sang Hostinger làm tiếp.

**3.2. Sửa DNS trên Hostinger**

1. Đăng nhập https://hpanel.hostinger.com → **Tên miền (Domains)** → chọn `xedulichvanhoi.vn` → **DNS / Nameservers** (Quản lý bản ghi DNS).
2. Kiểm tra mục **Nameservers** đang là của Hostinger (dạng `ns1.dns-parking.com`, `ns2.dns-parking.com`). Nếu không phải, chọn **Change nameservers → Use Hostinger nameservers** thì bảng bản ghi bên dưới mới có tác dụng.
3. Trong bảng **DNS records**, **xoá** các bản ghi cũ trùng tên (Hostinger tạo sẵn để trỏ về trang chờ của Hostinger):
    - bản ghi `A` có Name `@`
    - bản ghi `CNAME` (hoặc `A`) có Name `www`
    - bản ghi `AAAA` có Name `@` hoặc `www` nếu có (để lại sẽ làm một số máy vào nhầm trang chờ)
4. **Thêm** 2 bản ghi mới theo bảng Vercel:
    - Type `A`, Name `@`, Points to: IP của Vercel, TTL để mặc định (hoặc `3600`).
    - Type `CNAME`, Name `www`, Target: giá trị CNAME của Vercel.
5. **Không xoá** các bản ghi `MX`, `TXT` nếu bạn dùng email theo tên miền (ví dụ email Hostinger), nếu không sẽ mất email.

**3.3. Chờ xác nhận**

- Quay lại tab Vercel → Domains, bấm **Refresh**. Thường 5 – 30 phút là hiện **Valid Configuration**, chậm nhất có thể tới 24 – 48 giờ (tên miền `.vn` mới mua đôi khi chậm hơn).
- Vercel tự cấp **HTTPS (SSL) miễn phí** khi tên miền hợp lệ, không cần mua SSL ở Hostinger.
- Kiểm tra DNS đã trỏ đúng: mở https://dnschecker.org, nhập tên miền, chọn loại `A` → thấy IP của Vercel ở hầu hết các nơi là được.

**3.4. Cập nhật website theo tên miền mới**

1. Vercel → **Settings → Environment Variables** → sửa `NEXT_PUBLIC_SITE_URL` thành `https://xedulichvanhoi.vn` (có `https://`, không có `/` ở cuối).
2. **Deployments** → bản mới nhất → **⋯ → Redeploy**. Biến này dùng cho sitemap, link chia sẻ Facebook/Zalo và dữ liệu Google, nên **phải đúng tên miền thật**.
3. Mở `https://xedulichvanhoi.vn/sitemap.xml` → các link phải bắt đầu bằng tên miền mới.

**Lỗi hay gặp**

| Hiện tượng                                        | Cách xử lý                                                                                                    |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Vercel báo **Invalid Configuration** quá 1 ngày   | Còn bản ghi `A`/`AAAA` cũ của Hostinger chưa xoá, hoặc nameserver không phải của Hostinger. Kiểm tra lại 3.2. |
| Vào tên miền vẫn thấy trang chờ của Hostinger     | DNS chưa cập nhật xong, hoặc trình duyệt nhớ trang cũ. Thử tab ẩn danh / 4G, đợi thêm.                        |
| Có `xedulichvanhoi.vn` nhưng `www` không vào được | Thiếu bản ghi `CNAME` cho `www`, hoặc chưa thêm `www` trong Vercel → Domains.                                 |
| Trình duyệt báo "Không an toàn"                   | SSL chưa cấp xong, đợi Vercel hiện Valid Configuration rồi thử lại.                                           |

### Bước 4: Kiểm tra sau khi deploy

- [ ] Gửi thử form → nhận được tin Zalo và có dòng mới trong Google Sheet.
- [ ] Trên điện thoại: bấm nút gọi → hiện 2 số, chạm vào gọi được; nút Zalo, Messenger mở đúng.
- [ ] Mở `https://<ten-mien>/sitemap.xml` → thấy danh sách link dùng đúng tên miền.
- [ ] Dán link website vào Zalo / Facebook → hiện ảnh logo và tiêu đề.

Mỗi lần `git push` lên nhánh `main`, Vercel tự build và cập nhật website.

### Bước 5 (tùy chọn): CI/CD bằng GitHub Actions

Repo có sẵn `.github/workflows/ci-cd.yml`:

| Sự kiện                            | Việc chạy                                                                                       |
| ---------------------------------- | ----------------------------------------------------------------------------------------------- |
| Mở / cập nhật Pull Request         | `npm test` + `npm run build`, sau đó deploy bản **Preview** (link hiện ở tab Actions → Summary) |
| Push / merge vào `main`            | `npm test` + `npm run build`, sau đó deploy **Production**                                      |
| Bấm **Run workflow** ở tab Actions | Deploy Production thủ công                                                                      |

Test hoặc build lỗi thì **không deploy**, website đang chạy không bị ảnh hưởng.

**Cài đặt (một lần):**

1. Tạo token: Vercel → avatar → **Account Settings → Tokens → Create**, đặt hạn dùng, sao chép token.
2. Lấy ID dự án: trên máy, trong thư mục dự án chạy
    ```bash
    npx vercel link
    ```
    rồi mở file `.vercel/project.json`: `orgId` và `projectId` là 2 giá trị cần lấy. Thư mục `.vercel` không đưa lên GitHub.
3. GitHub → repo → **Settings → Secrets and variables → Actions → New repository secret**, thêm 3 secret:

    | Tên                 | Giá trị        |
    | ------------------- | -------------- |
    | `VERCEL_TOKEN`      | token ở bước 1 |
    | `VERCEL_ORG_ID`     | `orgId`        |
    | `VERCEL_PROJECT_ID` | `projectId`    |

4. Tắt deploy tự động của Vercel để không bị deploy 2 lần: tạo file `vercel.json` ở gốc dự án:
    ```json
    { "git": { "deploymentEnabled": false } }
    ```
    commit và push. Từ đây chỉ GitHub Actions deploy.

Biến môi trường (`ZALO_BOT_TOKEN`, `SHEETS_WEBHOOK_URL`…) vẫn đặt trên Vercel như Bước 2; workflow tự tải về khi build. Chưa đặt 3 secret thì workflow vẫn chạy kiểm tra, chỉ bỏ qua bước deploy.

### Giới hạn gói miễn phí (Hobby)

Đủ dùng cho website doanh nghiệp nhỏ: băng thông 100 GB/tháng, form gửi qua serverless function. Gói Hobby dành cho **mục đích phi thương mại**. Nếu Vercel yêu cầu nâng cấp, có thể chuyển sang gói Pro, hoặc deploy lên Cloudflare (cần thêm adapter OpenNext).

---

## 4. SEO – đưa website lên Google

### Những gì website đã có sẵn

| Hạng mục                      | Chi tiết                                                                                           |
| ----------------------------- | -------------------------------------------------------------------------------------------------- |
| Tốc độ                        | Trang tạo sẵn dạng tĩnh (SSG), ảnh tự nén WebP/AVIF, font tự host                                  |
| Metadata                      | Tiêu đề, mô tả, từ khóa, `lang="vi"`, canonical cho từng trang                                     |
| Dữ liệu có cấu trúc (JSON-LD) | `AutoRental` (doanh nghiệp cho thuê xe), `TouristDestination` + `BreadcrumbList` cho từng điểm đến |
| Trang đích theo từ khóa       | 10 trang `/diem-den/...` nhắm từ khóa "thuê xe đi Vũng Tàu", "thuê xe đi Đà Lạt"…                  |
| Sitemap, robots               | `/sitemap.xml`, `/robots.txt` tự sinh                                                              |
| Chia sẻ mạng xã hội           | Ảnh Open Graph (logo) khi chia sẻ trên Zalo / Facebook                                             |
| Liên kết nội bộ               | Footer liên kết tới mọi trang điểm đến                                                             |
| Di động                       | Responsive điện thoại / iPad / PC                                                                  |

### Việc cần làm sau khi deploy (quan trọng nhất)

**1. Google Search Console** – báo cho Google biết website tồn tại

1. Vào https://search.google.com/search-console → **Thêm tài sản** → chọn **Tên miền** → xác minh bằng bản ghi DNS `TXT`.
2. Mục **Sơ đồ trang web** → nhập `sitemap.xml` → **Gửi**.
3. Mục **Kiểm tra URL** → dán link trang chủ → **Yêu cầu lập chỉ mục**. Làm tương tự với vài trang điểm đến.
4. Thường sau vài ngày đến 2 tuần, website bắt đầu xuất hiện trên Google.

**2. Google Business Profile (Google Maps)** – yếu tố mạnh nhất với tìm kiếm địa phương ("thuê xe Long Khánh", "thuê xe 16 chỗ gần đây")

1. Vào https://business.google.com → tạo hồ sơ doanh nghiệp: _Dịch Vụ Xe Du Lịch Văn Hồi_.
2. Danh mục: **Dịch vụ cho thuê xe** / **Dịch vụ xe đưa đón**.
3. Điền **tên, số điện thoại, địa chỉ giống hệt website** (NAP nhất quán), gắn link website, giờ mở cửa 24/7.
4. Đăng ảnh thật của xe, xác minh hồ sơ theo hướng dẫn của Google.
5. **Xin khách đánh giá trên Google Maps** sau mỗi chuyến. Số lượng và chất lượng đánh giá ảnh hưởng trực tiếp tới thứ hạng.

**3. Nội dung và liên kết**

- Thay đánh giá mẫu trong `src/data/site.ts` bằng **đánh giá thật**. Không tự đặt đánh giá giả: Google có thể phạt.
- Thường xuyên thêm ảnh thật của xe, của các chuyến đi.
- Muốn thêm điểm đến mới: thêm vào mảng `destinations`. Trang, sitemap và liên kết footer tự sinh.
- Đặt link website ở trang Facebook, Zalo OA, chữ ký tin nhắn, danh thiếp, các nhóm du lịch.
- Có thể đăng ký thêm các danh bạ doanh nghiệp Việt Nam (Trang Vàng, Cốc Cốc Maps, Bing Places).

**4. Theo dõi**

- Search Console → **Hiệu suất**: xem từ khóa khách dùng để tìm thấy website.
- Kiểm tra tốc độ: https://pagespeed.web.dev.
- Kiểm tra dữ liệu có cấu trúc: https://search.google.com/test/rich-results.

---

## 5. Xử lý sự cố

| Hiện tượng                                  | Nguyên nhân / cách xử lý                                                                                                           |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Form báo "Gửi chưa thành công"              | Chưa đặt biến môi trường trên Vercel, hoặc đặt rồi nhưng chưa **Redeploy**. Xem Vercel → Project → **Logs**, tìm dòng `[lien-he]`. |
| Có dòng trong Sheet nhưng không có tin Zalo | Sai `ZALO_BOT_TOKEN` / `ZALO_CHAT_ID`, hoặc chủ xe chưa từng nhắn bot. Thử lại lệnh `sendMessage` ở phần 1.                        |
| Có tin Zalo nhưng Sheet không có dòng       | Apps Script chưa triển khai với quyền "Bất kỳ ai", hoặc sửa script mà chưa tạo phiên bản triển khai mới.                           |
| `getUpdates` trả về rỗng                    | Nhắn bot lại rồi chạy ngay. Nếu bot có webhook, gọi `deleteWebhook` trước.                                                         |
| Sitemap hiện `localhost`                    | Chưa đặt `NEXT_PUBLIC_SITE_URL` trên Vercel. Đặt xong thì Redeploy.                                                                |
| Lỗi 429 từ Zalo                             | Gửi quá nhiều tin trong thời gian ngắn (khoảng 120 yêu cầu/phút). Bình thường không gặp.                                           |
