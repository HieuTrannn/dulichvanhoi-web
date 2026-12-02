// Bản tiếng Anh: CHỈ phần chữ. Ảnh, nguồn ảnh, slug, số điện thoại... lấy từ site.ts (src/i18n/content.ts ghép lại).
// Thêm/sửa điểm đến trong site.ts thì sửa luôn ở đây; `npm test` báo nếu thiếu điểm đến hoặc lệch số điểm tham quan.
import type { Car, Destination } from "./site";

type DestinationText = Pick<Destination, "name" | "region" | "distance" | "duration" | "summary" | "intro" | "bestTime" | "tips" | "suggestedCar"> & {
    highlights: { name: string; text: string }[];
};

export const siteEn = {
    name: "Van Hoi Travel Car Rental",
    shortName: "Van Hoi Travel",
    tagline: "Private 4, 7, 16, 18, 29 & 45-seat vehicles with experienced drivers, available 24/7",
    description:
        "Private car hire with driver: Toyota Fortuner 7-seater, Ford Transit 16 & 18-seat vans from Dong Nai and Ho Chi Minh City to Vung Tau, Phan Thiet, Da Lat, Nha Trang and all provinces. New vehicles, experienced drivers, fair prices, 24/7 service.",
};

// Tiện ích chung của 2 xe Transit thế hệ mới (bản Premium / Premium+), cùng thứ tự với site.ts.
const transitAmenitiesEn = [
    "Power sliding door for easy boarding",
    "Air-conditioning with individual vents for every seat",
    "USB charging ports for rear passengers",
    "12.3-inch infotainment screen",
    "Cup holders",
    "Overhead luggage rack",
    "Folding last row for extra luggage space",
    "Airbags and 3-point seat belts",
    "Adaptive cruise control (ACC)",
    "First-aid kit",
];

/** `galleryAlt`: mô tả ảnh tiếng Anh, cùng thứ tự với `gallery` trong site.ts. */
export const carsEn: Record<string, Pick<Car, "name" | "color" | "use" | "specs" | "intro" | "facts" | "amenities"> & { galleryAlt?: string[] }> = {
    "transit-18-cho": {
        name: "Ford Transit 18-seater",
        color: "White",
        use: "Large groups, events",
        specs: ["New model, comfortable reclining seats", "USB charging, roof air-conditioning", "Ideal for companies and event shuttles"],
        intro: [
            "Our Ford Transit 18-seater is the all-new generation launched in Vietnam in July 2024, in Premium+ trim — the top of the Transit range. The high roof and spacious cabin let passengers move around comfortably.",
            "It is ideal for company groups, event shuttles, weddings, pilgrimages and large tour groups. The strong yet economical 2.3L diesel engine stays smooth and reliable on long trips such as Da Lat or Nha Trang.",
        ],
        facts: [
            { label: "Generation", value: "All-new Ford Transit (2024 onwards), Premium+ trim" },
            { label: "Seats", value: "18 seats" },
            { label: "Engine", value: "2.3L diesel, 6-speed manual" },
            { label: "Dimensions (L × W × H)", value: "5,998 × 2,068 × 2,775 mm" },
            { label: "Wheelbase", value: "3,750 mm" },
            { label: "Color", value: "White" },
        ],
        amenities: transitAmenitiesEn,
        galleryAlt: [
            "White Ford Transit 18-seater, front view",
            "Side view of the high-roof Ford Transit 18-seater",
            "Rear of the Van Hoi VIP Ford Transit 18-seater",
            "Sliding door and boarding step, looking into the cabin",
            "Interior: aisle between rows of cream leather seats",
        ],
    },
    "transit-16-cho": {
        name: "Ford Transit 16-seater",
        color: "Silver",
        use: "Groups of friends, business",
        specs: ["Spacious cabin, large luggage space", "Strong air-conditioning throughout", "Ideal for tour groups and pilgrimages"],
        intro: [
            "Our Ford Transit 16-seater is the all-new generation (launched in Vietnam in July 2024) in Premium trim, with a large grille, LED lights and a high roof. The cabin is roomy, the seats are comfortable and every seat has its own air-conditioning vent.",
            "A great choice for groups of friends, large families, business teams or pilgrimages of 10 – 16 people. Plenty of luggage space for multi-day trips.",
        ],
        facts: [
            { label: "Generation", value: "All-new Ford Transit (2024 onwards), Premium trim" },
            { label: "Seats", value: "16 seats" },
            { label: "Engine", value: "2.3L diesel, 6-speed manual" },
            { label: "Dimensions (L × W × H)", value: "5,998 × 2,068 × 2,775 mm" },
            { label: "Wheelbase", value: "3,750 mm" },
            { label: "Color", value: "Silver" },
        ],
        amenities: transitAmenitiesEn,
        galleryAlt: [
            "Silver Ford Transit 16-seater, front view",
            "Ford Transit 16-seater on a forest road — high clearance for rough roads",
            "Rear of the Van Hoi VIP Ford Transit 16-seater",
            "The 16-seater taking a pilgrimage group to a church",
            "Door-to-door pick-up with the 16-seater",
            "Interior: VIP leather seats with bottled water ready under the seat",
        ],
    },
    "fortuner-7-cho": {
        name: "Toyota Fortuner 7-seater",
        color: "Silver",
        use: "Families, airport",
        specs: ["High clearance, smooth on mountain passes", "Leather seats, dual-zone air-conditioning", "Ideal for families and business trips"],
        intro: [
            "The Toyota Fortuner 7-seater is Toyota's famously durable high-clearance SUV. It rides smoothly on mountain passes and rough roads — perfect for Da Lat, Bao Loc and other highland routes.",
            "Three rows seat up to 7 people, with leather seats and dual air-conditioning that keeps the rear rows cool. Ideal for families, airport transfers, business trips or small groups who want a private, flexible schedule.",
        ],
        facts: [
            { label: "Generation", value: "First-generation Toyota Fortuner (facelift)" },
            { label: "Seats", value: "7 seats (3 rows)" },
            { label: "Body type", value: "High-clearance SUV" },
            { label: "Dimensions (L × W × H)", value: "4,695 × 1,840 × 1,850 mm" },
            { label: "Wheelbase", value: "2,750 mm" },
            { label: "Color", value: "Silver" },
        ],
        amenities: [
            "Dual air-conditioning, cool in the rear rows too",
            "Leather seats and leather steering wheel",
            "CD/DVD player, radio, 6 speakers",
            "Power windows",
            "60:40 folding second row",
            "Airbags, ABS brakes",
        ],
        galleryAlt: [
            "Silver Toyota Fortuner 7-seater, side view",
            "Rear of the Van Hoi Toyota Fortuner 7-seater",
            "Van Hoi garage: the Fortuner 7-seater and two VIP Transit vans",
        ],
    },
};

/** Cùng thứ tự với `offerings` trong site.ts. */
export const offeringsEn = ["New 4 to 45-seat vehicles", "Airport transfers", "Sightseeing tours", "Wedding cars", "Hospital & clinic transfers"];

/** Cùng thứ tự với `services` trong site.ts. */
export const servicesEn = [
    { title: "New vehicles", text: "Clean, regularly serviced new vehicles with fresh interiors." },
    { title: "Experienced drivers", text: "Drivers who know the roads, courteous, smooth and punctual." },
    { title: "Fair prices", text: "Clear all-inclusive quotes with no hidden costs." },
    { title: "24/7 service", text: "Bookings and support day and night, including public holidays and Tet." },
];

export const areasEn = [
    { title: "Dong Nai", text: "Long Khanh, Bien Hoa, Long Thanh, Nhon Trach, Trang Bom, Xuan Loc and nearby communes." },
    { title: "Ho Chi Minh City", text: "Tan Son Nhat and Long Thanh airport transfers, and every ward and commune in the city." },
    { title: "Nationwide", text: "Long-distance trips, tours, pilgrimages and business travel to every province in Vietnam." },
];

export const reviewsEn = [
    {
        name: "Ms. Lan",
        location: "Long Khanh",
        route: "Long Khanh → Da Lat",
        quote: "Clean car and a cheerful driver. Our 3-day family trip to Da Lat was great.",
    },
    {
        name: "Mr. Tuan",
        location: "Bien Hoa",
        route: "Bien Hoa → Phan Thiet",
        quote: "Booked a 16-seater for our company trip to Phan Thiet. On time and fairly priced.",
    },
    {
        name: "Mrs. Hanh",
        location: "Xuan Loc",
        route: "Xuan Loc → Tac Say Church",
        quote: "Our overnight pilgrimage to Father Diep's shrine felt safe — the driver was very smooth.",
    },
    {
        name: "Mr. Minh",
        location: "Ho Chi Minh City",
        route: "Tan Son Nhat Airport → Long Khanh",
        quote: "Midnight airport pick-up and still right on time. New, clean car.",
    },
    {
        name: "Ms. Thao",
        location: "Trang Bom",
        route: "Trang Bom → Vung Tau",
        quote: "A convenient day trip to Vung Tau, and the driver recommended great places to eat.",
    },
];

export const destinationsEn: Record<string, DestinationText> = {
    "vung-tau": {
        name: "Vung Tau",
        region: "Ho Chi Minh City (formerly Ba Ria – Vung Tau Province)",
        distance: "about 90 – 110 km, 1.5 – 2 hours",
        duration: "Day trip or 2 days 1 night",
        summary: "The closest beach city — ideal for a day trip or a weekend with family or colleagues.",
        intro: [
            "Vung Tau is the go-to beach destination for people in Dong Nai and Ho Chi Minh City thanks to the short drive, long beaches and full range of services. Since the 2025 administrative reorganisation, Vung Tau has become part of Ho Chi Minh City.",
            "In a single day you can swim at Back Beach, climb Small Mountain for a panoramic view of the city and enjoy fresh seafood before heading home. The car picks you up at your door and waits for your group all day — no need to worry about weekend parking.",
        ],
        highlights: [
            { name: "Back Beach (Thuy Van)", text: "A long beach with fine sand, gentle waves and plenty of beachfront services." },
            { name: "Christ the King Statue", text: "On top of Small Mountain — climb over 800 steps for a panoramic sea view." },
            { name: "Vung Tau Lighthouse", text: "A historic lighthouse on Small Mountain and a great sunset viewpoint." },
            { name: "Nghinh Phong Cape – Hon Ba", text: "A path to the sea and the Hon Ba shrine, walkable only at low tide." },
            { name: "Banh khot & seafood", text: "Local banh khot pancakes, stingray hotpot and the Xom Luoi seafood market." },
        ],
        bestTime: "November – April (dry season, calm sea, little rain).",
        tips: ["Leave early (5 – 6 am) to avoid weekend and holiday traffic.", "Check the tide table if you want to walk out to Hon Ba."],
        suggestedCar: "Fortuner 7-seater for families, Transit 16 – 18-seater for company groups",
    },
    "phan-thiet": {
        name: "Phan Thiet",
        region: "Lam Dong Province (formerly the capital of Binh Thuan)",
        distance: "about 130 – 170 km, 2.5 – 3 hours via the Dau Giay – Phan Thiet expressway",
        duration: "2 days 1 night or 3 days 2 nights",
        summary: "A seaside city known for its water tower, fish sauce and resorts — the expressway makes the trip fast and smooth.",
        intro: [
            "Phan Thiet is a popular choice for company team-building trips and weekend getaways. Since 2025, Phan Thiet belongs to the new Lam Dong Province.",
            "Thanks to the Dau Giay – Phan Thiet expressway, the drive from Long Khanh takes only about 2.5 hours. Groups can combine Phan Thiet with Mui Ne, La Gi or Ke Ga on the same trip.",
        ],
        highlights: [
            { name: "Phan Thiet Water Tower", text: "The city's landmark on the Ca Ty River, most beautiful at night." },
            { name: "Po Sah Inu Cham Towers", text: "Ancient Cham temple towers on Ba Nai hill overlooking the sea." },
            { name: "Doi Duong – City Beach", text: "A seaside park and beach close to the city centre." },
            { name: "Local specialties", text: "Banh can, banh xeo, grilled lizard, sun-dried squid and Phan Thiet fish sauce." },
        ],
        bestTime: "November – April, sunny with clear water.",
        tips: ["Book resorts early for public holidays.", "Combine with Mui Ne on the same trip to save on transport."],
        suggestedCar: "Transit 16 – 18-seater for company groups and team building",
    },
    "mui-ne": {
        name: "Mui Ne",
        region: "Mui Ne Ward, Lam Dong Province (formerly Binh Thuan)",
        distance: "about 150 – 190 km, 3 – 3.5 hours",
        duration: "2 days 1 night",
        summary: "Sand dunes, fishing villages and beachfront resorts — famous for sunrise and photography.",
        intro: [
            "Mui Ne lies about 20 km from central Phan Thiet and is famous for sand dunes that change colour with the light, and a long strip of beachfront resorts.",
            "Trips usually start early to catch the sunrise over the dunes, followed by a visit to the fishing village and some time at the resort. Our drivers know the area well and plan the schedule so you don't miss the best light.",
        ],
        highlights: [
            { name: "Red Sand Dunes", text: "Golden-red dunes near the centre — sand sliding and sunsets." },
            { name: "White Sand Dunes (Bau Trang)", text: "White dunes beside a lotus lake, often called the 'little Sahara'." },
            { name: "Fairy Stream", text: "A small stream winding between red cliffs — walk it barefoot." },
            { name: "Mui Ne Fishing Village", text: "Hundreds of round basket boats and an early-morning fish market." },
        ],
        bestTime: "November – April; for sunrise on the dunes, be there by 5 am.",
        tips: ["Hire a jeep or ATV on site to reach the Bau Trang dunes.", "Bring sunglasses and a scarf — the sand blows in strong wind."],
        suggestedCar: "Fortuner 7-seater for families, Transit 16-seater for groups of friends",
    },
    lagi: {
        name: "La Gi",
        region: "La Gi Ward, Lam Dong Province (formerly La Gi Town, Binh Thuan)",
        distance: "about 110 – 140 km, 2.5 hours",
        duration: "Day trip or 2 days 1 night",
        summary: "Unspoilt, peaceful beaches and fresh, affordable seafood — a favourite weekend spot for families.",
        intro: [
            "La Gi (Lagi) was a coastal town of Binh Thuan and is now La Gi Ward of Lam Dong Province. Its beaches are still unspoilt and much quieter than Vung Tau, yet it is quite close to Long Khanh.",
            "Besides the beach, La Gi is home to Dinh Thay Thim — a major spiritual site of the region — and is close to Ke Ga Cape with its historic lighthouse.",
        ],
        highlights: [
            { name: "Dinh Thay Thim Temple", text: "A famous cultural and spiritual site with old architecture in a casuarina forest." },
            { name: "Ke Ga Cape", text: "A historic lighthouse on a small island and photogenic rocky shores." },
            { name: "Cam Binh Beach", text: "A long beach with clear water and many seafood restaurants." },
            { name: "La Gi Seafood Market", text: "Fresh seafood from the fishing port, cheaper than at big tourist spots." },
        ],
        bestTime: "November – May.",
        tips: ["Visit Ke Ga at low tide and follow the site management's guidance.", "The Dinh Thay Thim festival is very busy — book your car early."],
        suggestedCar: "Fortuner 7-seater, Transit 16-seater",
    },
    "da-lat": {
        name: "Da Lat",
        region: "Lam Dong Province",
        distance: "about 260 – 300 km, 6 – 7 hours via the Bao Loc Pass",
        duration: "3 days 2 nights",
        summary: "The city of flowers with a cool climate all year round. Our drivers know the Bao Loc Pass well and drive safely.",
        intro: [
            "Da Lat sits on the Lam Vien plateau and was developed by the French as a hill resort in the early 20th century. It has a cool climate all year, with old villas, pine hills and lakes.",
            "The road to Da Lat includes the winding Bao Loc Pass, so an experienced driver and a powerful, high-clearance vehicle make the trip safer and more comfortable.",
        ],
        highlights: [
            { name: "Xuan Huong Lake", text: "A lake in the city centre — walks, swan pedal boats and lakeside cafés." },
            { name: "Lam Vien Square", text: "Giant wild-sunflower and artichoke-bud structures by the lake." },
            { name: "Cau Dat Tea Hills", text: "Endless green tea hills — come early in the morning to see the clouds." },
            { name: "Truc Lam Zen Monastery – Tuyen Lam Lake", text: "A peaceful monastery overlooking the lake, reachable by cable car." },
            { name: "Da Lat Night Market", text: "Grilled rice paper, hot soy milk and local specialties." },
        ],
        bestTime: "December – March (dry season; cherry blossoms around January – February).",
        tips: ["Bring warm clothes — evenings can drop below 15°C.", "Travel overnight to arrive early and save a night's hotel."],
        suggestedCar: "Fortuner 7-seater (high clearance, good on passes), Transit 16 – 18-seater for groups",
    },
    "nha-trang": {
        name: "Nha Trang",
        region: "Nha Trang Ward, Khanh Hoa Province",
        distance: "about 380 – 420 km, 5.5 – 6.5 hours via the North – South expressway",
        duration: "3 days 2 nights or 4 days 3 nights",
        summary: "A beautiful bay with many islands and attractions, perfect for a longer holiday.",
        intro: [
            "Nha Trang has one of the most beautiful bays in Vietnam, with a beach running along the city centre and dozens of islands offshore.",
            "The North – South expressway has cut travel time significantly. Having the car with your group for the whole trip lets you plan sightseeing, mud baths and island trips freely, without relying on taxis.",
        ],
        highlights: [
            { name: "Po Nagar Cham Towers", text: "An ancient Cham tower complex by the Cai River, over 1,000 years old." },
            { name: "Tran Phu Beach", text: "The kilometres-long central beach and seaside park." },
            { name: "VinWonders Nha Trang", text: "An amusement park on Hon Tre Island, reached by cable car or boat." },
            { name: "Mineral mud baths", text: "Hot mineral mud bath spas to relax after a day of sightseeing." },
            { name: "Island tours", text: "Hon Mun and Hon Tam — snorkelling over coral and swimming in clear water." },
        ],
        bestTime: "January – August; avoid the rainy and storm season around October – December.",
        tips: ["Book island tours and VinWonders tickets in advance to skip the queues.", "On long trips, break the journey in Phan Thiet or Phan Rang."],
        suggestedCar: "Transit 16 – 18-seater for large groups, Fortuner for families",
    },
    "hodota-binh-chau": {
        name: "Hodota Binh Chau",
        region: "Binh Chau Commune, Ho Chi Minh City (formerly Xuyen Moc District, Ba Ria – Vung Tau)",
        distance: "about 100 – 130 km, 2.5 hours",
        duration: "Day trip or 2 days 1 night",
        summary: "Stay at Hodota by the Binh Chau hot springs in the middle of primary forest — mineral soaks, boiled eggs and mud baths.",
        intro: [
            "Hodota Resort & Boating Center sits by Nuoc Man Bridge on National Road 55, close to the Binh Chau hot springs — the most famous natural hot springs in southern Vietnam, with temperatures from about 37°C to over 80°C.",
            "Visitors usually combine a stay at Hodota with mineral soaks, mud baths, boiling eggs in the hot spring wells and walks in the Binh Chau – Phuoc Buu primary forest, then stop at Ho Tram or Ho Coc beach on the way back.",
        ],
        highlights: [
            { name: "Binh Chau Hot Springs", text: "Foot soaks, mineral baths and eggs boiled right in the hot spring." },
            { name: "Hodota Resort", text: "A riverside resort with boating and other activities." },
            { name: "Binh Chau – Phuoc Buu Forest", text: "A coastal primary forest nature reserve." },
            { name: "Ho Coc – Ho Tram Beach", text: "Unspoilt beaches nearby, easy to visit on the same day." },
        ],
        bestTime: "All year; mineral soaks are most pleasant early morning or late afternoon.",
        tips: [
            "Contact Hodota / the hot spring resort in advance for current prices and services.",
            "People with heart conditions or blood-pressure issues should seek advice before hot mineral soaks.",
        ],
        suggestedCar: "Fortuner 7-seater, Transit 16-seater",
    },
    "nui-ba-den-tay-ninh": {
        name: "Ba Den Mountain, Tay Ninh",
        region: "Binh Minh Ward, Tay Ninh Province",
        distance: "about 130 – 160 km, 3 – 3.5 hours",
        duration: "Day trip",
        summary: "The 986 m 'Roof of Southern Vietnam' with modern cable cars — a famous pilgrimage and spiritual destination.",
        intro: [
            "At 986 m, Ba Den Mountain is the highest peak in southern Vietnam. The Ba Den Mountain complex has been a national historical and scenic site since 1989.",
            "Cable cars take visitors to the summit in minutes to pay respects at the Tay Bo Da Son Buddha statue and watch the sea of clouds. A day trip is ideal for pilgrimage groups and families with elderly members.",
        ],
        highlights: [
            { name: "Cable car to the summit", text: "Modern cable car lines to the summit and Ba Pagoda." },
            { name: "Tay Bo Da Son Buddha Statue", text: "A bronze Buddha statue on the summit, with a sea of clouds in the early morning." },
            { name: "Ba Pagoda (Linh Son Tien Thach Tu)", text: "A pagoda halfway up the mountain, centre of the spring festival." },
            { name: "Cao Dai Holy See, Tay Ninh", text: "A unique religious building about 15 km from the mountain." },
        ],
        bestTime: "November – April (dry); very crowded during Tet and the first full moon of the lunar year.",
        tips: [
            "Check cable car prices and opening hours on the site's official website before you go.",
            "Bringing food into the site is restricted; consider ticket packages that include a buffet.",
        ],
        suggestedCar: "Transit 16 – 18-seater for pilgrimage groups",
    },
    "hanh-huong-cha-diep": {
        name: "Father Diep Pilgrimage",
        region: "Tac Say Church, Ca Mau Province (formerly Bac Lieu)",
        distance: "about 300 – 330 km, 6 – 7 hours",
        duration: "Overnight there, back the same day, or 2 days 1 night",
        summary: "Tac Say Church — resting place of Blessed Francis Xavier Truong Buu Diep, a major pilgrimage centre in the Mekong Delta.",
        intro: [
            "Father Francis Xavier Truong Buu Diep (1897 – 1946), known as Father Diep, became parish priest of Tac Say in 1930. On 2 July 2026 he was beatified at Tac Say — the first beatification ceremony held in Vietnam, attended by more than 70,000 people.",
            "Tac Say Church and Father Diep's tomb welcome pilgrims all year round, Catholic and non-Catholic alike. His feast day on 12 March is the busiest time of the year.",
        ],
        highlights: [
            { name: "Tac Say Church", text: "A large church and the pilgrimage centre of the Diocese of Can Tho." },
            { name: "Father Diep's Tomb & Chapel", text: "Where pilgrims come to pray and ask for blessings." },
            { name: "Bac Lieu Prince's House", text: "A famous old mansion, worth a stop on the way back." },
            { name: "Wind farm", text: "Hundreds of coastal wind turbines — a great photo spot." },
        ],
        bestTime: "All year; very crowded on the 12 March feast day and at weekends, so book early.",
        tips: ["Many groups leave at 10 – 11 pm to arrive early for morning Mass.", "Dress modestly when entering the church."],
        suggestedCar: "Transit 16 – 18-seater for pilgrimage and parish groups",
    },
    "long-hai": {
        name: "Long Hai – Ho Tram",
        region: "Long Hai and Ho Tram communes, Ho Chi Minh City (formerly Ba Ria – Vung Tau)",
        distance: "about 80 – 110 km, 2 hours",
        duration: "Day trip or 2 days 1 night",
        summary: "Quiet beaches next to Vung Tau with Dinh Co Temple, Minh Dam Mountain and beachfront resorts.",
        intro: [
            "Long Hai and Ho Tram are neighbouring coastal areas, quieter than Vung Tau but just as beautiful. They are a popular choice for weekend getaways, class reunions and company trips.",
            "Dinh Co Long Hai is a spiritual site of the local fishing community, holding a large festival every second lunar month. Ho Tram's coastline is lined with upscale resorts.",
        ],
        highlights: [
            { name: "Dinh Co Long Hai Temple", text: "A hillside spiritual site overlooking the sea, with a festival in the second lunar month." },
            { name: "Minh Dam Mountain", text: "A former resistance base with a beautiful coastal mountain road." },
            { name: "Long Hai Beach", text: "A nearby beach with many fresh-seafood restaurants." },
            { name: "Ho Tram Beach", text: "A long beach with resorts and a seaside golf course." },
        ],
        bestTime: "November – April.",
        tips: ["Combine Long Hai – Ho Tram – Binh Chau hot springs in a 2-day trip.", "The Dinh Co festival is very busy — leave early."],
        suggestedCar: "Fortuner 7-seater, Transit 16-seater",
    },
};
