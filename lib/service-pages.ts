// Content for the service pages: /services/<slug>/, /ms/harga/<slug>/, /zh/prices/<slug>/.
// Prices are NOT written here: each `rows` entry points at an id in the price list (or in the
// member promotions), and the page reads the number from the content data. Everything stated in
// the wording comes from the price list, the FAQ, the outlet pages or the blog posts.
import type { Lang } from "./seo";

type L3<T> = { en: T; ms: T; zh: T };
type QA = { q: string; a: string };

export type PriceRow = {
  /** id in the price list, or in the promotions when `promo` is true (then a member price is shown too). */
  id: string;
  promo?: boolean;
  label: L3<string>;
};

export type ServicePage = {
  slug: string;
  /** Image key, if the service has a photo. */
  image?: string;
  rows: PriceRow[];
  /** Other service pages worth a link. */
  related: string[];
  /** Blog post slug (English file name) worth a link, with the label in each language. */
  blog?: string;
  /** Only the Likas outlet has this. */
  likasOnly?: boolean;
  /** Offered at every outlet (the outlet pages list it in their standard price list). */
  allOutlets: boolean;
  name: L3<string>;
  /** Text for the <title> tag, before the brand. */
  metaTitle: L3<string>;
  metaDescription: L3<string>;
  /** 40 to 60 word direct answer shown first. */
  answer: L3<string>;
  who: L3<string>;
  included: L3<string[]>;
  time: L3<string>;
  faq: L3<QA[]>;
};

const SMALL: L3<string> = { en: "Small car", ms: "Kereta kecil", zh: "小型车" };
const BIG: L3<string> = { en: "Big car", ms: "Kereta besar", zh: "大型车" };

export const BLOG_BY_LANG: Record<string, L3<string>> = {
  "water-coating-vs-wax-vs-polish": {
    en: "water-coating-vs-wax-vs-polish",
    ms: "water-coating-wax-polish-beza",
    zh: "water-coating-vs-wax-vs-polish",
  },
  "rainbow-colour-shampoo-car-wash": {
    en: "rainbow-colour-shampoo-car-wash",
    ms: "syampu-pelangi-cuci-kereta",
    zh: "rainbow-colour-shampoo-car-wash",
  },
  "car-bad-smell-mould-cockroach": {
    en: "car-bad-smell-mould-cockroach",
    ms: "bau-busuk-kulat-lipas-dalam-kereta",
    zh: "car-bad-smell-mould-cockroach",
  },
  "car-wash-price-sabah": {
    en: "car-wash-price-sabah",
    ms: "harga-cuci-kereta-sabah",
    zh: "car-wash-price-sabah",
  },
  "drive-thru-car-wash-safe-for-paint": {
    en: "drive-thru-car-wash-safe-for-paint",
    ms: "cuci-kereta-pandu-lalu-selamat-untuk-cat",
    zh: "drive-thru-car-wash-safe-for-paint",
  },
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "normal-car-wash",
    rows: [
      { id: "normal-wash-small-car", label: SMALL },
      { id: "normal-wash-big-car", label: BIG },
      {
        id: "machine-wash-only-small-car",
        label: { en: "Machine wash only, small car", ms: "Cuci mesin sahaja, kereta kecil", zh: "仅机洗，小型车" },
      },
      {
        id: "machine-wash-only-big-car",
        label: { en: "Machine wash only, big car", ms: "Cuci mesin sahaja, kereta besar", zh: "仅机洗，大型车" },
      },
    ],
    related: ["rainbow-wash", "vacuum", "van-and-big-car-wash"],
    blog: "drive-thru-car-wash-safe-for-paint",
    allOutlets: true,
    name: { en: "Normal drive-thru car wash", ms: "Cuci kereta pandu lalu biasa", zh: "普通免下车洗车" },
    metaTitle: { en: "Drive-Thru Car Wash from RM9", ms: "Cuci Kereta Pandu Lalu dari RM9", zh: "免下车洗车 RM9 起" },
    metaDescription: {
      en: "A normal drive-thru wash at Speedy takes about 4 minutes and starts from RM9 for a small car and RM11 for a big car. See prices and what to expect.",
      ms: "Cuci biasa pandu lalu di Speedy ambil masa lebih kurang 4 minit, dari RM9 untuk kereta kecil dan RM11 untuk kereta besar. Lihat harga dan apa yang anda dapat.",
      zh: "Speedy 普通免下车洗车约 4 分钟，小型车 RM9 起，大型车 RM11。查看价格与洗车流程。",
    },
    answer: {
      en: "A normal wash at Speedy takes about 4 minutes and starts from RM9 for a small car and RM11 for a big car. You stay in your car while the machine and our team do the work. If your car is only lightly dusty, machine wash only is RM6 and RM8.",
      ms: "Cuci biasa di Speedy ambil masa lebih kurang 4 minit dan bermula dari RM9 untuk kereta kecil dan RM11 untuk kereta besar. Anda kekal dalam kereta sementara mesin dan pasukan kami buat kerja. Kalau kereta hanya berhabuk sedikit, cuci mesin sahaja RM6 dan RM8.",
      zh: "Speedy 普通洗车约 4 分钟，小型车 RM9 起，大型车 RM11。洗车时您留在车内，由机器和我们的团队处理。如果车子只是有一点灰尘，仅机洗是 RM6 和 RM8。",
    },
    who: {
      en: "Anyone who wants a quick, low-cost wash. The flat conveyor takes all types of cars, including low-chassis ones.",
      ms: "Sesiapa yang mahu cuci yang cepat dan murah. Konveyor rata kami sesuai untuk semua jenis kereta, termasuk yang casisnya rendah.",
      zh: "适合想要快速、实惠洗车的车主。平板输送带适合各种车型，包括底盘较低的车。",
    },
    included: {
      en: ["Drive-thru machine wash", "Flat conveyor, the first in Malaysia", "Open daily, 8AM to 8PM"],
      ms: ["Cuci mesin pandu lalu", "Konveyor rata, yang pertama di Malaysia", "Buka setiap hari, 8 pagi hingga 8 malam"],
      zh: ["免下车机器洗车", "平板输送带，马来西亚首创", "每天早上 8 点至晚上 8 点营业"],
    },
    time: {
      en: "About 4 minutes. You stay in your car the whole time.",
      ms: "Lebih kurang 4 minit. Anda kekal dalam kereta sepanjang masa.",
      zh: "大约 4 分钟，全程留在车内。",
    },
    faq: {
      en: [
        { q: "How much is a normal car wash at Speedy?", a: "A normal wash is RM9 for a small car and RM11 for a big car. Machine wash only is RM6 and RM8." },
        { q: "Is my car small or big?", a: "A small car is a sedan or compact, like a Toyota Vios. A big car is an MPV, 4WD or SUV, like a Toyota Hilux. High roof vans have their own price." },
        { q: "Can a low car be washed?", a: "Yes. Our flat conveyor suits all types of cars, including those with a low chassis." },
      ],
      ms: [
        { q: "Berapa harga cuci kereta biasa di Speedy?", a: "Cuci biasa RM9 untuk kereta kecil dan RM11 untuk kereta besar. Cuci mesin sahaja RM6 dan RM8." },
        { q: "Kereta saya kecil atau besar?", a: "Kereta kecil ialah sedan atau kompak, seperti Toyota Vios. Kereta besar ialah MPV, 4WD atau SUV, seperti Toyota Hilux. Van bumbung tinggi ada harga tersendiri." },
        { q: "Kereta rendah boleh dicuci?", a: "Boleh. Konveyor rata kami sesuai untuk semua jenis kereta, termasuk yang casisnya rendah." },
      ],
      zh: [
        { q: "Speedy 普通洗车多少钱？", a: "普通洗车小型车 RM9，大型车 RM11。仅机洗是 RM6 和 RM8。" },
        { q: "我的车算小型车还是大型车？", a: "小型车是轿车或紧凑型车，例如 Toyota Vios。大型车是 MPV、四驱车或 SUV，例如 Toyota Hilux。高顶厢型车有单独价格。" },
        { q: "底盘低的车可以洗吗？", a: "可以。我们的平板输送带适合各种车型，包括底盘较低的车。" },
      ],
    },
  },
  {
    slug: "rainbow-wash",
    image: "svc-rainbow",
    rows: [
      { id: "rainbow-wash-small-car", label: SMALL },
      { id: "rainbow-wash-big-car", label: BIG },
    ],
    related: ["normal-car-wash", "motorbike-wash", "van-and-big-car-wash"],
    blog: "rainbow-colour-shampoo-car-wash",
    allOutlets: true,
    name: { en: "Rainbow (colour) shampoo wash", ms: "Cuci Syampu Pelangi", zh: "彩虹洗车" },
    metaTitle: { en: "Rainbow Shampoo Car Wash from RM10", ms: "Cuci Syampu Pelangi dari RM10", zh: "彩虹洗车 RM10 起" },
    metaDescription: {
      en: "Rainbow Wash at Speedy uses imported shampoo with added wax in red, blue and yellow. From RM10 for a small car, RM12 for a big car. The colours do not stain.",
      ms: "Cuci Pelangi di Speedy guna syampu import dengan kandungan wax dalam warna merah, biru dan kuning. Dari RM10 kereta kecil, RM12 kereta besar. Warna tidak meninggalkan kesan.",
      zh: "Speedy 彩虹洗车使用含蜡的进口洗车液，有红、蓝、黄三色。小型车 RM10，大型车 RM12。颜色不会留下痕迹。",
    },
    answer: {
      en: "Rainbow Wash at Speedy uses imported, high quality shampoo with added wax, in red, blue and yellow. It costs RM10 for a small car and RM12 for a big car. The paint comes out shinier and smoother, and the colours do not stain your car.",
      ms: "Cuci Pelangi di Speedy menggunakan syampu import berkualiti tinggi dengan kandungan wax, dalam warna merah, biru dan kuning. Harganya RM10 untuk kereta kecil dan RM12 untuk kereta besar. Cat jadi lebih berkilat dan licin, dan warna tidak meninggalkan kesan pada kereta anda.",
      zh: "Speedy 彩虹洗车使用含蜡的优质进口洗车液，有红、蓝、黄三色。小型车 RM10，大型车 RM12。洗后车漆更亮更滑，颜色不会在车上留下痕迹。",
    },
    who: {
      en: "Drivers who want a shinier, smoother finish than a normal wash, and families who like the colourful foam.",
      ms: "Pemandu yang mahu kemasan lebih berkilat dan licin berbanding cuci biasa, dan keluarga yang suka buih berwarna.",
      zh: "想要比普通洗车更亮更滑的车漆，或喜欢彩色泡沫的家庭。",
    },
    included: {
      en: ["Imported, high quality shampoo with added wax", "Three colours: red, blue and yellow", "Same drive-thru wash, about 4 minutes"],
      ms: ["Syampu import berkualiti tinggi dengan kandungan wax", "Tiga warna: merah, biru dan kuning", "Cuci pandu lalu yang sama, lebih kurang 4 minit"],
      zh: ["含蜡的优质进口洗车液", "红、蓝、黄三种颜色", "同样的免下车洗车，约 4 分钟"],
    },
    time: {
      en: "About 4 minutes, the same as a normal wash.",
      ms: "Lebih kurang 4 minit, sama seperti cuci biasa.",
      zh: "约 4 分钟，与普通洗车相同。",
    },
    faq: {
      en: [
        { q: "Does Rainbow Shampoo stain my car?", a: "No. The red, blue and yellow colours do not stain your car after washing." },
        { q: "How much more is Rainbow Wash than a normal wash?", a: "RM1 more: RM10 against RM9 for a small car, and RM12 against RM11 for a big car." },
        { q: "Can I get colour shampoo for a van or a motorbike?", a: "Yes. A high roof van with colour shampoo is RM15 and a motorbike with colour shampoo is RM8." },
      ],
      ms: [
        { q: "Adakah Syampu Pelangi meninggalkan kesan pada kereta?", a: "Tidak. Warna merah, biru dan kuning itu tidak meninggalkan kesan pada kereta anda selepas dicuci." },
        { q: "Berapa lebih mahal Cuci Pelangi berbanding cuci biasa?", a: "RM1 lebih: RM10 berbanding RM9 untuk kereta kecil, dan RM12 berbanding RM11 untuk kereta besar." },
        { q: "Boleh guna syampu warna untuk van atau motosikal?", a: "Boleh. Van bumbung tinggi dengan syampu warna RM15 dan motosikal dengan syampu warna RM8." },
      ],
      zh: [
        { q: "彩虹洗车液会在车上留下痕迹吗？", a: "不会。红、蓝、黄三种颜色洗后不会在您的车上留下痕迹。" },
        { q: "彩虹洗车比普通洗车贵多少？", a: "贵 RM1：小型车 RM10 对 RM9，大型车 RM12 对 RM11。" },
        { q: "厢型车或摩托车可以用彩色洗车液吗？", a: "可以。高顶厢型车使用彩色洗车液是 RM15，摩托车是 RM8。" },
      ],
    },
  },
  {
    slug: "vacuum",
    image: "svc-vacuum",
    rows: [
      { id: "vacuum-small-car", label: SMALL },
      { id: "vacuum-big-car", label: BIG },
      { id: "wash-cushion", label: { en: "Seat cleaning (Wash Cushion)", ms: "Cuci kusyen tempat duduk", zh: "座椅清洗" } },
      { id: "clean-carpet", label: { en: "Clean carpet", ms: "Cuci karpet", zh: "清洗地毯" } },
    ],
    related: ["normal-car-wash", "anti-bacteria-fogging"],
    blog: "car-bad-smell-mould-cockroach",
    allOutlets: true,
    name: { en: "Vacuum and interior cleaning", ms: "Vakum dan pembersihan dalaman", zh: "吸尘与内饰清洁" },
    metaTitle: { en: "Car Vacuum and Interior Cleaning", ms: "Vakum dan Cuci Dalaman Kereta", zh: "车内吸尘与内饰清洁" },
    metaDescription: {
      en: "Speedy car vacuum from RM9 (small car) and RM11 (big car): seats, carpet, windows, dashboard, drying and tyre wax. Seat and carpet cleaning prices too.",
      ms: "Vakum kereta Speedy dari RM9 (kecil) dan RM11 (besar): tempat duduk, karpet, cermin, papan pemuka, pengeringan dan wax tayar. Harga cuci kusyen dan karpet turut disertakan.",
      zh: "Speedy 车内吸尘小型车 RM9、大型车 RM11：座椅、地毯、车窗、仪表台、擦干与轮胎打蜡。另附座椅与地毯清洗价格。",
    },
    answer: {
      en: "Speedy vacuum costs RM9 for a small car and RM11 for a big car. It covers car seat vacuuming, carpet, windows and dashboard cleaning, car drying and tyre waxing. For stains and bad odour, seat cleaning starts from RM250 and carpet cleaning from RM50.",
      ms: "Vakum Speedy RM9 untuk kereta kecil dan RM11 untuk kereta besar. Ia meliputi vakum tempat duduk, pembersihan karpet, cermin dan papan pemuka, pengeringan kereta dan wax tayar. Untuk kesan kotoran dan bau busuk, cuci kusyen dari RM250 dan cuci karpet dari RM50.",
      zh: "Speedy 吸尘小型车 RM9，大型车 RM11。包括座椅吸尘、地毯、车窗与仪表台清洁、擦干车身和轮胎打蜡。如需去除污渍和异味，座椅清洗 RM250 起，地毯清洗 RM50 起。",
    },
    who: {
      en: "Drivers whose car interior has dust, crumbs or light dirt. For deeper stains and bad odour, ask about seat or carpet cleaning.",
      ms: "Pemandu yang bahagian dalam keretanya berhabuk, bersepah serbuk atau kotor ringan. Untuk kesan kotoran yang dalam dan bau busuk, tanya tentang cuci kusyen atau karpet.",
      zh: "车内有灰尘、碎屑或轻微脏污的车主。若有较深的污渍和异味，请咨询座椅或地毯清洗。",
    },
    included: {
      en: ["Car seats vacuumed", "Carpet, windows and dashboard cleaned", "Car drying", "Tyre waxing"],
      ms: ["Vakum tempat duduk kereta", "Karpet, cermin dan papan pemuka dibersihkan", "Pengeringan kereta", "Wax tayar"],
      zh: ["座椅吸尘", "清洁地毯、车窗和仪表台", "擦干车身", "轮胎打蜡"],
    },
    time: {
      en: "The wash itself is about 4 minutes. Ask the crew at your outlet how long the vacuum takes for your car.",
      ms: "Cuci itu sendiri lebih kurang 4 minit. Tanya krew di cawangan anda berapa lama vakum untuk kereta anda.",
      zh: "洗车本身约 4 分钟。吸尘需要多久，请向分店工作人员询问。",
    },
    faq: {
      en: [
        { q: "What does the Speedy vacuum include?", a: "Car seats vacuuming, carpet, windows and dashboard cleaning, car drying and tyre waxing." },
        { q: "How much is interior cleaning?", a: "Vacuum is RM9 for a small car and RM11 for a big car. Seat cleaning (Wash Cushion) is from RM250, and carpet cleaning is from RM50 depending on length, width and thickness." },
        { q: "Can you remove stains and bad odour from my seats?", a: "Our car seat cleaning method removes stains, germs and bad odour from your car's interior. It is priced from RM250." },
      ],
      ms: [
        { q: "Apa yang termasuk dalam vakum Speedy?", a: "Vakum tempat duduk kereta, pembersihan karpet, cermin dan papan pemuka, pengeringan kereta dan wax tayar." },
        { q: "Berapa harga pembersihan dalaman?", a: "Vakum RM9 untuk kereta kecil dan RM11 untuk kereta besar. Cuci kusyen (Wash Cushion) dari RM250, dan cuci karpet dari RM50 mengikut panjang, lebar dan ketebalan." },
        { q: "Boleh hilangkan kesan kotoran dan bau busuk pada tempat duduk?", a: "Kaedah cuci tempat duduk kami menghilangkan kesan kotoran, kuman dan bau busuk di bahagian dalam kereta. Harganya dari RM250." },
      ],
      zh: [
        { q: "Speedy 的吸尘包括什么？", a: "座椅吸尘、地毯、车窗和仪表台清洁、擦干车身和轮胎打蜡。" },
        { q: "车内清洁多少钱？", a: "吸尘小型车 RM9，大型车 RM11。座椅清洗（Wash Cushion）RM250 起，地毯清洗 RM50 起，按长度、宽度和厚度计价。" },
        { q: "可以去除座椅的污渍和异味吗？", a: "我们的座椅清洗方式可去除车内的污渍、细菌和异味，价格 RM250 起。" },
      ],
    },
  },
  {
    slug: "water-coating",
    image: "svc-water-coating",
    rows: [
      { id: "service-water-coating-small-car", promo: true, label: SMALL },
      { id: "service-water-coating-big-car", promo: true, label: BIG },
    ],
    related: ["wax-and-polish", "normal-car-wash"],
    blog: "water-coating-vs-wax-vs-polish",
    allOutlets: false,
    name: { en: "Water coating", ms: "Water coating", zh: "水镀膜（Water Coating）" },
    metaTitle: { en: "Water Coating from RM12", ms: "Water Coating dari RM12", zh: "水镀膜 RM12 起" },
    metaDescription: {
      en: "Water coating at Speedy is RM12 for a small car and RM15 for a big car. A water-repellent coating that helps protect paint from UV damage and keeps the shine.",
      ms: "Water coating di Speedy RM12 untuk kereta kecil dan RM15 untuk kereta besar. Salutan tahan air yang membantu melindungi cat daripada kerosakan UV dan mengekalkan kilat.",
      zh: "Speedy 水镀膜小型车 RM12，大型车 RM15。防水镀膜有助于保护车漆免受紫外线伤害并保持光泽。",
    },
    answer: {
      en: "Water coating at Speedy costs RM12 for a small car and RM15 for a big car, and a little less for app members. It is a water-repellent coating that helps protect your car's paint from UV damage and keeps your car's shine.",
      ms: "Water coating di Speedy RM12 untuk kereta kecil dan RM15 untuk kereta besar, dan lebih murah sedikit untuk ahli app. Ia ialah salutan tahan air yang membantu melindungi cat kereta daripada kerosakan UV dan mengekalkan kilat kereta anda.",
      zh: "Speedy 水镀膜小型车 RM12，大型车 RM15，应用会员更优惠。这是一层防水镀膜，有助于保护车漆免受紫外线伤害，并保持车身光泽。",
    },
    who: {
      en: "Drivers who park outside in the sun and rain and want to protect the paint at a low price.",
      ms: "Pemandu yang meletak kereta di luar di bawah matahari dan hujan dan mahu melindungi cat dengan harga murah.",
      zh: "把车停在户外、经常日晒雨淋，想以低价保护车漆的车主。",
    },
    included: {
      en: ["A water-repellent coating on the paint", "Helps protect against UV damage", "Helps preserve the shine"],
      ms: ["Salutan tahan air pada cat", "Membantu melindungi daripada kerosakan UV", "Membantu mengekalkan kilat"],
      zh: ["车漆表面防水镀膜", "有助于抵御紫外线伤害", "有助于保持光泽"],
    },
    time: {
      en: "Done at the outlet. Ask the crew how long it takes for your car.",
      ms: "Dibuat di cawangan. Tanya krew berapa lama untuk kereta anda.",
      zh: "在分店进行，所需时间请向工作人员询问。",
    },
    faq: {
      en: [
        { q: "How much is water coating at Speedy?", a: "RM12 for a small car and RM15 for a big car. App members pay RM10 and RM12." },
        { q: "How long does water coating last?", a: "We cannot give a number of months. It depends on the car, where it is parked, how often it rains and how often you wash it." },
        { q: "What is the difference between water coating, wax and polish?", a: "Water coating is a water-repellent coating. Wax Body adds a protective layer, and Polish Body removes minor scratches and swirls. Our blog post compares them." },
      ],
      ms: [
        { q: "Berapa harga water coating di Speedy?", a: "RM12 untuk kereta kecil dan RM15 untuk kereta besar. Ahli app bayar RM10 dan RM12." },
        { q: "Berapa lama water coating bertahan?", a: "Kami tidak boleh beri bilangan bulan. Ia bergantung pada kereta, tempat letak, kekerapan hujan dan kekerapan anda mencuci." },
        { q: "Apa beza water coating, wax dan polish?", a: "Water coating ialah salutan tahan air. Wax Body menambah lapisan pelindung, dan Polish Body membuang calar halus dan swirl. Artikel blog kami membandingkannya." },
      ],
      zh: [
        { q: "Speedy 水镀膜多少钱？", a: "小型车 RM12，大型车 RM15。应用会员价 RM10 和 RM12。" },
        { q: "水镀膜能维持多久？", a: "我们无法给出具体月数。这取决于车辆、停放位置、下雨频率和洗车频率。" },
        { q: "水镀膜、打蜡和抛光有什么区别？", a: "水镀膜是防水涂层。车身打蜡增加一层保护层，车身抛光去除轻微刮痕和旋纹。我们的博客文章有详细比较。" },
      ],
    },
  },
  {
    slug: "wax-and-polish",
    image: "svc-polish-body",
    rows: [
      { id: "wax-tyre-small-car", label: { en: "Wax tyre, small car", ms: "Wax tayar, kereta kecil", zh: "轮胎打蜡，小型车" } },
      { id: "wax-tyre-big-car", label: { en: "Wax tyre, big car", ms: "Wax tayar, kereta besar", zh: "轮胎打蜡，大型车" } },
      { id: "wax-body", label: { en: "Wax body", ms: "Wax badan kereta", zh: "车身打蜡" } },
      { id: "polish-body", label: { en: "Polish body", ms: "Polish badan kereta", zh: "车身抛光" } },
      { id: "polish-glass-coating-windscreen", label: { en: "Polish & glass coating, windscreen only", ms: "Polish & glass coating, cermin depan sahaja", zh: "抛光与玻璃镀膜，仅前挡风玻璃" } },
      { id: "polish-glass-coating-all", label: { en: "Polish & glass coating, all glass", ms: "Polish & glass coating, semua cermin", zh: "抛光与玻璃镀膜，全车玻璃" } },
    ],
    related: ["water-coating", "normal-car-wash"],
    blog: "water-coating-vs-wax-vs-polish",
    allOutlets: false,
    name: { en: "Wax and polish", ms: "Wax dan polish", zh: "打蜡与抛光" },
    metaTitle: { en: "Car Wax and Polish from RM90", ms: "Wax dan Polish Kereta dari RM90", zh: "车身打蜡抛光 RM90 起" },
    metaDescription: {
      en: "Speedy car wax from RM90 and body polish from RM220, plus tyre wax and glass polish prices. See what each one does for your paint.",
      ms: "Wax kereta Speedy dari RM90 dan polish badan dari RM220, serta harga wax tayar dan polish cermin. Lihat apa yang setiap satu lakukan untuk cat anda.",
      zh: "Speedy 车身打蜡 RM90 起，车身抛光 RM220 起，另有轮胎打蜡和玻璃抛光价格。了解各项服务对车漆的作用。",
    },
    answer: {
      en: "At Speedy, Wax Body starts from RM90 and Polish Body from RM220. Wax is a layer of protective material that keeps your car shiny and protects the paint from UV. Polish removes surface scratches, swirls, oxidation, dirt and other minor imperfections.",
      ms: "Di Speedy, Wax Body bermula dari RM90 dan Polish Body dari RM220. Wax ialah lapisan bahan pelindung yang mengekalkan kilat kereta dan melindungi cat daripada UV. Polish membuang calar permukaan, swirl, pengoksidaan, kotoran dan kecacatan kecil lain.",
      zh: "在 Speedy，车身打蜡 RM90 起，车身抛光 RM220 起。蜡是一层保护材料，让车身保持光亮并保护车漆免受紫外线伤害。抛光可去除表面刮痕、旋纹、氧化、污垢和其他轻微瑕疵。",
    },
    who: {
      en: "Drivers whose paint looks dull or has fine scratches (polish), or who want a protective layer and more gloss (wax).",
      ms: "Pemandu yang catnya nampak kusam atau ada calar halus (polish), atau mahu lapisan pelindung dan kilat lebih (wax).",
      zh: "车漆暗淡或有细小刮痕的车主（抛光），或想要保护层和更多光泽的车主（打蜡）。",
    },
    included: {
      en: ["Wax Body: a protective layer that keeps the shine and protects from UV", "Polish Body: removes surface scratches, swirls and oxidation", "Wax Tyre, with the wash or vacuum", "Polish and glass coating for the windscreen or all glass"],
      ms: ["Wax Body: lapisan pelindung yang mengekalkan kilat dan melindungi daripada UV", "Polish Body: membuang calar permukaan, swirl dan pengoksidaan", "Wax Tayar, bersama cuci atau vakum", "Polish dan glass coating untuk cermin depan atau semua cermin"],
      zh: ["车身打蜡：保护层，保持光泽并抵御紫外线", "车身抛光：去除表面刮痕、旋纹和氧化", "轮胎打蜡", "前挡风玻璃或全车玻璃的抛光与玻璃镀膜"],
    },
    time: {
      en: "Done at the outlet. Ask the crew how long it takes for your car.",
      ms: "Dibuat di cawangan. Tanya krew berapa lama untuk kereta anda.",
      zh: "在分店进行，所需时间请向工作人员询问。",
    },
    faq: {
      en: [
        { q: "What is the difference between wax and polish?", a: "Wax is a protective layer that keeps the car shiny and protects the paint from UV. Polish removes surface scratches, swirls, oxidation and other minor imperfections." },
        { q: "How much is wax and polish at Speedy?", a: "Wax Body is from RM90 and Polish Body is from RM220. Tyre wax is RM1 for a small car and RM2 for a big car." },
        { q: "Should I wax, polish or water coat?", a: "It depends on your paint and budget. Our blog post compares water coating, wax, polish and glass coating so you can choose." },
      ],
      ms: [
        { q: "Apa beza wax dan polish?", a: "Wax ialah lapisan pelindung yang mengekalkan kilat dan melindungi cat daripada UV. Polish membuang calar permukaan, swirl, pengoksidaan dan kecacatan kecil lain." },
        { q: "Berapa harga wax dan polish di Speedy?", a: "Wax Body dari RM90 dan Polish Body dari RM220. Wax tayar RM1 untuk kereta kecil dan RM2 untuk kereta besar." },
        { q: "Patutkah saya wax, polish atau water coating?", a: "Ia bergantung pada cat dan bajet anda. Artikel blog kami membandingkan water coating, wax, polish dan glass coating supaya anda boleh pilih." },
      ],
      zh: [
        { q: "打蜡和抛光有什么区别？", a: "蜡是保护层，让车身保持光亮并保护车漆免受紫外线伤害。抛光可去除表面刮痕、旋纹、氧化和其他轻微瑕疵。" },
        { q: "Speedy 打蜡和抛光多少钱？", a: "车身打蜡 RM90 起，车身抛光 RM220 起。轮胎打蜡小型车 RM1，大型车 RM2。" },
        { q: "我该选打蜡、抛光还是水镀膜？", a: "这取决于您的车漆状况和预算。我们的博客文章比较了水镀膜、打蜡、抛光和玻璃镀膜，方便您选择。" },
      ],
    },
  },
  {
    slug: "anti-bacteria-fogging",
    image: "svc-anti-bacteria",
    rows: [
      { id: "service-anti-bacteria-fogging-small-car", promo: true, label: SMALL },
      { id: "service-anti-bacteria-fogging-big-car", promo: true, label: BIG },
    ],
    related: ["vacuum", "normal-car-wash"],
    blog: "car-bad-smell-mould-cockroach",
    allOutlets: false,
    name: { en: "Anti-bacteria fogging", ms: "Fogging anti bakteria", zh: "抗菌雾化消毒" },
    metaTitle: { en: "Anti-Bacteria Car Fogging from RM25", ms: "Fogging Anti Bakteria Kereta dari RM25", zh: "汽车抗菌雾化 RM25 起" },
    metaDescription: {
      en: "Anti-bacteria fogging at Speedy is RM25 for a small car and RM30 for a big car. It kills 99.9% of bacteria and helps remove bad odours inside your car.",
      ms: "Fogging anti bakteria di Speedy RM25 untuk kereta kecil dan RM30 untuk kereta besar. Membunuh 99.9% bakteria dan membantu hilangkan bau busuk dalam kereta.",
      zh: "Speedy 抗菌雾化小型车 RM25，大型车 RM30。杀灭 99.9% 细菌，帮助去除车内异味。",
    },
    answer: {
      en: "Anti-bacteria fogging at Speedy costs RM25 for a small car and RM30 for a big car, with member prices of RM20 and RM25. It kills 99.9% of bacteria while helping to purify the air and remove bad odours inside your car.",
      ms: "Fogging anti bakteria di Speedy RM25 untuk kereta kecil dan RM30 untuk kereta besar, dengan harga ahli RM20 dan RM25. Ia membunuh 99.9% bakteria sambil membantu membersihkan udara dan menghilangkan bau busuk dalam kereta.",
      zh: "Speedy 抗菌雾化小型车 RM25，大型车 RM30，会员价 RM20 和 RM25。可杀灭 99.9% 细菌，同时帮助净化车内空气、去除异味。",
    },
    who: {
      en: "Drivers whose car has a musty smell that keeps coming back.",
      ms: "Pemandu yang keretanya ada bau hapak yang asyik datang balik.",
      zh: "车内霉味总是挥之不去的车主。",
    },
    included: {
      en: ["Kills 99.9% of bacteria", "Helps purify the air in your car", "Helps remove bad odours"],
      ms: ["Membunuh 99.9% bakteria", "Membantu membersihkan udara dalam kereta", "Membantu hilangkan bau busuk"],
      zh: ["杀灭 99.9% 细菌", "帮助净化车内空气", "帮助去除异味"],
    },
    time: {
      en: "Done at the outlet. Ask the crew how long it takes for your car.",
      ms: "Dibuat di cawangan. Tanya krew berapa lama untuk kereta anda.",
      zh: "在分店进行，所需时间请向工作人员询问。",
    },
    faq: {
      en: [
        { q: "How much is anti-bacteria fogging?", a: "RM25 for a small car and RM30 for a big car. App members pay RM20 and RM25." },
        { q: "What does fogging do?", a: "It kills 99.9% of bacteria while helping to purify and deodorise the car." },
        { q: "What about cockroaches in the car?", a: "Dr Fresh is the insect and bacteria killer sold at Speedy, especially for cockroaches. It is RM42 normally and RM35 for app members." },
      ],
      ms: [
        { q: "Berapa harga fogging anti bakteria?", a: "RM25 untuk kereta kecil dan RM30 untuk kereta besar. Ahli app bayar RM20 dan RM25." },
        { q: "Apa yang fogging lakukan?", a: "Ia membunuh 99.9% bakteria sambil membantu membersihkan dan menyahbau kereta." },
        { q: "Bagaimana kalau ada lipas dalam kereta?", a: "Dr Fresh ialah pembasmi serangga dan bakteria yang dijual di Speedy, terutama untuk lipas. Harganya RM42 dan RM35 untuk ahli app." },
      ],
      zh: [
        { q: "抗菌雾化多少钱？", a: "小型车 RM25，大型车 RM30。应用会员价 RM20 和 RM25。" },
        { q: "雾化消毒有什么作用？", a: "杀灭 99.9% 细菌，同时帮助净化车内空气并去除异味。" },
        { q: "车里有蟑螂怎么办？", a: "Dr Fresh 是 Speedy 销售的杀虫抗菌产品，尤其针对蟑螂。原价 RM42，应用会员 RM35。" },
      ],
    },
  },
  {
    slug: "motorbike-wash",
    rows: [
      { id: "wash-motor-normal-shampoo", label: { en: "Normal shampoo", ms: "Syampu biasa", zh: "普通洗车液" } },
      { id: "wash-motor-colour-shampoo", label: { en: "Colour shampoo", ms: "Syampu warna", zh: "彩色洗车液" } },
    ],
    related: ["rainbow-wash", "normal-car-wash"],
    allOutlets: false,
    name: { en: "Motorbike wash", ms: "Cuci motosikal", zh: "摩托车清洗" },
    metaTitle: { en: "Motorbike Wash from RM6", ms: "Cuci Motosikal dari RM6", zh: "摩托车清洗 RM6 起" },
    metaDescription: {
      en: "Motorbike wash at Speedy is RM6 with normal shampoo and RM8 with colour shampoo. See the price and ask an outlet to confirm before you go.",
      ms: "Cuci motosikal di Speedy RM6 dengan syampu biasa dan RM8 dengan syampu warna. Lihat harga dan tanya cawangan untuk pastikan sebelum anda datang.",
      zh: "Speedy 摩托车清洗，普通洗车液 RM6，彩色洗车液 RM8。查看价格，出发前可向分店确认。",
    },
    answer: {
      en: "A motorbike wash at Speedy is RM6 with normal shampoo and RM8 with colour shampoo. The colours in the Rainbow Shampoo do not stain. If you are not sure which outlet to go to, WhatsApp us and we will confirm.",
      ms: "Cuci motosikal di Speedy RM6 dengan syampu biasa dan RM8 dengan syampu warna. Warna dalam Syampu Pelangi tidak meninggalkan kesan. Kalau tidak pasti cawangan mana untuk dituju, WhatsApp kami dan kami akan sahkan.",
      zh: "Speedy 摩托车清洗，普通洗车液 RM6，彩色洗车液 RM8。彩虹洗车液的颜色不会留下痕迹。如果不确定去哪家分店，请 WhatsApp 我们确认。",
    },
    who: {
      en: "Motorbike riders who want a clean bike at a low price.",
      ms: "Penunggang motosikal yang mahu motosikal bersih dengan harga murah.",
      zh: "想以低价清洗摩托车的车主。",
    },
    included: {
      en: ["Wash with normal shampoo, or", "Wash with colour shampoo"],
      ms: ["Cuci dengan syampu biasa, atau", "Cuci dengan syampu warna"],
      zh: ["使用普通洗车液清洗，或", "使用彩色洗车液清洗"],
    },
    time: {
      en: "Ask the crew at your outlet how long it takes.",
      ms: "Tanya krew di cawangan anda berapa lama ia ambil masa.",
      zh: "所需时间请向分店工作人员询问。",
    },
    faq: {
      en: [
        { q: "How much is a motorbike wash?", a: "RM6 with normal shampoo and RM8 with colour shampoo." },
        { q: "Does the colour shampoo stain?", a: "No. The red, blue and yellow colours do not stain after washing." },
        { q: "Which outlets wash motorbikes?", a: "Please WhatsApp us or call your outlet to confirm before you go." },
      ],
      ms: [
        { q: "Berapa harga cuci motosikal?", a: "RM6 dengan syampu biasa dan RM8 dengan syampu warna." },
        { q: "Adakah syampu warna meninggalkan kesan?", a: "Tidak. Warna merah, biru dan kuning tidak meninggalkan kesan selepas dicuci." },
        { q: "Cawangan mana yang cuci motosikal?", a: "Sila WhatsApp kami atau telefon cawangan anda untuk pastikan sebelum datang." },
      ],
      zh: [
        { q: "摩托车清洗多少钱？", a: "普通洗车液 RM6，彩色洗车液 RM8。" },
        { q: "彩色洗车液会留下痕迹吗？", a: "不会。红、蓝、黄三种颜色洗后不会留下痕迹。" },
        { q: "哪些分店可以洗摩托车？", a: "出发前请 WhatsApp 我们或致电分店确认。" },
      ],
    },
  },
  {
    slug: "van-and-big-car-wash",
    rows: [
      { id: "normal-wash-big-car", label: { en: "Big car, normal shampoo", ms: "Kereta besar, syampu biasa", zh: "大型车，普通洗车液" } },
      { id: "rainbow-wash-big-car", label: { en: "Big car, Rainbow Wash", ms: "Kereta besar, Cuci Pelangi", zh: "大型车，彩虹洗车" } },
      { id: "high-roof-van-normal-shampoo", label: { en: "High roof van, normal shampoo", ms: "Van bumbung tinggi, syampu biasa", zh: "高顶厢型车，普通洗车液" } },
      { id: "high-roof-van-colour-shampoo", label: { en: "High roof van, colour shampoo", ms: "Van bumbung tinggi, syampu warna", zh: "高顶厢型车，彩色洗车液" } },
    ],
    related: ["normal-car-wash", "rainbow-wash"],
    blog: "car-wash-price-sabah",
    allOutlets: false,
    name: { en: "Van and big car wash", ms: "Cuci van dan kereta besar", zh: "厢型车与大型车清洗" },
    metaTitle: { en: "Van and Big Car Wash Prices", ms: "Harga Cuci Van dan Kereta Besar", zh: "厢型车与大型车洗车价格" },
    metaDescription: {
      en: "Big car wash from RM11 and high roof van wash from RM12 at Speedy. Find out if your car is small or big, and see the Rainbow and colour shampoo prices.",
      ms: "Cuci kereta besar dari RM11 dan van bumbung tinggi dari RM12 di Speedy. Ketahui kereta anda kecil atau besar, dan lihat harga Cuci Pelangi dan syampu warna.",
      zh: "Speedy 大型车洗车 RM11 起，高顶厢型车 RM12 起。了解您的车属于小型还是大型，并查看彩虹及彩色洗车液价格。",
    },
    answer: {
      en: "A big car wash at Speedy is RM11 with normal shampoo and RM12 with Rainbow Wash. High roof vans have their own price: RM12 with normal shampoo and RM15 with colour shampoo. A big car is an MPV, 4WD or SUV, like a Toyota Hilux.",
      ms: "Cuci kereta besar di Speedy RM11 dengan syampu biasa dan RM12 dengan Cuci Pelangi. Van bumbung tinggi ada harga tersendiri: RM12 dengan syampu biasa dan RM15 dengan syampu warna. Kereta besar ialah MPV, 4WD atau SUV, seperti Toyota Hilux.",
      zh: "Speedy 大型车洗车，普通洗车液 RM11，彩虹洗车 RM12。高顶厢型车有单独价格：普通洗车液 RM12，彩色洗车液 RM15。大型车是 MPV、四驱车或 SUV，例如 Toyota Hilux。",
    },
    who: {
      en: "Owners of MPVs, 4WDs, SUVs and delivery or family vans.",
      ms: "Pemilik MPV, 4WD, SUV dan van penghantaran atau van keluarga.",
      zh: "MPV、四驱车、SUV 以及送货或家用厢型车的车主。",
    },
    included: {
      en: ["Small car: a sedan or compact, like a Toyota Vios", "Big car: an MPV, 4WD or SUV, like a Toyota Hilux", "High roof vans such as the Toyota LiteAce, Toyota Hiace and Nissan Urvan"],
      ms: ["Kereta kecil: sedan atau kompak, seperti Toyota Vios", "Kereta besar: MPV, 4WD atau SUV, seperti Toyota Hilux", "Van bumbung tinggi seperti Toyota LiteAce, Toyota Hiace dan Nissan Urvan"],
      zh: ["小型车：轿车或紧凑型车，例如 Toyota Vios", "大型车：MPV、四驱车或 SUV，例如 Toyota Hilux", "高顶厢型车，例如 Toyota LiteAce、Toyota Hiace 和 Nissan Urvan"],
    },
    time: {
      en: "About 4 minutes for a normal wash. Ask the crew at your outlet if your van is very tall.",
      ms: "Lebih kurang 4 minit untuk cuci biasa. Tanya krew di cawangan jika van anda sangat tinggi.",
      zh: "普通洗车约 4 分钟。如果您的厢型车特别高，请向分店工作人员询问。",
    },
    faq: {
      en: [
        { q: "Is my car small or big? What about a van?", a: "A small car is a sedan or compact, like a Toyota Vios. A big car is an MPV, 4WD or SUV, like a Toyota Hilux. High roof vans such as the Toyota LiteAce, Toyota Hiace and Nissan Urvan have their own price." },
        { q: "How much is a high roof van wash?", a: "RM12 with normal shampoo and RM15 with colour shampoo." },
        { q: "Is there a cheaper wash for a big car?", a: "Machine wash only is RM8 for a big car, against RM11 for a normal wash." },
      ],
      ms: [
        { q: "Kereta saya kecil atau besar? Bagaimana dengan van?", a: "Kereta kecil ialah sedan atau kompak, seperti Toyota Vios. Kereta besar ialah MPV, 4WD atau SUV, seperti Toyota Hilux. Van bumbung tinggi seperti Toyota LiteAce, Toyota Hiace dan Nissan Urvan ada harga tersendiri." },
        { q: "Berapa harga cuci van bumbung tinggi?", a: "RM12 dengan syampu biasa dan RM15 dengan syampu warna." },
        { q: "Ada cuci yang lebih murah untuk kereta besar?", a: "Cuci mesin sahaja RM8 untuk kereta besar, berbanding RM11 untuk cuci biasa." },
      ],
      zh: [
        { q: "我的车算小型车还是大型车？厢型车呢？", a: "小型车是轿车或紧凑型车，例如 Toyota Vios。大型车是 MPV、四驱车或 SUV，例如 Toyota Hilux。Toyota LiteAce、Toyota Hiace 和 Nissan Urvan 等高顶厢型车有单独价格。" },
        { q: "高顶厢型车洗车多少钱？", a: "普通洗车液 RM12，彩色洗车液 RM15。" },
        { q: "大型车有更便宜的洗车方式吗？", a: "大型车仅机洗是 RM8，普通洗车是 RM11。" },
      ],
    },
  },
  {
    slug: "express-lane",
    likasOnly: true,
    rows: [],
    related: ["normal-car-wash", "rainbow-wash"],
    allOutlets: false,
    name: { en: "Express Lane at Likas", ms: "Lorong Ekspres di Likas", zh: "Likas 快速通道" },
    metaTitle: { en: "Express Lane Car Wash, Likas", ms: "Lorong Ekspres Cuci Kereta, Likas", zh: "Likas 快速洗车通道" },
    metaDescription: {
      en: "The Express Lane is only at Speedy Car Wash Likas. Drive up when you are in a hurry and the car is done within minutes. Open daily 8AM to 8PM.",
      ms: "Lorong Ekspres hanya ada di Speedy Car Wash Likas. Pandu masuk bila anda tergesa-gesa dan kereta siap dalam beberapa minit. Buka setiap hari 8 pagi hingga 8 malam.",
      zh: "快速通道仅设于 Speedy Car Wash Likas。赶时间时直接驶入，几分钟内即可洗好。每天早上 8 点至晚上 8 点营业。",
    },
    answer: {
      en: "The Express Lane is only at Speedy Car Wash Likas, on Jalan Tuaran. Drive up to it when you are in a hurry and the car is done within minutes. The standard drive-thru wash takes about 4 minutes, and Likas is open daily from 8AM to 8PM.",
      ms: "Lorong Ekspres hanya ada di Speedy Car Wash Likas, di Jalan Tuaran. Pandu masuk bila anda tergesa-gesa dan kereta siap dalam beberapa minit. Cuci pandu lalu biasa ambil masa lebih kurang 4 minit, dan Likas buka setiap hari dari 8 pagi hingga 8 malam.",
      zh: "快速通道仅设于 Jalan Tuaran 的 Speedy Car Wash Likas。赶时间时直接驶入，几分钟内即可洗好。标准免下车洗车约 4 分钟，Likas 每天早上 8 点至晚上 8 点营业。",
    },
    who: {
      en: "Drivers who need the car clean fast and cannot spare long.",
      ms: "Pemandu yang perlukan kereta bersih dengan cepat dan tidak boleh lama.",
      zh: "需要快速洗好车、不能花太多时间的车主。",
    },
    included: {
      en: ["Only at the Likas outlet", "Lot 452, Taman Public, Jalan Tuaran, Kampung Likas", "The normal drive-thru wash and Rainbow Wash are also at Likas"],
      ms: ["Hanya di cawangan Likas", "Lot 452, Taman Public, Jalan Tuaran, Kampung Likas", "Cuci pandu lalu biasa dan Cuci Pelangi juga ada di Likas"],
      zh: ["仅设于 Likas 分店", "Lot 452, Taman Public, Jalan Tuaran, Kampung Likas", "Likas 也提供普通免下车洗车和彩虹洗车"],
    },
    time: {
      en: "Within minutes. The standard drive-thru wash is about 4 minutes.",
      ms: "Dalam beberapa minit. Cuci pandu lalu biasa lebih kurang 4 minit.",
      zh: "几分钟内完成。标准免下车洗车约 4 分钟。",
    },
    faq: {
      en: [
        { q: "Which Speedy outlet has the Express Lane?", a: "Only Likas. The other outlets have the standard drive-thru wash." },
        { q: "What is the Express Lane price?", a: "Please call Speedy Car Wash Likas on 012-234 7263 or WhatsApp us on 016-583 5885 to ask." },
        { q: "When is Likas open?", a: "Every day, 8AM to 8PM. WhatsApp us to check the hours on public holidays." },
      ],
      ms: [
        { q: "Cawangan Speedy mana yang ada Lorong Ekspres?", a: "Hanya Likas. Cawangan lain ada cuci pandu lalu biasa." },
        { q: "Berapa harga Lorong Ekspres?", a: "Sila telefon Speedy Car Wash Likas di 012-234 7263 atau WhatsApp kami di 016-583 5885 untuk bertanya." },
        { q: "Pukul berapa Likas buka?", a: "Setiap hari, 8 pagi hingga 8 malam. WhatsApp kami untuk semak waktu semasa cuti umum." },
      ],
      zh: [
        { q: "哪家 Speedy 分店有快速通道？", a: "只有 Likas。其他分店提供标准免下车洗车。" },
        { q: "快速通道价格是多少？", a: "请致电 Speedy Car Wash Likas 012-234 7263，或 WhatsApp 016-583 5885 询问。" },
        { q: "Likas 几点营业？", a: "每天早上 8 点至晚上 8 点。公共假期的营业时间，请 WhatsApp 向我们确认。" },
      ],
    },
  },
];

export const SERVICE_BY_SLUG = Object.fromEntries(SERVICE_PAGES.map((s) => [s.slug, s])) as Record<string, ServicePage>;

/** Path of a service page in each language. */
export function servicePath(lang: Lang, slug: string): string {
  const base = lang === "ms" ? "/ms/harga/" : lang === "zh" ? "/zh/prices/" : "/services/";
  return `${base}${slug}/`;
}

/** "from RM220" / "RM25 onwards" written for each language. */
export function formatPrice(price: string, lang: Lang): string {
  const from = /^from\s+(RM[\d.,]+)/i.exec(price);
  const onwards = /^(RM[\d.,]+)\s+onwards/i.exec(price);
  const amount = from?.[1] ?? onwards?.[1];
  if (!amount) return price;
  if (lang === "ms") return from ? `dari ${amount}` : `${amount} ke atas`;
  if (lang === "zh") return `${amount} 起`;
  return price;
}
