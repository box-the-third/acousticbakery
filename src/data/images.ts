/**
 * Every photo on the page, in one place. Food photography lives in
 * public/images/food, brand and packaging mockups in public/images/pack.
 */

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: { en: string; ar: string };
};

const food = (name: string, width: number, height: number, en: string, ar: string): Photo => ({
  src: `/images/food/${name}.webp`,
  width,
  height,
  alt: { en, ar },
});

/**
 * Offerings: a close-up of Acoustic's own box photography per card, with the
 * whole box as the square detail inset.
 */
export const OFFERING_PHOTOS = [
  {
    main: food("offering-pastries", 900, 857, "A close-up of golden, flaky croissants in an Acoustic box", "لقطة قريبة لكرواسون ذهبي هش في بوكس أكوستيك"),
    detail: food("offering-pastries-box", 240, 240, "The croissant box", "بوكس الكرواسون"),
  },
  {
    main: food("offering-breads", 900, 857, "A close-up of freshly baked focaccia sandwiches with basil", "لقطة قريبة لساندويتشات فوكاتشيا طازجة مع الريحان"),
    detail: food("offering-breads-box", 240, 240, "The focaccia box", "بوكس الفوكاتشيا"),
  },
  {
    main: food("offering-desserts", 900, 857, "A close-up of chocolate and lemon meringue mini tarts", "لقطة قريبة لتارت الشوكولاتة وتارت الليمون بالميرينغ"),
    detail: food("offering-desserts-box", 240, 240, "The mini tart box", "بوكس التارت الصغير"),
  },
  {
    main: food("offering-gifting", 900, 857, "An Acoustic gift box opened over almond ghraybeh", "علبة هدايا أكوستيك مفتوحة على غريبة اللوز"),
    detail: food("offering-gifting-box", 240, 240, "The ghraybeh gift box", "علبة غريبة اللوز"),
  },
];

/** Natural size of each transparent box cut-out, so the page never shifts as they load. */
const CUTOUT_SIZE: Record<string, [number, number]> = {
  "almond-snow-ghraybeh-51": [1182, 763],
  "almond-snow-ghraybeh-58": [1200, 716],
  "arabic-bites-box": [977, 629],
  "brownie-bliss-trio-30": [1165, 769],
  "brownie-bliss-trio-36": [1200, 272],
  "cheese-platter": [1200, 645],
  "croissant-box": [1082, 657],
  "fresh-salad-trio": [1200, 645],
  "freshly-baked-focaccia-box": [865, 459],
  "honey-velvet-bites-42": [1200, 721],
  "honey-velvet-bites-45": [1200, 703],
  "mini-basbousa-20": [1091, 742],
  "mini-basbousa-33": [1200, 721],
  "mini-brioche-selection": [1089, 554],
  "mini-croissant-collection": [1191, 750],
  "mini-ogaily-30": [1200, 795],
  "mini-ogaily-42": [1200, 708],
  "mini-slider-selection": [1129, 726],
  "parisian-choux-collection-30": [1075, 721],
  "parisian-choux-collection-33": [1200, 718],
  "petite-tart-duet-25": [1200, 651],
  "petite-tart-duet-36": [1200, 708],
  "sweet-heritage-collection": [1200, 719],
};

/**
 * The same boxes cut out of their backdrop (transparent), in
 * public/images/boxes/cut: `{id}.webp` for features, `{id}-sm.webp` for cards.
 */
export const boxCutout = (id: string) => {
  const [width, height] = CUTOUT_SIZE[id];
  return { src: `/images/boxes/cut/${id}.webp`, small: `/images/boxes/cut/${id}-sm.webp`, width, height };
};

/** Photos the oven-to-storefront sequence moves through, in order. */
export const JOURNEY_PHOTOS = [
  food("kneading-dough", 900, 965, "Hands dusting flour over fresh dough", "يدان تنثران الدقيق على عجينة طازجة"),
  food("croissant-tray", 900, 794, "A tray of golden croissants", "صينية كرواسون ذهبي"),
];

export const AIRLINE_PHOTO = food(
  "airline-cabin",
  1000,
  1270,
  "A catering spread laid out in a private jet cabin",
  "بوفيه ضيافة مُعدّ داخل مقصورة طائرة خاصة",
);

/** "Moments from our tables" gallery. */
export const GALLERY_PHOTOS: Photo[] = [
  food("bakery-display", 801, 1200, "A bakery counter of cakes and cookies", "كاونتر مخبز بالكعك والكوكيز"),
  food("viennoiserie-rack", 900, 1048, "Viennoiserie cooling on a rack", "معجنات تبرد على الرف"),
  food("pistachio-croissants", 900, 1039, "Pistachio croissants", "كرواسون بالفستق"),
  food("proofing-rack", 773, 1200, "Croissants proofing on the rack", "كرواسون يتخمّر على الرف"),
  food("chocolate-croissant", 900, 1029, "A chocolate croissant", "كرواسون بالشوكولاتة"),
  food("babka-swirl", 837, 1200, "A sugared babka swirl", "بابكا ملفوفة بالسكر"),
  food("piping-eclairs", 805, 1200, "Cream piped onto pastries", "كريمة تُزيّن المعجنات"),
  food("glazing-croissants", 880, 640, "Croissants brushed with egg wash", "كرواسون يُدهن قبل الخَبز"),
  food("pastry-flatlay", 596, 1200, "An assortment of pastries from above", "تشكيلة معجنات من الأعلى"),
  food("seeded-croissants", 900, 992, "Seeded croissants", "كرواسون بالبذور"),
  food("cinnamon-buns", 900, 1166, "Cinnamon buns with star anise", "لفائف القرفة مع اليانسون النجمي"),
  food("baked-rack", 804, 1200, "Golden croissants fresh from the oven", "كرواسون ذهبي خارج من الفرن"),
  food("almond-croissant-stack", 727, 1200, "A stack of almond croissants", "كومة كرواسون باللوز"),
  food("pecan-buns", 889, 1200, "Caramel pecan buns", "لفائف البقان بالكراميل"),
  food("cinnamon-tray", 803, 1200, "A tray of chocolate swirls", "صينية لفائف الشوكولاتة"),
  food("chocolate-drizzle", 898, 1200, "Croissants drizzled with chocolate", "كرواسون مغطى بالشوكولاتة"),
  food("croissants-served", 900, 587, "A chef carrying a tray of croissants", "طاهٍ يحمل صينية كرواسون"),
  food("pastry-spread", 900, 909, "A spread of pastries around a coffee", "تشكيلة معجنات حول فنجان قهوة"),
  food("pastry-basket", 847, 1200, "A basket of breakfast pastries", "سلة معجنات الفطور"),
];

/** Brand mockups from the guidelines and packaging proposal. */

/** Chef's hat, cut out of its mockup backdrop (transparent), used behind the intro. */
export const CHEF_HAT = {
  src: "/images/pack/chef-hat.webp",
  width: 944,
  height: 742,
};

export const VAN_PHOTO = {
  src: "/images/pack/van.webp",
  alt: { en: "The Acoustic Bakery & Pâtisserie delivery van", ar: "شاحنة توصيل أكوستيك للمخبوزات والحلويات" },
};

export type PackKey =
  | "croissant"
  | "bread"
  | "cakeBox"
  | "giftTin"
  | "cup"
  | "pastryBox"
  | "baguette"
  | "plate";

/** Packaging tiles, in layout order. `wide` tiles span two columns. */
export const PACK_TILES: { key: PackKey; src: string; wide?: boolean }[] = [
  { key: "croissant", src: "/images/pack/croissant-sleeve.webp" },
  { key: "bread", src: "/images/pack/bread-bag.webp" },
  { key: "cakeBox", src: "/images/pack/cake-box.webp", wide: true },
  { key: "giftTin", src: "/images/pack/gift-tin.webp", wide: true },
  { key: "cup", src: "/images/pack/coffee-cup.webp" },
  { key: "pastryBox", src: "/images/pack/pastry-box.webp" },
  { key: "baguette", src: "/images/pack/baguette-bag.webp" },
  { key: "plate", src: "/images/pack/plate.webp" },
];
