/**
 * Party boxes, as listed on the delivery apps (Aggregator_Menu_Prices_Nutrition_Allergens.xlsx).
 * Names, piece counts and descriptions in both languages are Acoustic's own. Prices (SAR) follow the December 15 menu.
 * Boxes sold in two sizes appear once per size. Every box has a photo in
 * public/images/boxes named after its id.
 */

type Localized = { en: string; ar: string };

export type PartyBox = {
  id: string;
  name: Localized;
  pieces: Localized;
  /** Price in SAR, from the December 15 menu. */
  price: number;
  description: Localized;
};

export type BoxCategory = {
  id: "savory" | "desserts";
  title: Localized;
  boxes: PartyBox[];
};

const l = (en: string, ar: string): Localized => ({ en, ar });

export const BOX_CATEGORIES: BoxCategory[] = [
  {
    id: "savory",
    title: l("Savory Boxes", "الصناديق المالحة"),
    boxes: [
      {
        id: "mini-brioche-selection",
        name: l("Mini Brioche Selection", "بوكس ميني بريوش"),
        pieces: l("24 pieces", "24 قطعة"),
        price: 189,
        description: l(
          "Freshly baked homemade mini brioche buns with three delicious fillings: spicy tuna, creamy chicken, and Brie cheese with dates and walnuts.",
          "خبز بريوش صغير يُحضّر ويُخبز طازجًا في مطبخنا، بثلاث حشوات مميزة: التونة الحارة، والدجاج بالكريمة، وجبنة البري بالتمر والجوز.",
        ),
      },
      {
        id: "mini-croissant-collection",
        name: l("Mini Croissant Collection", "بوكس ميني كرواسون"),
        pieces: l("12 pieces", "12 قطعة"),
        price: 177,
        description: l(
          "Freshly baked homemade mini croissants with three savoury fillings: labneh with makdous, beetroot cheese, and labneh with za’atar",
          "كرواسون صغير يُحضّر ويُخبز طازجًا في مطبخنا، بثلاث حشوات مميزة: اللبنة بالمكدوس، وجبنة الشمندر، واللبنة بالزعتر.",
        ),
      },
      {
        id: "freshly-baked-focaccia-box",
        name: l("Freshly Baked Focaccia Box", "بوكس ميني فوكاتشيا"),
        pieces: l("30 pieces", "30 قطعة"),
        price: 228,
        description: l(
          "Freshly baked homemade focaccia, prepared in the traditional style, with three savoury fillings: chicken with pesto, halloumi with olive sauce, and grilled vegetables with pesto.",
          "خبز فوكاتشيا يُحضّر ويُخبز طازجًا في مطبخنا على الطريقة التقليدية، بثلاث حشوات مميزة: الدجاج بالبيستو، وجبنة الحلوم بصلصة الزيتون، والخضار المشوية بالبيستو.",
        ),
      },
      {
        id: "mini-slider-selection",
        name: l("Mini Slider Selection", "بوكس ميني سلايدر"),
        pieces: l("24 pieces", "24 قطعة"),
        price: 194,
        description: l(
          "Freshly baked homemade mini slider buns with four flavourful fillings: feta with tomato and mint, spicy cheese, beetroot cheese, and Brie cheese with walnuts",
          "خبز سلايدر صغير يُحضّر ويُخبز طازجًا في مطبخنا، بأربع حشوات مميزة: جبنة الفيتا بالطماطم والنعناع، والجبنة الحارة، وجبنة الشمندر، وجبنة البري بالجوز",
        ),
      },
      {
        id: "croissant-box",
        name: l("Croissant Box", "بوكس الكرواسون"),
        pieces: l("22 pieces", "22 قطعة"),
        price: 192,
        description: l(
          "Freshly baked homemade mini croissants, golden and buttery with delicate, flaky layers, served with honey & sour cream.",
          "ميني كرواسون تُحضّر وتُخبز طازجة في مطبخنا، بطبقات ذهبية هشة وغنية بالزبدة، تُقدّم مع العسل والساور كريم بقوامه الكريمي الناعم.",
        ),
      },
      {
        id: "arabic-bites-box",
        name: l("Arabic Bites Box", "بوكس اللقيمات العربية"),
        pieces: l("24 pieces", "24 قطعة"),
        price: 178,
        description: l(
          "An assortment of 24 mini Arabic sandwiches made with freshly baked, soft homemade bread and three flavourful fillings: traditional falafel, seasoned fava beans, and spicy chicken.",
          "تشكيلة من 24 ساندويتش عربي صغير بخبز طري يُحضّر ويُخبز طازجًا في مطبخنا، بثلاث حشوات شهية: الفلافل التقليدية، والفول المتبل، والدجاج الحار.",
        ),
      },
      {
        id: "cheese-platter",
        name: l("Cheese Platter", "بوكس تشكيلة الأجبان الفاخرة"),
        pieces: l("1 platter", "طبق واحد"),
        price: 237,
        description: l(
          "An elegant selection of premium cheeses, paired with cold cuts, fresh fruits, crunchy nuts, artisan crackers, and sweet accompaniments.",
          "تشكيلة مختارة من الأجبان الفاخرة، تقدم مع شرائح اللحوم الباردة، والفواكه الطازجة، والمكسرات المقرمشة، والمقرمشات المخبوزة، وإضافات حلوة متنوعة",
        ),
      },
      {
        id: "fresh-salad-trio",
        name: l("Fresh Salad Trio", "بوكس ثلاثية السلطات"),
        pieces: l("16 pieces", "16 قطعة"),
        price: 226,
        description: l(
          "A refreshing selection of three vibrant salads: beetroot tartare, quinoa, apple & pomegranate salad, and eggplant fatteh, prepared with fresh ingredients and flavourful dressings.",
          "تشكيلة منعشة من ثلاث سلطات مميزة. تارتار الشمندر، وسلطة الكينوا بالتفاح والرمان، وفتة الباذنجان، محضّرة بمكونات طازجة وتتبيلات غنية بالنكهة.",
        ),
      },
    ],
  },
  {
    id: "desserts",
    title: l("Dessert Boxes", "صناديق الحلويات"),
    boxes: [
      {
        id: "mini-basbousa-33",
        name: l("Mini Basbousa", "ميني بسبوسة"),
        pieces: l("33 pieces", "33 قطعة"),
        price: 168,
        description: l(
          "Syrup-soaked semolina basbousa topped with crushed roasted pistachios",
          "بسبوسة السميد بالشيرة والفستق المحمّص المجروش",
        ),
      },
      {
        id: "mini-basbousa-20",
        name: l("Mini Basbousa", "ميني بسبوسة"),
        pieces: l("20 pieces", "20 قطعة"),
        price: 118,
        description: l(
          "Syrup-soaked semolina basbousa topped with crushed roasted pistachios",
          "بسبوسة السميد بالشيرة والفستق المحمّص المجروش",
        ),
      },
      {
        id: "mini-ogaily-42",
        name: l("Mini Ogaily", "ميني عقيلي"),
        pieces: l("42 pieces", "42 قطعة"),
        price: 168,
        description: l(
          "Saffron-cardamom ogaily finished with mahalabia and rose syrup.",
          "كيك العقيلي بالزعفران والهيل، مزيّنًا بالمهلبية وشراب الورد.",
        ),
      },
      {
        id: "mini-ogaily-30",
        name: l("Mini Ogaily", "ميني عقيلي"),
        pieces: l("30 pieces", "30 قطعة"),
        price: 118,
        description: l(
          "Saffron-cardamom ogaily finished with mahalabia and rose syrup.",
          "كيك العقيلي بالزعفران والهيل، مزيّنًا بالمهلبية وشراب الورد.",
        ),
      },
      {
        id: "sweet-heritage-collection",
        name: l("Sweet Heritage Collection", "بوكس الحلا العربي"),
        pieces: l("36 pieces", "36 قطعة"),
        price: 180,
        description: l(
          "Two traditional favourites: syrup-soaked semolina basbousa topped with crushed roasted pistachios, and saffron-cardamom ogaily finished with mahalabia and rose syrup.",
          "تشكيلة تجمع بسبوسة السميد بالشيرة والفستق المحمّص المجروش، وكيك العقيلي بالزعفران والهيل، مزيّنًا بالمهلبية وشراب الورد.",
        ),
      },
      {
        id: "honey-velvet-bites-45",
        name: l("Honey Velvet Bites", "بوكس كيكة العسل"),
        pieces: l("45 pieces", "45 قطعة"),
        price: 189,
        description: l(
          "Delicate layers of honey cake and smooth cream, finished with caramel.",
          "قطع صغيرة من كيك العسل، بطبقات رقيقة تتخللها الكريمة وتعلوها لمسة من الكراميل.",
        ),
      },
      {
        id: "honey-velvet-bites-42",
        name: l("Honey Velvet Bites", "بوكس كيكة العسل"),
        pieces: l("42 pieces", "42 قطعة"),
        price: 169,
        description: l(
          "Delicate layers of honey cake and smooth cream, finished with caramel.",
          "قطع صغيرة من كيك العسل، بطبقات رقيقة تتخللها الكريمة وتعلوها لمسة من الكراميل.",
        ),
      },
      {
        id: "almond-snow-ghraybeh-58",
        name: l("Almond Snow Ghraybeh", "بوكس غريبة اللوز"),
        pieces: l("58 pieces", "58 قطعة"),
        price: 195,
        description: l(
          "Traditional homemade ghraybeh with roasted almonds, delicately coated in icing sugar.",
          "غريبة هشّة بوصفة منزلية تقليدية، باللوز المحمّص وطبقة ناعمة من السكر البودرة.",
        ),
      },
      {
        id: "almond-snow-ghraybeh-51",
        name: l("Almond Snow Ghraybeh", "بوكس غريبة اللوز"),
        pieces: l("51 pieces", "51 قطعة"),
        price: 175,
        description: l(
          "Traditional homemade ghraybeh with roasted almonds, delicately coated in icing sugar.",
          "غريبة هشّة بوصفة منزلية تقليدية، باللوز المحمّص وطبقة ناعمة من السكر البودرة.",
        ),
      },
      {
        id: "petite-tart-duet-36",
        name: l("Petite Tart Duet", "بوكس تارت الليمون والشوكولاتة"),
        pieces: l("36 pieces", "36 قطعة"),
        price: 249,
        description: l(
          "Delicate mini tarts filled with rich chocolate ganache or tangy lemon curd topped with fluffy meringue.",
          "تشكيلة من التارت الصغير: تارت بغاناش الشوكولاتة الغني، وتارت بكريمة الليمون تعلوه طبقة خفيفة من الميرينغ.",
        ),
      },
      {
        id: "petite-tart-duet-25",
        name: l("Petite Tart Duet", "بوكس تارت الليمون والشوكولاتة"),
        pieces: l("25 pieces", "25 قطعة"),
        price: 184,
        description: l(
          "Delicate mini tarts filled with rich chocolate ganache or tangy lemon curd topped with fluffy meringue.",
          "تشكيلة من التارت الصغير: تارت بغاناش الشوكولاتة الغني، وتارت بكريمة الليمون تعلوه طبقة خفيفة من الميرينغ.",
        ),
      },
      {
        id: "brownie-bliss-trio-36",
        name: l("Brownie Bliss Trio", "بوكس براونيز مشكّل"),
        pieces: l("36 pieces", "36 قطعة"),
        price: 179,
        description: l(
          "Our signature mini brownies made with 65% cocoa chocolate, in Lotus, salted caramel and dark chocolate flavours.",
          "قطع براونيز صغيرة بوصفة أكوستك الخاصة، محضّرة بشوكولاتة بنسبة كاكاو ٦٥٪، بثلاث نكهات: اللوتس، والكراميل المملّح، والشوكولاتة الداكنة.",
        ),
      },
      {
        id: "brownie-bliss-trio-30",
        name: l("Brownie Bliss Trio", "بوكس براونيز مشكّل"),
        pieces: l("30 pieces", "30 قطعة"),
        price: 149,
        description: l(
          "Our signature mini brownies made with 65% cocoa chocolate, in Lotus, salted caramel and dark chocolate flavours.",
          "قطع براونيز صغيرة بوصفة أكوستك الخاصة، محضّرة بشوكولاتة بنسبة كاكاو ٦٥٪، بثلاث نكهات: اللوتس، والكراميل المملّح، والشوكولاتة الداكنة.",
        ),
      },
      {
        id: "parisian-choux-collection-33",
        name: l("Parisian Choux Collection", "بوكس الشو الفرنسي"),
        pieces: l("33 pieces", "33 قطعة"),
        price: 249,
        description: l(
          "Light, delicate French choux pastries filled with pistachio, chocolate and rose creams.",
          "حبات من عجينة الشو الفرنسية الهشّة، بحشوات كريمية من الفستق والشوكولاتة والورد.",
        ),
      },
      {
        id: "parisian-choux-collection-30",
        name: l("Parisian Choux Collection", "بوكس الشو الفرنسي"),
        pieces: l("30 pieces", "30 قطعة"),
        price: 220,
        description: l(
          "Light, delicate French choux pastries filled with pistachio, chocolate and rose creams.",
          "حبات من عجينة الشو الفرنسية الهشّة، بحشوات كريمية من الفستق والشوكولاتة والورد.",
        ),
      },
    ],
  },
];

/** A box as it is shown in the shop: one entry, with every size it comes in. */
export type BoxProduct = { key: string; category: BoxCategory["id"]; name: Localized; sizes: PartyBox[] };

/** Boxes sold in two sizes become one product with a size choice. */
export const BOX_PRODUCTS: BoxProduct[] = BOX_CATEGORIES.flatMap((category) => {
  const products = new Map<string, BoxProduct>();
  for (const box of category.boxes) {
    const product = products.get(box.name.en);
    if (product) product.sizes.push(box);
    else products.set(box.name.en, { key: box.id, category: category.id, name: box.name, sizes: [box] });
  }
  return [...products.values()];
});

export const ALL_BOXES = BOX_CATEGORIES.flatMap((category) => category.boxes);
export const boxById = (id: string) => ALL_BOXES.find((box) => box.id === id)!;
export const LOWEST_BOX_PRICE = Math.min(...ALL_BOXES.map((box) => box.price));

/** Boxes in the opening campaign, then in the scroll showcase. Edit the ids to feature others. */
export const HERO_BOXES = [
  "croissant-box",
  "sweet-heritage-collection",
  "mini-brioche-selection",
  "petite-tart-duet-25",
  "arabic-bites-box",
].map(boxById);
export const SHOWCASE_BOXES = [
  "mini-croissant-collection",
  "cheese-platter",
  "parisian-choux-collection-30",
  "fresh-salad-trio",
  "petite-tart-duet-36",
].map(boxById);
