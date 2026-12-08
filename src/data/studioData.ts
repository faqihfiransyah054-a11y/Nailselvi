import {
  EstimatorOption,
  LookbookCategory,
  LookbookItem,
  NailAccent,
  NailArtist,
  NailColorOption,
  NailShape,
  ServiceItem,
  TestimonialItem,
} from "@/types/studio";

export const NAIL_COLORS: NailColorOption[] = [
  {
    id: "sheer-pink",
    code: "VB-01",
    name: "Sheer Rosewater",
    category: "Sheer Pink",
    hex: "#F4D6DA",
    sheerOpacity: 0.78,
  },
  {
    id: "milky-white",
    code: "VB-02",
    name: "Milky Cloud",
    category: "Milky White",
    hex: "#FBF7F2",
    sheerOpacity: 0.88,
  },
  {
    id: "warm-nude",
    code: "VB-03",
    name: "Cashmere Nude",
    category: "Nude",
    hex: "#E6CBBF",
    sheerOpacity: 0.92,
  },
  {
    id: "dusty-rose",
    code: "VB-04",
    name: "Velvet Dusty Rose",
    category: "Pastel",
    hex: "#D8A7B1",
    sheerOpacity: 0.95,
  },
  {
    id: "sage-green",
    code: "VB-05",
    name: "Soft Sage Mist",
    category: "Sage Green",
    hex: "#BCC9B8",
    sheerOpacity: 0.94,
  },
  {
    id: "peach-syrup",
    code: "VB-06",
    name: "Korean Peach Syrup",
    category: "Pastel",
    hex: "#F2C6B8",
    sheerOpacity: 0.76,
  },
  {
    id: "lavender-milk",
    code: "VB-07",
    name: "Lilac Chiffon",
    category: "Pastel",
    hex: "#DDD2E2",
    sheerOpacity: 0.9,
  },
  {
    id: "mocha-taupe",
    code: "VB-08",
    name: "Almond Latte",
    category: "Nude",
    hex: "#C9B0A6",
    sheerOpacity: 0.95,
  },
];

export const NAIL_SHAPES: {
  id: NailShape;
  label: string;
  desc: string;
}[] = [
  { id: "Almond", label: "Almond", desc: "Ramping & feminin" },
  { id: "Coffin", label: "Coffin", desc: "Tapered modern chic" },
  { id: "Square", label: "Square", desc: "Tegas & rapi" },
  { id: "Stiletto", label: "Stiletto", desc: "Runcing elegan" },
  { id: "Round", label: "Round", desc: "Natural & lembut" },
];

export const NAIL_ACCENTS: {
  id: NailAccent;
  label: string;
  desc: string;
  badge: string;
}[] = [
  {
    id: "Polos (Clean Gloss)",
    label: "Clean Gloss",
    desc: "Kilau kaca lembut tanpa hiasan",
    badge: "Klasik",
  },
  {
    id: "French Tip",
    label: "French Tip",
    desc: "Ujung tipis elegan kontras lembut",
    badge: "Favorit",
  },
  {
    id: "Chrome / Pearl",
    label: "Chrome / Pearl",
    desc: "Efek glazed mutiara halus",
    badge: "Trending",
  },
  {
    id: "Glitter",
    label: "Fine Glitter",
    desc: "Taburan shimmer halus bergradasi",
    badge: "Berkilau",
  },
  {
    id: "Minimalist Flower",
    label: "Minimalist Flower",
    desc: "Lukisan kelopak mungil artistik",
    badge: "Hand-painted",
  },
];

export const LOOKBOOK_CATEGORIES: LookbookCategory[] = [
  "Semua",
  "Minimalist",
  "Korean Style",
  "Bridal",
  "French Twist",
  "3D Gel",
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "lb-1",
    title: "Peach Syrup Dewdrop",
    category: "Korean Style",
    price: 325000,
    durationMins: 90,
    colorCodes: ["VB-06 Peach Syrup", "VB-01 Sheer Rosewater"],
    description:
      "Efek gel transparan ala Seoul dengan gradasi blush halus dan aksen embun kristal bening.",
    image: "/images/lookbook-korean.png",
    aspectClass: "aspect-[4/5]",
    presetShape: "Almond",
    presetAccent: "Chrome / Pearl",
    presetColorHex: "#F2C6B8",
  },
  {
    id: "lb-2",
    title: "Silk Veil Bridal Pearl",
    category: "Bridal",
    price: 390000,
    durationMins: 110,
    colorCodes: ["VB-02 Milky Cloud", "VB-01 Sheer Rosewater"],
    description:
      "Putih susu lembut dengan mikro mutiara dan kelopak bunga 3D minimalis untuk hari istimewa.",
    image: "/images/lookbook-bridal.png",
    aspectClass: "aspect-[1/1]",
    presetShape: "Almond",
    presetAccent: "Minimalist Flower",
    presetColorHex: "#FBF7F2",
  },
  {
    id: "lb-3",
    title: "Dusty Rose Micro French",
    category: "French Twist",
    price: 295000,
    durationMins: 85,
    colorCodes: ["VB-03 Cashmere Nude", "VB-04 Dusty Rose"],
    description:
      "Interpretasi modern French manicure berujung tipis dusty rose dengan sentuhan champagne.",
    image: "/images/lookbook-french.png",
    aspectClass: "aspect-[3/4]",
    presetShape: "Almond",
    presetAccent: "French Tip",
    presetColorHex: "#E6CBBF",
  },
  {
    id: "lb-4",
    title: "Sage Whisper Negative Space",
    category: "Minimalist",
    price: 265000,
    durationMins: 75,
    colorCodes: ["VB-05 Soft Sage Mist", "VB-02 Milky Cloud"],
    description:
      "Garis bersih geometris lembut memadukan sage pastel dan ruang negatif natural yang menenangkan.",
    image: "/images/lookbook-minimalist.png",
    aspectClass: "aspect-[4/5]",
    presetShape: "Round",
    presetAccent: "Polos (Clean Gloss)",
    presetColorHex: "#BCC9B8",
  },
  {
    id: "lb-5",
    title: "Sculpted Aura Water Ripple",
    category: "3D Gel",
    price: 410000,
    durationMins: 120,
    colorCodes: ["VB-01 Sheer Rosewater", "VB-04 Dusty Rose"],
    description:
      "Gel bening bertekstur riak air di atas aura blush pink berkilau mutiara lembut.",
    image: "/images/lookbook-3dgel.png",
    aspectClass: "aspect-[1/1]",
    presetShape: "Coffin",
    presetAccent: "Chrome / Pearl",
    presetColorHex: "#F4D6DA",
  },
  {
    id: "lb-6",
    title: "Glazed Rosewater Silk",
    category: "Minimalist",
    price: 275000,
    durationMins: 75,
    colorCodes: ["VB-01 Sheer Rosewater", "VB-02 Milky Cloud"],
    description:
      "Tampilan kuku sehat berkilau satin mutiara dengan tone rosewater yang menyatu dengan warna kulit.",
    image: "/images/hero-nails.png",
    aspectClass: "aspect-[3/4]",
    presetShape: "Almond",
    presetAccent: "Chrome / Pearl",
    presetColorHex: "#F4D6DA",
  },
];

export const SERVICE_MENU: ServiceItem[] = [
  {
    id: "srv-russian",
    name: "Russian Dry Manicure",
    category: "Manicure",
    price: 165000,
    durationMins: 45,
    description:
      "Pembersihan kutikula presisi menggunakan e-file bit steril untuk hasil garis cat sangat rapat dan tahan lama.",
    popular: true,
  },
  {
    id: "srv-spa-mani",
    name: "Velvet Botanical Spa Manicure",
    category: "Manicure",
    price: 195000,
    durationMins: 55,
    description:
      "Perawatan kutikula lembut, eksfoliasi rose-oat scrub, masker tangan hangat, dan pijat aromaterapi.",
  },
  {
    id: "srv-gel-polish",
    name: "Signature Soft Gel Polish",
    category: "Gel & Extensions",
    price: 185000,
    durationMins: 50,
    description:
      "Aplikasi base coat penguat (builder overlay) + warna gel Jepang/Korea bebas HEMA yang lembut di kuku.",
    popular: true,
  },
  {
    id: "srv-extension",
    name: "Soft Gel Tip Extension",
    category: "Gel & Extensions",
    price: 310000,
    durationMins: 85,
    description:
      "Pemanjangan kuku ringan dengan bentuk Almond, Coffin, Square, atau Stiletto yang terasa natural dan lentur.",
  },
  {
    id: "srv-biab",
    name: "BIAB Natural Nail Strengthening",
    category: "Gel & Extensions",
    price: 245000,
    durationMins: 65,
    description:
      "Builder-in-a-bottle untuk kuku rapuh agar tumbuh kuat dengan kilau sheer milky pink natural.",
  },
  {
    id: "srv-custom-art",
    name: "Bespoke Korean & 3D Gel Art",
    category: "Art & Care",
    price: 35000,
    durationMins: 10,
    description:
      "Harga per jari untuk lukisan tangan halus, aura airbrush, micro French, pearl chrome, atau 3D clear gel.",
    popular: true,
  },
  {
    id: "srv-removal",
    name: "Gentle Soak-Off Removal",
    category: "Art & Care",
    price: 65000,
    durationMins: 25,
    description:
      "Pelepasan gel lama tanpa mengikis lapisan kuku asli, dilengkapi vitamin kutikula camellia oil.",
  },
];

export const ESTIMATOR_OPTIONS: EstimatorOption[] = [
  {
    id: "est-russian",
    name: "Russian Manicure",
    group: "base",
    price: 165000,
    durationMins: 45,
    note: "Pembersihan kutikula presisi & penguatan nail bed",
  },
  {
    id: "est-gel",
    name: "Gel Polish (Korea / Japan)",
    group: "base",
    price: 185000,
    durationMins: 50,
    note: "Termasuk builder overlay tipis & top coat gloss",
  },
  {
    id: "est-extension",
    name: "Nail Extension (Soft Gel Tip)",
    group: "base",
    price: 310000,
    durationMins: 85,
    note: "Bentuk Almond, Coffin, Square, atau Stiletto",
  },
  {
    id: "est-removal",
    name: "Nail Removal (Soak-Off)",
    group: "addon",
    price: 65000,
    durationMins: 25,
    note: "Gratis jika masih terdapat gel dari Velvet & Blush",
  },
  {
    id: "est-chrome",
    name: "Pearl / Glazed Chrome Finish",
    group: "addon",
    price: 55000,
    durationMins: 15,
    note: "Untuk seluruh 10 jari",
  },
  {
    id: "est-art-finger",
    name: "Custom Art per Jari",
    group: "addon",
    price: 35000,
    durationMins: 10,
    perUnitLabel: "jari",
    maxQty: 10,
    note: "Minimalist flower, 3D gel, atau micro French",
  },
];

export const NAIL_ARTISTS: NailArtist[] = [
  {
    id: "art-clara",
    name: "Clara Wijaya",
    role: "Lead Nail Artist & Founder",
    specialty: "Russian Manicure & Bridal Pearls",
    experience: "7 tahun pengalaman",
    avatarInitials: "CW",
  },
  {
    id: "art-hana",
    name: "Hana Kim",
    role: "Senior Korean Gel Specialist",
    specialty: "Syrup Gel, Aura & 3D Clear Gel",
    experience: "5 tahun pengalaman",
    avatarInitials: "HK",
  },
  {
    id: "art-nadia",
    name: "Nadia Putri",
    role: "Minimalist & Fine Line Artist",
    specialty: "Micro French & Botanical Line Art",
    experience: "4 tahun pengalaman",
    avatarInitials: "NP",
  },
];

export const TIME_SLOTS = [
  "10:00",
  "11:30",
  "13:00",
  "14:30",
  "16:00",
  "17:30",
  "19:00",
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    name: "Amelia Pratiwi",
    treatment: "Russian Manicure + Peach Syrup Gel",
    rating: 5,
    quote:
      "Rasanya bukan seperti salon biasa, melainkan sanctuary yang tenang. Kutikulaku super rapi tanpa terasa perih sama sekali, dan warna syrup gel-nya masih mulus setelah 4 minggu!",
    visitDate: "2 minggu lalu",
  },
  {
    id: "t-2",
    name: "Shania Tanoto",
    treatment: "Bridal Milky Pearl Extension",
    rating: 5,
    quote:
      "Bikin kuku pengantin di sini bareng Clara. Hasilnya tipis, natural, dan detail bunga 3D mutiaranya cantik banget di foto akad. Studio wangi teh chamomile dan super bersih.",
    visitDate: "1 bulan lalu",
  },
  {
    id: "t-3",
    name: "Keisha Larasati",
    treatment: "BIAB Strengthening + Micro French",
    rating: 5,
    quote:
      "Kuku asliku dulu tipis dan gampang patah. Setelah rutin treatment BIAB di Velvet & Blush, sekarang bisa punya almond nails panjang alami. Setiap alat dibuka langsung dari pouch steril!",
    visitDate: "3 minggu lalu",
  },
  {
    id: "t-4",
    name: "Bella Kusuma",
    treatment: "Virtual Customizer → 3D Water Ripple",
    rating: 5,
    quote:
      "Suka banget sama fitur Virtual Studio di web-nya! Aku coba mix Sage Mist sama pearl chrome sebelum datang, dan pas sampai studio tinggal tunjukin ringkasan booking-nya.",
    visitDate: "5 hari lalu",
  },
];

export const HYGIENE_PILLARS = [
  {
    title: "Autoclave Sterilization 134°C",
    description:
      "Seluruh instrumen stainless steel (gunting kutikula, pusher, & e-file bits) melalui pembersihan ultrasonik lalu disterilkan dengan autoclave medis bersuhu tinggi.",
  },
  {
    title: "Sealed Individual Pouches",
    description:
      "Setiap tamu mendapatkan satu paket alat steril tersegel yang hanya dibuka di depan Anda saat sesi dimulai, ditambah kikir kuku sekali pakai.",
  },
  {
    title: "HEMA-Free Japanese & Korean Gel",
    description:
      "Kami hanya memakai cat gel premium bersertifikat lembut, bebas bahan keras penyebab alergi, dan ramah untuk kuku sensitif maupun ibu hamil.",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
