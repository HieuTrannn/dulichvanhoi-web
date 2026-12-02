// Toàn bộ nội dung website nằm ở đây. Sửa file này để đổi số điện thoại, xe, điểm đến, đánh giá.
// Ảnh: thay file trong public/images rồi sửa đường dẫn tương ứng (jpg/webp đều được).

export const site = {
    name: "Dịch Vụ Xe Du Lịch Văn Hồi",
    shortName: "Xe Du Lịch Văn Hồi",
    tagline: "Cho thuê xe du lịch hợp đồng 4 – 7 – 16 – 18 – 29 – 45 chỗ đời mới, tài xế kinh nghiệm, phục vụ 24/7",
    description:
        "Cho thuê xe du lịch hợp đồng Fortuner 7 chỗ, Ford Transit 16 chỗ, 18 chỗ tại Đồng Nai, TP.HCM đi Vũng Tàu, Phan Thiết, Đà Lạt, Nha Trang và các tỉnh. Xe đời mới, tài xế kinh nghiệm, giá cạnh tranh, phục vụ 24/7.",
    // Đặt NEXT_PUBLIC_SITE_URL trên Vercel bằng tên miền thật (vd: https://xedulichvanhoi.vn)
    // Tự thêm https:// nếu quên và bỏ "/" cuối, để build không lỗi "Invalid URL" và link không bị "//".
    url: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000").replace(/^(?!https?:\/\/)/, "https://").replace(/\/+$/, ""),
    // `tel` không có dấu cách, `display` để hiển thị.
    phones: [
        { display: "0944.601.441", tel: "0944601441" },
        { display: "0962.447.441", tel: "0962447441" },
    ],
    zalo: "https://zalo.me/0944601441",
    facebook: "https://www.facebook.com/tran.hoi.624703",
    // Theo hồ sơ doanh nghiệp trên Google Maps.
    address: { street: "F4/114B, ấp Nguyễn Huệ 2, QL20", locality: "Thống Nhất", region: "Đồng Nai", country: "VN" },
    // Hồ sơ doanh nghiệp Google: link chia sẻ (mở app Maps trên điện thoại), link viết đánh giá, toạ độ ghim,
    // và mã địa điểm (ftid) để bản đồ nhúng hiện thẻ tên doanh nghiệp thay vì chỉ một ghim trống.
    googleMaps: {
        name: "Du Lịch Văn Hồi 7 - 16 chỗ",
        placeId: "0x3174fbc674c3685d:0x8a8b6241836883f9",
        url: "https://maps.app.goo.gl/ax15PRsyzJsmN5s1A",
        review: "https://g.page/r/CfmDaINBYouKEBM/review",
        lat: 10.9932084,
        lng: 107.1539811,
    },
    heroImage: "/images/hero.webp",
    logo: "/images/logo-mark.webp",
};

export type Car = {
    slug: string;
    name: string;
    seats: number;
    color: string;
    /** Mô tả ngắn trên thanh xe dưới navbar. */
    use: string;
    image: string;
    /** Vị trí cắt ảnh trong thẻ 4:3 (CSS object-position), mặc định giữa. */
    imagePosition?: string;
    /** 3 dòng ngắn trên thẻ xe ở trang chủ. */
    specs: string[];
    /** Trang chi tiết /xe/<slug>: các đoạn giới thiệu kiểu bài viết. */
    intro: string[];
    /** Bảng thông số cơ bản. */
    facts: { label: string; value: string }[];
    /** Tiện ích nguyên bản theo đời xe (nguồn: tin ra mắt / thông số hãng). Khăn giấy, nước uống thêm chung ở từ điển. */
    amenities: string[];
    /** Ảnh nội thất/ngoại thất: chép file vào public/images/xe/<slug>/ rồi khai báo ở đây (alt mô tả ảnh). */
    gallery: { src: string; alt: string; width: number; height: number }[];
};

// Thứ tự hiển thị trong slider và ô chọn xe của form: 18 → 16 → 7 chỗ.
export const cars: Car[] = [
    {
        slug: "transit-18-cho",
        name: "Ford Transit 18 chỗ",
        seats: 18,
        color: "Trắng",
        use: "Đoàn đông, sự kiện",
        image: "/images/xe/transit-18-cho.webp",
        specs: ["Đời mới, ghế ngả thoải mái", "Cổng sạc USB, điều hòa trần", "Phù hợp công ty, đưa đón sự kiện"],
        intro: [
            "Ford Transit 18 chỗ thuộc thế hệ hoàn toàn mới, ra mắt tại Việt Nam từ tháng 7/2024, bản Premium+ — phiên bản cao cấp nhất của dòng Transit. Mui cao, khoang hành khách rộng, đứng thẳng người đi lại thoải mái.",
            "Xe phù hợp đoàn công ty, đưa đón sự kiện, đám cưới, hành hương hay du lịch nhóm đông người. Động cơ dầu 2.3L mạnh mẽ, tiết kiệm nhiên liệu, đi đường dài như Đà Lạt, Nha Trang vẫn êm và bền bỉ.",
        ],
        facts: [
            { label: "Đời xe", value: "Ford Transit thế hệ mới (từ 2024), bản Premium+" },
            { label: "Số chỗ", value: "18 chỗ" },
            { label: "Động cơ", value: "Dầu 2.3L, hộp số sàn 6 cấp" },
            { label: "Kích thước (D × R × C)", value: "5.998 × 2.068 × 2.775 mm" },
            { label: "Chiều dài cơ sở", value: "3.750 mm" },
            { label: "Màu xe", value: "Trắng" },
        ],
        amenities: [
            "Cửa trượt điện, lên xuống dễ dàng",
            "Điều hòa có cửa gió riêng cho từng ghế",
            "Cổng sạc USB cho hàng ghế sau",
            "Màn hình giải trí 12,3 inch",
            "Hộc đựng ly nước",
            "Giá để hành lý phía trên",
            "Hàng ghế cuối gập được, mở rộng chỗ để hành lý",
            "Túi khí, dây an toàn 3 điểm",
            "Kiểm soát hành trình thích ứng (ACC)",
            "Túi sơ cứu",
        ],
        gallery: [
            { src: "/images/xe/transit-18-cho/1-dau-xe.webp", alt: "Ford Transit 18 chỗ màu trắng nhìn từ phía trước", width: 870, height: 652 },
            { src: "/images/xe/transit-18-cho/2-than-xe.webp", alt: "Thân xe Ford Transit 18 chỗ nhìn ngang, mui cao", width: 820, height: 560 },
            { src: "/images/xe/transit-18-cho/3-duoi-xe.webp", alt: "Đuôi xe Ford Transit 18 chỗ VIP của Văn Hồi", width: 880, height: 800 },
            { src: "/images/xe/transit-18-cho/4-cua-len-xuong.webp", alt: "Cửa trượt và bậc lên xuống, nhìn vào khoang ghế", width: 870, height: 1120 },
            { src: "/images/xe/transit-18-cho/5-loi-di-hang-ghe.webp", alt: "Nội thất: lối đi giữa các hàng ghế bọc da màu kem", width: 870, height: 1161 },
        ],
    },
    {
        slug: "transit-16-cho",
        name: "Ford Transit 16 chỗ",
        seats: 16,
        color: "Bạc",
        use: "Nhóm bạn, công tác",
        image: "/images/xe/transit-16-cho-the.webp",
        specs: ["Khoang rộng, cốp chứa nhiều hành lý", "Điều hòa mát toàn xe", "Phù hợp đoàn du lịch, hành hương"],
        intro: [
            "Ford Transit 16 chỗ thuộc thế hệ hoàn toàn mới (ra mắt tại Việt Nam từ tháng 7/2024), bản Premium với lưới tản nhiệt lớn, đèn LED và mui cao. Khoang xe rộng rãi, ghế êm, cửa gió điều hòa riêng từng chỗ ngồi.",
            "Lựa chọn lý tưởng cho nhóm bạn, gia đình đông người, đoàn công tác hoặc hành hương 10 – 16 người. Cốp và giá hành lý rộng, chở thoải mái vali cho chuyến đi nhiều ngày.",
        ],
        facts: [
            { label: "Đời xe", value: "Ford Transit thế hệ mới (từ 2024), bản Premium" },
            { label: "Số chỗ", value: "16 chỗ" },
            { label: "Động cơ", value: "Dầu 2.3L, hộp số sàn 6 cấp" },
            { label: "Kích thước (D × R × C)", value: "5.998 × 2.068 × 2.775 mm" },
            { label: "Chiều dài cơ sở", value: "3.750 mm" },
            { label: "Màu xe", value: "Bạc" },
        ],
        amenities: [
            "Cửa trượt điện, lên xuống dễ dàng",
            "Điều hòa có cửa gió riêng cho từng ghế",
            "Cổng sạc USB cho hàng ghế sau",
            "Màn hình giải trí 12,3 inch",
            "Hộc đựng ly nước",
            "Giá để hành lý phía trên",
            "Hàng ghế cuối gập được, mở rộng chỗ để hành lý",
            "Túi khí, dây an toàn 3 điểm",
            "Kiểm soát hành trình thích ứng (ACC)",
            "Túi sơ cứu",
        ],
        gallery: [
            { src: "/images/xe/transit-16-cho/1-dau-xe.webp", alt: "Ford Transit 16 chỗ màu bạc nhìn từ phía trước", width: 960, height: 720 },
            {
                src: "/images/xe/transit-16-cho/2-duong-rung.webp",
                alt: "Ford Transit 16 chỗ trên đường rừng, gầm cao đi đường xấu tốt",
                width: 960,
                height: 720,
            },
            { src: "/images/xe/transit-16-cho/3-duoi-xe.webp", alt: "Đuôi xe Ford Transit 16 chỗ VIP của Văn Hồi", width: 960, height: 880 },
            { src: "/images/xe/transit-16-cho/4-nha-tho.webp", alt: "Xe 16 chỗ đưa đoàn hành hương tới nhà thờ", width: 960, height: 1080 },
            { src: "/images/xe/transit-16-cho/5-don-khach.webp", alt: "Xe 16 chỗ đón khách tận nhà", width: 960, height: 1100 },
            { src: "/images/xe/transit-16-cho/6-ghe-vip.webp", alt: "Nội thất: ghế VIP bọc da, nước uống chuẩn bị sẵn dưới ghế", width: 870, height: 1161 },
        ],
    },
    {
        slug: "fortuner-7-cho",
        name: "Toyota Fortuner 7 chỗ",
        seats: 7,
        color: "Bạc",
        use: "Gia đình, sân bay",
        image: "/images/xe/fortuner-7-cho.webp",
        // Ảnh vuông: căn đáy để thấy đủ bánh xe.
        imagePosition: "50% 100%",
        specs: ["Gầm cao, đi đèo núi êm", "Ghế da, điều hòa 2 dàn lạnh", "Phù hợp gia đình, công tác"],
        intro: [
            "Toyota Fortuner 7 chỗ là mẫu SUV gầm cao nổi tiếng bền bỉ của Toyota. Xe đi êm trên cả đường đèo, đường xấu, rất phù hợp lên Đà Lạt, Bảo Lộc hay các tuyến miền núi.",
            "Khoang xe 3 hàng ghế cho tối đa 7 người, ghế da, điều hòa 2 dàn lạnh mát đều cả hàng ghế sau. Thích hợp cho gia đình, đưa đón sân bay, công tác hoặc nhóm nhỏ muốn đi riêng, chủ động lịch trình.",
        ],
        facts: [
            { label: "Đời xe", value: "Toyota Fortuner thế hệ đầu (bản nâng cấp)" },
            { label: "Số chỗ", value: "7 chỗ (3 hàng ghế)" },
            { label: "Kiểu xe", value: "SUV gầm cao" },
            { label: "Kích thước (D × R × C)", value: "4.695 × 1.840 × 1.850 mm" },
            { label: "Chiều dài cơ sở", value: "2.750 mm" },
            { label: "Màu xe", value: "Bạc" },
        ],
        amenities: [
            "Điều hòa 2 dàn lạnh, mát cả hàng ghế sau",
            "Ghế bọc da, vô lăng bọc da",
            "Đầu đĩa CD/DVD, radio, 6 loa",
            "Cửa kính chỉnh điện",
            "Hàng ghế 2 gập 60:40, linh hoạt chỗ để đồ",
            "Túi khí, phanh ABS",
        ],
        gallery: [
            { src: "/images/xe/fortuner-7-cho/1-than-xe.webp", alt: "Toyota Fortuner 7 chỗ màu bạc nhìn ngang thân xe", width: 960, height: 721 },
            { src: "/images/xe/fortuner-7-cho/2-duoi-xe.webp", alt: "Đuôi xe Toyota Fortuner 7 chỗ của Văn Hồi", width: 960, height: 721 },
            { src: "/images/xe/fortuner-7-cho/3-nha-xe.webp", alt: "Nhà xe Văn Hồi: Fortuner 7 chỗ và 2 xe Transit VIP", width: 960, height: 1280 },
        ],
    },
];

/** Các dịch vụ hiển thị trong menu "Dịch vụ" trên navbar. */
export const offerings = [
    { icon: "bus", title: "Xe 4 – 7 – 16 – 18 – 29 – 45 chỗ đời mới" },
    { icon: "plane", title: "Đưa đón sân bay" },
    { icon: "mountain", title: "Tham quan du lịch" },
    { icon: "rings", title: "Xe cưới hỏi" },
    { icon: "medical", title: "Đưa đón khám bệnh" },
] as const;

export const services = [
    { icon: "car", title: "Xe đời mới", text: "Xe đời mới, sạch sẽ, bảo dưỡng định kỳ, nội thất thơm tho." },
    { icon: "driver", title: "Tài xế kinh nghiệm", text: "Tài xế thạo đường, lịch sự, lái êm, đúng giờ." },
    { icon: "price", title: "Giá cạnh tranh", text: "Báo giá trọn gói rõ ràng, không phát sinh chi phí ẩn." },
    { icon: "clock", title: "Phục vụ 24/7", text: "Nhận đặt xe và hỗ trợ cả ngày lẫn đêm, kể cả lễ Tết." },
] as const;

export const areas = [
    { title: "Đồng Nai", text: "Long Khánh, Biên Hòa, Long Thành, Nhơn Trạch, Trảng Bom, Xuân Lộc và các xã, phường lân cận." },
    { title: "TP. Hồ Chí Minh", text: "Đưa đón sân bay Tân Sơn Nhất, Long Thành và mọi phường, xã trong thành phố." },
    { title: "Toàn quốc", text: "Đi tỉnh, du lịch, hành hương, công tác đến mọi tỉnh thành Việt Nam." },
];

export type Destination = {
    slug: string;
    name: string;
    image: string;
    /** Ảnh từ Wikimedia Commons – giấy phép CC yêu cầu ghi nguồn. */
    credit: { author: string; license: string; source: string };
    /** Địa giới hành chính hiện tại (sau sắp xếp năm 2025). */
    region: string;
    distance: string;
    duration: string;
    summary: string;
    intro: string[];
    /** Ảnh (tùy chọn) kèm nguồn Wikimedia Commons. */
    highlights: { name: string; text: string; image?: string; credit?: { author: string; license: string; source: string } }[];
    bestTime: string;
    tips: string[];
    suggestedCar: string;
};

// Quãng đường/thời gian tính gần đúng từ Long Khánh – Biên Hòa, thay đổi theo điểm đón và giao thông.
export const destinations: Destination[] = [
    {
        slug: "vung-tau",
        name: "Vũng Tàu",
        image: "/images/diem-den/vung-tau.webp",
        credit: { author: "Balou46", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:VN-vungtau-bai-sau-1.jpg" },
        region: "TP. Hồ Chí Minh (trước đây thuộc tỉnh Bà Rịa – Vũng Tàu)",
        distance: "khoảng 90 – 110 km, 1,5 – 2 giờ",
        duration: "Đi về trong ngày hoặc 2 ngày 1 đêm",
        summary: "Thành phố biển gần nhất, lý tưởng cho chuyến đi trong ngày hoặc cuối tuần cùng gia đình, công ty.",
        intro: [
            "Vũng Tàu là điểm biển quen thuộc nhất của người Đồng Nai và TP.HCM nhờ đường đi ngắn, bãi tắm dài và dịch vụ đầy đủ. Sau đợt sắp xếp địa giới năm 2025, Vũng Tàu trở thành một phần của TP. Hồ Chí Minh.",
            "Chỉ trong một ngày, đoàn có thể tắm biển Bãi Sau, leo núi Nhỏ ngắm toàn cảnh thành phố và thưởng thức hải sản tươi trước khi về. Xe đón tận nhà, chờ đoàn suốt hành trình, không phải lo chỗ đậu xe dịp cuối tuần.",
        ],
        highlights: [
            {
                name: "Bãi Sau (Thùy Vân)",
                text: "Bãi tắm dài, cát mịn, sóng êm, nhiều khu dịch vụ ven biển.",
                image: "/images/diem-den/vung-tau/0.webp",
                credit: {
                    author: "Willyvu",
                    license: "CC BY-SA 4.0",
                    source: "https://commons.wikimedia.org/wiki/File:%E1%BA%A2nh_%C4%91%E1%BA%B9p_V%C5%A9ng_T%C3%A0u_-_Bi%E1%BB%83n_b%C3%A3i_sau_-_G%E1%BA%A7n_H%C3%B2n_B%C3%A0.jpg",
                },
            },
            {
                name: "Tượng Chúa Kitô Vua",
                text: "Trên đỉnh núi Nhỏ, leo hơn 800 bậc thang để ngắm toàn cảnh biển.",
                image: "/images/diem-den/vung-tau/1.webp",
                credit: {
                    author: "Chris Phan from Eugene, Oregon, United States",
                    license: "CC BY-SA 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:Statue_of_Jesus_in_Vung_Tau.jpg",
                },
            },
            {
                name: "Hải đăng Vũng Tàu",
                text: "Ngọn hải đăng cổ trên núi Nhỏ, điểm ngắm hoàng hôn đẹp.",
                image: "/images/diem-den/vung-tau/2.webp",
                credit: {
                    author: "Damian Vo",
                    license: "CC BY-SA 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:View_of_Vung_Tau_from_Vung_Tau_lighthouse_(August_3,_2018)_(43056580955).jpg",
                },
            },
            {
                name: "Mũi Nghinh Phong – Hòn Bà",
                text: "Con đường ra biển và miếu Hòn Bà chỉ đi bộ được khi thủy triều xuống.",
                image: "/images/diem-den/vung-tau/3.webp",
                credit: { author: "Chuhai07", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:M%C5%A9i_Nghinh_Phong_05022026.jpg" },
            },
            {
                name: "Bánh khọt – hải sản",
                text: "Đặc sản bánh khọt, lẩu cá đuối và chợ hải sản Xóm Lưới.",
                image: "/images/diem-den/vung-tau/4.webp",
                credit: {
                    author: "terence from Singapore",
                    license: "CC BY 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:B%C3%A1nh_kh%E1%BB%8Dt.jpg",
                },
            },
        ],
        bestTime: "Tháng 11 – tháng 4 (mùa khô, biển êm, trời ít mưa).",
        tips: ["Khởi hành sớm (5 – 6 giờ sáng) để tránh kẹt xe cuối tuần, lễ Tết.", "Xem lịch thủy triều nếu muốn đi bộ ra Hòn Bà."],
        suggestedCar: "Fortuner 7 chỗ cho gia đình, Transit 16 – 18 chỗ cho đoàn công ty",
    },
    {
        slug: "phan-thiet",
        name: "Phan Thiết",
        image: "/images/diem-den/phan-thiet.webp",
        credit: {
            author: "Gurval Le Bouter",
            license: "CC BY 2.0",
            source: "https://commons.wikimedia.org/wiki/File:Th%C3%A1p_n%C6%B0%E1%BB%9Bc_v%C3%A0_c%E1%BA%A7u_L%C3%AA_H%E1%BB%93ng_Phong_-_Phan_Thi%E1%BA%BFt_(52420398993).jpg",
        },
        region: "Tỉnh Lâm Đồng (trước đây là tỉnh lỵ Bình Thuận)",
        distance: "khoảng 130 – 170 km, 2,5 – 3 giờ theo cao tốc Dầu Giây – Phan Thiết",
        duration: "2 ngày 1 đêm hoặc 3 ngày 2 đêm",
        summary: "Thành phố biển nổi tiếng với tháp nước, nước mắm và các khu nghỉ dưỡng — đường cao tốc giúp đi nhanh, êm.",
        intro: [
            "Phan Thiết là điểm đến được nhiều công ty chọn cho team building và nghỉ dưỡng cuối tuần. Từ năm 2025, Phan Thiết thuộc tỉnh Lâm Đồng mới.",
            "Nhờ cao tốc Dầu Giây – Phan Thiết, từ Long Khánh chỉ mất khoảng 2,5 giờ. Đoàn có thể kết hợp Phan Thiết với Mũi Né, Lagi hoặc Kê Gà trong cùng một chuyến.",
        ],
        highlights: [
            {
                name: "Tháp nước Phan Thiết",
                text: "Biểu tượng của thành phố bên sông Cà Ty, đẹp nhất về đêm.",
                image: "/images/diem-den/phan-thiet/0.webp",
                credit: {
                    author: "Gurval Le Bouter",
                    license: "CC BY 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:Th%C3%A1p_n%C6%B0%E1%BB%9Bc_v%C3%A0_c%E1%BA%A7u_L%C3%AA_H%E1%BB%93ng_Phong_-_Phan_Thi%E1%BA%BFt_(52420398993).jpg",
                },
            },
            {
                name: "Tháp Chăm Poshanu",
                text: "Cụm đền tháp Chăm cổ trên đồi Bà Nài, nhìn ra biển.",
                image: "/images/diem-den/phan-thiet/1.webp",
                credit: {
                    author: "Ms Sarah Welch",
                    license: "CC0",
                    source: "https://commons.wikimedia.org/wiki/File:Thap_Po_Sah_Inu_temples_complex,_Phu_Hai,_Vietnam_01.jpg",
                },
            },
            {
                name: "Đồi Dương – Bãi biển trung tâm",
                text: "Công viên ven biển, bãi tắm gần trung tâm thành phố.",
                image: "/images/diem-den/phan-thiet/2.webp",
                credit: { author: "Dragfyre", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Round_boat_Phan_Thiet.JPG" },
            },
            {
                name: "Đặc sản",
                text: "Bánh căn, bánh xèo, dông nướng, mực một nắng và nước mắm Phan Thiết.",
                image: "/images/diem-den/phan-thiet/3.webp",
                credit: {
                    author: "P. Hughes",
                    license: "CC BY 4.0",
                    source: "https://commons.wikimedia.org/wiki/File:Vietnam_-_Fish_sauce_fermentation_jars.jpg",
                },
            },
        ],
        bestTime: "Tháng 11 – tháng 4, nắng đẹp, biển trong.",
        tips: ["Đặt resort sớm vào dịp lễ.", "Kết hợp Mũi Né trong cùng chuyến để tiết kiệm chi phí xe."],
        suggestedCar: "Transit 16 – 18 chỗ cho đoàn công ty, team building",
    },
    {
        slug: "mui-ne",
        name: "Mũi Né",
        image: "/images/diem-den/mui-ne.webp",
        credit: {
            author: "Vyacheslav Argenberg",
            license: "CC BY 4.0",
            source: "https://commons.wikimedia.org/wiki/File:Vietnam,_Mui_Ne_sand_dunes,_trees_on_the_sand.jpg",
        },
        region: "Phường Mũi Né, tỉnh Lâm Đồng (trước đây thuộc Bình Thuận)",
        distance: "khoảng 150 – 190 km, 3 – 3,5 giờ",
        duration: "2 ngày 1 đêm",
        summary: "Đồi cát, làng chài và resort ven biển — điểm săn bình minh, chụp ảnh nổi tiếng.",
        intro: [
            "Mũi Né cách trung tâm Phan Thiết khoảng 20 km, nổi tiếng với những đồi cát đổi màu theo nắng và dãy resort ven biển.",
            "Chuyến đi thường bắt đầu từ sáng sớm để kịp ngắm bình minh trên đồi cát, sau đó thăm làng chài và nghỉ ngơi tại resort. Tài xế quen đường sẽ chủ động lịch trình để đoàn không bỏ lỡ giờ đẹp.",
        ],
        highlights: [
            {
                name: "Đồi Cát Bay",
                text: "Đồi cát vàng gần trung tâm, trượt cát và ngắm hoàng hôn.",
                image: "/images/diem-den/mui-ne/0.webp",
                credit: {
                    author: "Martin Fisch",
                    license: "CC BY-SA 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:%C4%90%E1%BB%93i_c%C3%A1t_M%C5%A9i_N%C3%A9.jpg",
                },
            },
            {
                name: "Bàu Trắng",
                text: "Đồi cát trắng bên hồ sen, được ví như 'tiểu sa mạc'.",
                image: "/images/diem-den/mui-ne/1.webp",
                credit: {
                    author: "Hưng Hồ Bá from 08 Bạch Đằng TP Huế, Việt Nam",
                    license: "CC BY 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:B%C3%A0u_Tr%E1%BA%AFng_(28680306740).jpg",
                },
            },
            {
                name: "Suối Tiên",
                text: "Con suối nhỏ chảy giữa vách đất đỏ, đi chân trần dọc suối.",
                image: "/images/diem-den/mui-ne/2.webp",
                credit: { author: "Ddubbert", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Mui_Ne_Fairy_Stream.jpg" },
            },
            {
                name: "Làng chài Mũi Né",
                text: "Hàng trăm thuyền thúng neo đậu, chợ cá họp từ sáng sớm.",
                image: "/images/diem-den/mui-ne/3.webp",
                credit: {
                    author: "Vyacheslav Argenberg",
                    license: "CC BY 4.0",
                    source: "https://commons.wikimedia.org/wiki/File:Vietnam,_Fishing_boats_in_Mui_Ne_harbor.jpg",
                },
            },
        ],
        bestTime: "Tháng 11 – tháng 4; ngắm bình minh đồi cát nên có mặt lúc 5 giờ sáng.",
        tips: ["Thuê xe jeep hoặc ATV tại chỗ để lên đồi cát Bàu Trắng.", "Mang kính râm, khăn che vì cát bay khi gió lớn."],
        suggestedCar: "Fortuner 7 chỗ cho gia đình, Transit 16 chỗ cho nhóm bạn",
    },
    {
        slug: "lagi",
        name: "Lagi",
        image: "/images/diem-den/lagi.webp",
        credit: {
            author: "Bùi Thụy Đào Nguyên",
            license: "CC BY-SA 4.0",
            source: "https://commons.wikimedia.org/wiki/File:Dinh_Th%E1%BA%A7y_Th%C3%ADm_%E1%BB%9F_La_Gi.jpg",
        },
        region: "Phường La Gi, tỉnh Lâm Đồng (trước đây là thị xã La Gi, Bình Thuận)",
        distance: "khoảng 110 – 140 km, 2,5 giờ",
        duration: "Đi về trong ngày hoặc 2 ngày 1 đêm",
        summary: "Biển hoang sơ, yên bình, hải sản tươi giá dễ chịu — điểm cuối tuần được nhiều gia đình chọn.",
        intro: [
            "Lagi (La Gi) là thị xã biển cũ của Bình Thuận, nay là phường La Gi thuộc tỉnh Lâm Đồng. Biển ở đây còn hoang sơ, ít đông đúc hơn Vũng Tàu nhưng đường đi từ Long Khánh lại khá gần.",
            "Ngoài tắm biển, Lagi còn có Dinh Thầy Thím — di tích tâm linh lớn của vùng — và gần mũi Kê Gà với ngọn hải đăng cổ.",
        ],
        highlights: [
            {
                name: "Dinh Thầy Thím",
                text: "Di tích văn hóa – tâm linh nổi tiếng, kiến trúc cổ giữa rừng dương.",
                image: "/images/diem-den/lagi/0.webp",
                credit: {
                    author: "Bùi Thụy Đào Nguyên",
                    license: "CC BY-SA 4.0",
                    source: "https://commons.wikimedia.org/wiki/File:Tam_quan_Dinh_Th%E1%BA%A7y_Th%C3%ADm.jpg",
                },
            },
            {
                name: "Mũi Kê Gà",
                text: "Hải đăng cổ trên hòn đảo nhỏ, bãi đá đẹp để chụp ảnh.",
                image: "/images/diem-den/lagi/1.webp",
                credit: {
                    author: "Hưng Hồ Bá from 08 Bạch Đằng TP Huế, Việt Nam",
                    license: "CC BY 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:Ke_Ga_lighthouse_(28763603501).jpg",
                },
            },
            {
                name: "Biển Cam Bình",
                text: "Bãi biển dài, nước trong, nhiều quán hải sản ven biển.",
                image: "/images/diem-den/lagi/2.webp",
                credit: {
                    author: "Lam Tr Th",
                    license: "CC BY-SA 3.0",
                    source: "https://commons.wikimedia.org/wiki/File:B%C3%A3i_T%E1%BA%AFm_Cam_B%C3%ACnh_-_panoramio.jpg",
                },
            },
            { name: "Chợ hải sản La Gi", text: "Hải sản tươi từ cảng cá, giá mềm hơn các điểm du lịch lớn." },
        ],
        bestTime: "Tháng 11 – tháng 5.",
        tips: ["Ra Kê Gà nên đi lúc nước ròng và theo hướng dẫn của ban quản lý.", "Lễ hội Dinh Thầy Thím rất đông, nên đặt xe sớm."],
        suggestedCar: "Fortuner 7 chỗ, Transit 16 chỗ",
    },
    {
        slug: "da-lat",
        name: "Đà Lạt",
        image: "/images/diem-den/da-lat.webp",
        credit: { author: "P. Hughes", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Da_Lat_-_Xuan_Huong_Lake.jpg" },
        region: "Tỉnh Lâm Đồng",
        distance: "khoảng 260 – 300 km, 6 – 7 giờ qua đèo Bảo Lộc",
        duration: "3 ngày 2 đêm",
        summary: "Thành phố ngàn hoa, khí hậu mát mẻ quanh năm. Tài xế quen đèo Bảo Lộc, đi an toàn.",
        intro: [
            "Đà Lạt nằm trên cao nguyên Lâm Viên, được người Pháp xây dựng thành nơi nghỉ dưỡng từ đầu thế kỷ 20. Khí hậu mát quanh năm, nhiều biệt thự cổ, đồi thông và hồ nước.",
            "Đường lên Đà Lạt có đoạn đèo Bảo Lộc quanh co, vì vậy tài xế nhiều kinh nghiệm và xe gầm cao, máy khỏe sẽ giúp chuyến đi an toàn, êm ái hơn.",
        ],
        highlights: [
            {
                name: "Hồ Xuân Hương",
                text: "Hồ nước giữa trung tâm, dạo bộ, đạp vịt, cà phê ven hồ.",
                image: "/images/diem-den/da-lat/0.webp",
                credit: { author: "P. Hughes", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Da_Lat_-_Xuan_Huong_Lake.jpg" },
            },
            {
                name: "Quảng trường Lâm Viên",
                text: "Công trình bông hoa dã quỳ và nụ atiso khổng lồ bên hồ.",
                image: "/images/diem-den/da-lat/1.webp",
                credit: {
                    author: "Damian Vo",
                    license: "CC BY-SA 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:L%C3%A2m_Vi%C3%AAn_square_(August_7,_2018)_(29079784067).jpg",
                },
            },
            {
                name: "Đồi chè Cầu Đất",
                text: "Đồi chè xanh bạt ngàn, săn mây buổi sáng sớm.",
                image: "/images/diem-den/da-lat/2.webp",
                credit: {
                    author: "ℍmoong",
                    license: "CC BY 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:%C4%90%E1%BB%93i_ch%C3%A8_C%E1%BA%A7u_%C4%90%E1%BA%A5t,_th%C3%A1ng_11_n%C4%83m_2011_-_1.jpg",
                },
            },
            {
                name: "Thiền viện Trúc Lâm – hồ Tuyền Lâm",
                text: "Thiền viện yên tĩnh nhìn xuống hồ, có cáp treo.",
                image: "/images/diem-den/da-lat/3.webp",
                credit: {
                    author: "The original uploader was Liftold at Vietnamese Wikipedia.",
                    license: "CC BY-SA 3.0",
                    source: "https://commons.wikimedia.org/wiki/File:Zen_Monastery_Truc_Lam_Da_Lat.JPG",
                },
            },
            {
                name: "Chợ đêm Đà Lạt",
                text: "Ăn bánh tráng nướng, sữa đậu nành nóng, mua đặc sản.",
                image: "/images/diem-den/da-lat/4.webp",
                credit: {
                    author: "The Erica Chang",
                    license: "CC BY 3.0",
                    source: "https://commons.wikimedia.org/wiki/File:Dalat_night_market_-_panoramio.jpg",
                },
            },
        ],
        bestTime: "Tháng 12 – tháng 3 (mùa khô, hoa mai anh đào nở khoảng tháng 1 – 2).",
        tips: ["Mang áo ấm, buổi tối có thể dưới 15°C.", "Đi đêm để sáng sớm tới nơi, tiết kiệm một ngày khách sạn."],
        suggestedCar: "Fortuner 7 chỗ (gầm cao, đi đèo tốt), Transit 16 – 18 chỗ cho đoàn",
    },
    {
        slug: "nha-trang",
        name: "Nha Trang",
        image: "/images/diem-den/nha-trang.webp",
        credit: { author: "Christophe95", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Nha_Trang_Beach_2.jpg" },
        region: "Phường Nha Trang, tỉnh Khánh Hòa",
        distance: "khoảng 380 – 420 km, 5,5 – 6,5 giờ theo cao tốc Bắc – Nam",
        duration: "3 ngày 2 đêm hoặc 4 ngày 3 đêm",
        summary: "Vịnh biển đẹp, nhiều đảo và khu vui chơi, phù hợp chuyến du lịch dài ngày.",
        intro: [
            "Nha Trang sở hữu một trong những vịnh biển đẹp nhất Việt Nam, bãi biển chạy dọc trung tâm thành phố và hàng chục hòn đảo ngoài khơi.",
            "Tuyến cao tốc Bắc – Nam đã rút ngắn đáng kể thời gian di chuyển. Xe đi theo đoàn suốt chuyến giúp chủ động lịch trình tham quan, tắm bùn, đi đảo mà không phụ thuộc taxi.",
        ],
        highlights: [
            {
                name: "Tháp Bà Ponagar",
                text: "Quần thể tháp Chăm cổ bên sông Cái, hơn 1.000 năm tuổi.",
                image: "/images/diem-den/nha-trang/0.webp",
                credit: { author: "RG72", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Templo_Po_Nagar_13.jpg" },
            },
            {
                name: "Biển Trần Phú",
                text: "Bãi biển trung tâm dài hàng km, công viên ven biển.",
                image: "/images/diem-den/nha-trang/1.webp",
                credit: {
                    author: "Hoàng Thạch",
                    license: "CC BY-SA 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:B%C3%A3i_t%E1%BA%AFm_Tr%E1%BA%A7n_Ph%C3%BA_tr%C3%AAn_b%E1%BB%9D_bi%E1%BB%83n_Nha_Trang.jpeg",
                },
            },
            {
                name: "VinWonders Nha Trang",
                text: "Khu vui chơi trên đảo Hòn Tre, đi bằng cáp treo hoặc tàu.",
                image: "/images/diem-den/nha-trang/2.webp",
                credit: { author: "RG72", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Promenejo_en_Vinpearl_Nha_Trang_01.jpg" },
            },
            { name: "Tắm bùn khoáng", text: "Các khu tắm bùn khoáng nóng thư giãn sau ngày tham quan." },
            {
                name: "Tour đảo",
                text: "Hòn Mun, Hòn Tằm – lặn ngắm san hô, tắm biển trong xanh.",
                image: "/images/diem-den/nha-trang/4.webp",
                credit: {
                    author: "Dominic Nelson",
                    license: "CC BY-SA 4.0",
                    source: "https://commons.wikimedia.org/wiki/File:Nha_Trang_-_fishing_boats_and_H%C3%B2n_%C4%90%E1%BB%8F_island_Mar_2024.jpg",
                },
            },
        ],
        bestTime: "Tháng 1 – tháng 8; tránh mùa mưa bão khoảng tháng 10 – 12.",
        tips: ["Đặt vé tour đảo, VinWonders trước để tránh xếp hàng.", "Chuyến dài ngày nên nghỉ giữa đường tại Phan Thiết hoặc Phan Rang."],
        suggestedCar: "Transit 16 – 18 chỗ cho đoàn đông, Fortuner cho gia đình",
    },
    {
        slug: "hodota-binh-chau",
        name: "Hodota Bình Châu",
        image: "/images/diem-den/hodota-binh-chau.webp",
        credit: {
            author: "Bùi Thụy Đào Nguyên",
            license: "CC BY-SA 3.0",
            source: "https://commons.wikimedia.org/wiki/File:Su%E1%BB%91i_kho%C3%A1ng_n%C3%B3ng_B%C3%ACnh_Ch%C3%A2u.jpg",
        },
        region: "Xã Bình Châu, TP. Hồ Chí Minh (trước đây thuộc huyện Xuyên Mộc, Bà Rịa – Vũng Tàu)",
        distance: "khoảng 100 – 130 km, 2,5 giờ",
        duration: "Đi về trong ngày hoặc 2 ngày 1 đêm",
        summary: "Nghỉ dưỡng Hodota bên suối khoáng nóng Bình Châu giữa rừng nguyên sinh — ngâm khoáng, luộc trứng, tắm bùn.",
        intro: [
            "Hodota Resort & Boating Center nằm bên cầu Nước Mặn trên Quốc lộ 55, gần khu suối khoáng nóng Bình Châu — nguồn khoáng nóng tự nhiên nổi tiếng nhất miền Nam, nhiệt độ từ khoảng 37°C đến hơn 80°C.",
            "Du khách thường kết hợp nghỉ tại Hodota với ngâm khoáng, tắm bùn, luộc trứng ở giếng khoáng nóng và dạo rừng nguyên sinh Bình Châu – Phước Bửu, rồi ghé biển Hồ Tràm, Hồ Cốc trên đường về.",
        ],
        highlights: [
            {
                name: "Suối khoáng nóng Bình Châu",
                text: "Ngâm chân, tắm khoáng, luộc trứng trực tiếp tại giếng nóng.",
                image: "/images/diem-den/hodota-binh-chau/0.webp",
                credit: {
                    author: "Bùi Thụy Đào Nguyên",
                    license: "CC BY-SA 3.0",
                    source: "https://commons.wikimedia.org/wiki/File:Su%E1%BB%91i_kho%C3%A1ng_n%C3%B3ng_B%C3%ACnh_Ch%C3%A2u.jpg",
                },
            },
            { name: "Hodota Resort", text: "Khu nghỉ dưỡng ven sông với các hoạt động chèo thuyền, vui chơi." },
            { name: "Rừng Bình Châu – Phước Bửu", text: "Khu bảo tồn rừng nguyên sinh ven biển." },
            {
                name: "Biển Hồ Cốc – Hồ Tràm",
                text: "Bãi biển hoang sơ cách đó không xa, ghé được trong ngày.",
                image: "/images/diem-den/hodota-binh-chau/3.webp",
                credit: {
                    author: "Bùi Thụy Đào Nguyên",
                    license: "CC BY-SA 3.0",
                    source: "https://commons.wikimedia.org/wiki/File:Bi%E1%BB%83n_%E1%BB%9F_H%E1%BB%93_C%C3%B3c.jpg",
                },
            },
        ],
        bestTime: "Quanh năm; ngâm khoáng dễ chịu nhất vào sáng sớm hoặc chiều mát.",
        tips: [
            "Liên hệ trước với Hodota / khu suối khoáng để biết giá vé và dịch vụ mới nhất.",
            "Người có bệnh tim mạch, huyết áp nên hỏi ý kiến trước khi ngâm khoáng nóng.",
        ],
        suggestedCar: "Fortuner 7 chỗ, Transit 16 chỗ",
    },
    {
        slug: "nui-ba-den-tay-ninh",
        name: "Núi Bà Đen Tây Ninh",
        image: "/images/diem-den/nui-ba-den-tay-ninh.webp",
        credit: {
            author: "Vivu Vietnam",
            license: "CC BY-SA 4.0",
            source: "https://commons.wikimedia.org/wiki/File:Ba_Den_Mountain_summit_temple_illuminated_night_fog_Tay_Ninh_Vietnam.jpg",
        },
        region: "Phường Bình Minh, tỉnh Tây Ninh",
        distance: "khoảng 130 – 160 km, 3 – 3,5 giờ",
        duration: "Đi về trong ngày",
        summary: "'Nóc nhà Nam Bộ' cao 986 m với cáp treo hiện đại — điểm hành hương, du lịch tâm linh nổi tiếng.",
        intro: [
            "Núi Bà Đen cao 986 m, là ngọn núi cao nhất Nam Bộ và được mệnh danh 'Đệ nhất thiên sơn'. Quần thể núi Bà Đen được công nhận là di tích lịch sử – danh thắng cấp quốc gia từ năm 1989.",
            "Hệ thống cáp treo đưa du khách lên đỉnh chỉ trong vài phút để chiêm bái tượng Phật Bà Tây Bổ Đà Sơn và ngắm biển mây. Chuyến đi trong ngày rất phù hợp với đoàn hành hương, gia đình có người lớn tuổi.",
        ],
        highlights: [
            {
                name: "Cáp treo lên đỉnh",
                text: "Các tuyến cáp treo hiện đại lên đỉnh núi và chùa Bà.",
                image: "/images/diem-den/nui-ba-den-tay-ninh/0.webp",
                credit: {
                    author: "Nguyễn Thanh Quang 18:18, 16 December 2007 (UTC)",
                    license: "Public domain",
                    source: "https://commons.wikimedia.org/wiki/File:C%C3%A1p_treo_n%C3%BAi_B%C3%A0_%C4%90en.JPG",
                },
            },
            {
                name: "Tượng Phật Bà Tây Bổ Đà Sơn",
                text: "Tượng Phật bằng đồng trên đỉnh núi, ngắm biển mây buổi sớm.",
                image: "/images/diem-den/nui-ba-den-tay-ninh/1.webp",
                credit: {
                    author: "Vivu Vietnam",
                    license: "CC BY-SA 4.0",
                    source: "https://commons.wikimedia.org/wiki/File:Tay_Bo_Da_Son_Buddha_statue_sunset_Ba_Den_Mountain_Tay_Ninh_Vietnam.jpg",
                },
            },
            {
                name: "Chùa Bà (Linh Sơn Tiên Thạch Tự)",
                text: "Ngôi chùa trên lưng chừng núi, trung tâm lễ hội đầu xuân.",
                image: "/images/diem-den/nui-ba-den-tay-ninh/2.webp",
                credit: {
                    author: "Trung Quân",
                    license: "CC BY 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:Qu%E1%BA%A7n_th%E1%BB%83_ch%C3%B9a_Th%C6%B0%E1%BB%A3ng_%E1%BB%9F_n%C3%BAi_B%C3%A0_%C4%90en.png",
                },
            },
            {
                name: "Tòa Thánh Cao Đài Tây Ninh",
                text: "Công trình tôn giáo độc đáo, cách núi khoảng 15 km.",
                image: "/images/diem-den/nui-ba-den-tay-ninh/3.webp",
                credit: {
                    author: "Clay Gilliland",
                    license: "CC BY-SA 2.0",
                    source: "https://commons.wikimedia.org/wiki/File:The_Cao_%C4%90%C3%A0i_T%C3%A2y_Ninh_Holy_See_(12162033965).jpg",
                },
            },
        ],
        bestTime: "Tháng 11 – tháng 4 trời khô ráo; dịp Tết và rằm tháng Giêng rất đông.",
        tips: [
            "Kiểm tra giá vé, giờ hoạt động cáp treo trên website chính thức của khu du lịch trước khi đi.",
            "Khu du lịch hạn chế mang đồ ăn vào; nên xem các gói vé kèm buffet.",
        ],
        suggestedCar: "Transit 16 – 18 chỗ cho đoàn hành hương",
    },
    {
        slug: "hanh-huong-cha-diep",
        name: "Hành hương Cha Diệp",
        image: "/images/diem-den/hanh-huong-cha-diep.webp",
        credit: {
            author: "Bùi Thụy Đào Nguyên",
            license: "CC BY-SA 3.0",
            source: "https://commons.wikimedia.org/wiki/File:Nh%C3%A0_th%E1%BB%9D_T%E1%BA%AFc_S%E1%BA%ADy.jpg",
        },
        region: "Nhà thờ Tắc Sậy, tỉnh Cà Mau (trước đây thuộc Bạc Liêu)",
        distance: "khoảng 300 – 330 km, 6 – 7 giờ",
        duration: "Đi đêm về trong ngày hoặc 2 ngày 1 đêm",
        summary: "Nhà thờ Tắc Sậy — nơi an nghỉ của Chân phước Phanxicô Xaviê Trương Bửu Diệp, trung tâm hành hương lớn miền Tây.",
        intro: [
            "Linh mục Phanxicô Xaviê Trương Bửu Diệp (1897 – 1946), thường gọi là Cha Diệp, làm chính xứ Tắc Sậy từ năm 1930. Ngày 2/7/2026, ngài được tuyên phong Chân phước tại Tắc Sậy — lễ tuyên phong Chân phước đầu tiên được tổ chức tại Việt Nam, với hơn 70.000 người tham dự.",
            "Nhà thờ Tắc Sậy và mộ Cha Diệp đón khách hành hương quanh năm, cả người Công giáo lẫn người ngoài Công giáo. Ngày lễ kính Cha Diệp là 12/3, thời điểm đông khách nhất trong năm.",
        ],
        highlights: [
            {
                name: "Nhà thờ Tắc Sậy",
                text: "Ngôi thánh đường lớn, trung tâm hành hương của Giáo phận Cần Thơ.",
                image: "/images/diem-den/hanh-huong-cha-diep/0.webp",
                credit: {
                    author: "Bùi Thụy Đào Nguyên",
                    license: "CC BY-SA 3.0",
                    source: "https://commons.wikimedia.org/wiki/File:Nh%C3%A0_th%E1%BB%9D_T%E1%BA%AFc_S%E1%BA%ADy.jpg",
                },
            },
            {
                name: "Mộ và nhà nguyện Cha Diệp",
                text: "Nơi khách hành hương cầu nguyện, xin ơn.",
                image: "/images/diem-den/hanh-huong-cha-diep/1.webp",
                credit: {
                    author: "Bùi Thụy Đào Nguyên",
                    license: "CC BY-SA 3.0",
                    source: "https://commons.wikimedia.org/wiki/File:N%C6%A1i_an_ngh%E1%BB%89_c%E1%BB%A7a_Cha_Di%E1%BB%87p.jpg",
                },
            },
            {
                name: "Nhà Công tử Bạc Liêu",
                text: "Dinh thự cổ nổi tiếng, ghé thăm trên đường về.",
                image: "/images/diem-den/hanh-huong-cha-diep/2.webp",
                credit: {
                    author: "SoThien694",
                    license: "CC BY 4.0",
                    source: "https://commons.wikimedia.org/wiki/File:Nh%C3%A0_C%C3%B4ng_t%E1%BB%AD_B%E1%BA%A1c_Li%C3%AAu.jpg",
                },
            },
            {
                name: "Cánh đồng điện gió",
                text: "Hàng trăm trụ điện gió ven biển, điểm chụp ảnh đẹp.",
                image: "/images/diem-den/hanh-huong-cha-diep/3.webp",
                credit: {
                    author: "[Tycho]  talk , http://shansov.net",
                    license: "CC BY-SA 3.0",
                    source: "https://commons.wikimedia.org/wiki/File:B%E1%BA%A1c_Li%C3%AAu_windpower_farm.jpg",
                },
            },
        ],
        bestTime: "Quanh năm; dịp lễ 12/3 và cuối tuần rất đông, nên đặt xe sớm.",
        tips: ["Nhiều đoàn khởi hành lúc 22 – 23 giờ để sáng sớm tới nơi dự lễ.", "Mặc trang phục lịch sự khi vào nhà thờ."],
        suggestedCar: "Transit 16 – 18 chỗ cho đoàn hành hương, giáo xứ",
    },
    {
        slug: "long-hai",
        name: "Long Hải – Hồ Tràm",
        image: "/images/diem-den/long-hai.webp",
        credit: {
            author: "Bùi Thụy Đào Nguyên",
            license: "CC BY-SA 3.0",
            source: "https://commons.wikimedia.org/wiki/File:Dinh_C%C3%B4_(to%C3%A0n_c%E1%BA%A3nh).jpg",
        },
        region: "Xã Long Hải và xã Hồ Tràm, TP. Hồ Chí Minh (trước đây thuộc Bà Rịa – Vũng Tàu)",
        distance: "khoảng 80 – 110 km, 2 giờ",
        duration: "Đi về trong ngày hoặc 2 ngày 1 đêm",
        summary: "Vùng biển yên tĩnh cạnh Vũng Tàu với Dinh Cô, núi Minh Đạm và các resort ven biển.",
        intro: [
            "Long Hải và Hồ Tràm là hai vùng biển nằm cạnh nhau, yên tĩnh hơn Vũng Tàu nhưng không kém phần đẹp. Đây là lựa chọn quen thuộc cho các chuyến nghỉ dưỡng cuối tuần, họp lớp, du lịch công ty.",
            "Dinh Cô Long Hải là di tích tâm linh của ngư dân vùng biển, mỗi năm tổ chức lễ hội lớn vào tháng Hai âm lịch. Dọc bờ biển Hồ Tràm có nhiều resort cao cấp.",
        ],
        highlights: [
            {
                name: "Dinh Cô Long Hải",
                text: "Di tích tâm linh trên đồi nhìn ra biển, lễ hội tháng Hai âm lịch.",
                image: "/images/diem-den/long-hai/0.webp",
                credit: {
                    author: "Lam Tr Th",
                    license: "CC BY-SA 3.0",
                    source: "https://commons.wikimedia.org/wiki/File:Dinh_C%C3%B4_Long_H%E1%BA%A3i_-_panoramio.jpg",
                },
            },
            {
                name: "Núi Minh Đạm",
                text: "Căn cứ kháng chiến cũ, đường ven núi nhìn ra biển rất đẹp.",
                image: "/images/diem-den/long-hai/1.webp",
                credit: {
                    author: "Lam Tr Th",
                    license: "CC BY-SA 3.0",
                    source: "https://commons.wikimedia.org/wiki/File:M%C5%A9i_n%C3%BAi_n%C3%BAi_minh_%C4%91%E1%BA%A1m_long_h%E1%BA%A3i_-_panoramio.jpg",
                },
            },
            {
                name: "Biển Long Hải",
                text: "Bãi tắm gần, nhiều nhà hàng hải sản tươi.",
                image: "/images/diem-den/long-hai/2.webp",
                credit: { author: "Van Twin", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Long_Hai_beach_-_panoramio.jpg" },
            },
            {
                name: "Biển Hồ Tràm",
                text: "Bãi biển dài với các khu resort, sân golf ven biển.",
                image: "/images/diem-den/long-hai/3.webp",
                credit: { author: "Syced", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Ho_Tram,_beach_around_Charm_Resort.jpg" },
            },
        ],
        bestTime: "Tháng 11 – tháng 4.",
        tips: ["Kết hợp Long Hải – Hồ Tràm – suối khoáng Bình Châu trong chuyến 2 ngày.", "Dịp lễ hội Dinh Cô rất đông, nên khởi hành sớm."],
        suggestedCar: "Fortuner 7 chỗ, Transit 16 chỗ",
    },
];

// TODO: THAY BẰNG ĐÁNH GIÁ THẬT của khách (lấy từ Zalo/Facebook, xin phép khách). Đây chỉ là nội dung mẫu.
export const reviews = [
    { name: "Chị Lan", location: "Long Khánh", route: "Long Khánh → Đà Lạt", quote: "Xe sạch, tài xế vui vẻ, đi Đà Lạt 3 ngày cả nhà rất hài lòng." },
    { name: "Anh Tuấn", location: "Biên Hòa", route: "Biên Hòa → Phan Thiết", quote: "Đặt xe 16 chỗ cho công ty đi Phan Thiết, đón đúng giờ, giá hợp lý." },
    { name: "Cô Hạnh", location: "Xuân Lộc", route: "Xuân Lộc → Nhà thờ Tắc Sậy", quote: "Đoàn hành hương Cha Diệp đi đêm, bác tài lái êm, rất an tâm." },
    {
        name: "Anh Minh",
        location: "TP.HCM",
        route: "Sân bay Tân Sơn Nhất → Long Khánh",
        quote: "Đón sân bay lúc nửa đêm vẫn có mặt đúng giờ, xe mới, sạch sẽ.",
    },
    { name: "Chị Thảo", location: "Trảng Bom", route: "Trảng Bom → Vũng Tàu", quote: "Đi Vũng Tàu trong ngày rất tiện, tài xế nhiệt tình chỉ chỗ ăn ngon." },
];
