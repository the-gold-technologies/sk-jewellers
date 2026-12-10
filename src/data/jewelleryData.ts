export type CategoryId =
  | "Gold"
  | "Silver"
  | "Electroplated"
  | "Utensils"
  | "Idols"
  | "StudexPiercing"
  | "Gemstones"
  | "HealingCrystals"
  | "Bullion";

export type SubProductId =
  | "Ring"
  | "Anklet"
  | "Idols"
  | "Earrings"
  | "Necklaces"
  | "Pendants"
  | "Chains"
  | "Utensils"
  | "Bangles"
  | "PoojaArticles"
  | "Bracelets"
  | "MixedBracelets"
  | "CrystalArticles"
  | "Selenite"
  | "Gemstones"
  | "Bars"
  | "Coins";

export interface Product {
  id: string;
  name: string;
  shortName?: string;
  category: CategoryId;
  subProduct: SubProductId;
  rating?: number;
  reviewsCount?: number;
  image: string;
  secondaryImage?: string;
  tag?: string;
  purity: string;
  weight: string;
  description: string;
  /** Shown in the Quick View spec table; defaults to BIS HUID for gold. */
  certification?: string;
  inStock: boolean;
  featured?: boolean;
}

export interface CategoryInfo {
  id: CategoryId;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  subProducts: SubProductId[];
  /** Per-category label overrides, e.g. "Necklaces (On Customisation)". */
  subProductLabels?: Partial<Record<SubProductId, string>>;
  bannerHighlight: string;
  purityBadge: string;
}

export const WHATSAPP_NUMBER = "919811409242";
export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/profile.php?id=100089812034830",
  instagram: "https://www.instagram.com/skjewellersarju?igsh=Ym5sdnI5dGZhNTV0",
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
};

/** WhatsApp chat link, optionally pre-filled with an enquiry about a product. */
export const getWhatsAppLink = (productName?: string) => {
  const text = productName
    ? `Hello SK Jewellers, I would like to know more about: ${productName}`
    : "Hello SK Jewellers, I would like to enquire about your collection.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export const CATEGORIES_DATA: CategoryInfo[] = [
  {
    id: "Gold",
    slug: "gold",
    name: "Gold Jewellery",
    tagline: "Timeless 22K & 18K Hallmarked Elegance",
    description:
      "Impeccably crafted yellow, rose, and antique gold treasures certified with authentic BIS hallmark for everlasting radiance.",
    image: "/images/category-gold.jpg",
    subProducts: [
      "Pendants",
      "Ring",
      "Earrings",
      "Chains",
      "Necklaces",
      "Bangles",
    ],
    subProductLabels: {
      Necklaces: "Necklaces (On Customisation)",
      Bangles: "Bangles & Kadas (On Customisation)",
    },
    bannerHighlight: "BIS 916 Hallmarked Pure Gold",
    purityBadge: "22K / 916 BIS Hallmark",
  },
  {
    id: "Silver",
    slug: "silver",
    name: "Silver Jewellery",
    tagline: "925 Pure Sterling Silver Splendor",
    description:
      "Contemporary and traditional sterling silver masterpieces with tarnish-resistant rhodium finish, crafted for modern royalty.",
    image: "/images/category-silver.jpg",
    subProducts: [
      "PoojaArticles",
      "Ring",
      "Anklet",
      "Earrings",
      "Necklaces",
      "Bangles",
      "Idols",
    ],
    bannerHighlight: "92.5% Pure Sterling Silver",
    purityBadge: "925 Sterling Silver",
  },
  {
    id: "Electroplated",
    slug: "electroplated",
    name: "Electroplated Luxury",
    tagline: "Micron Gold & Rhodium Finish Artifacts",
    description:
      "Premium anti-tarnish electroplated creations on royal brass with triple-layer 18K micron gold and platinum luster.",
    image: "/images/category-electroplated.jpg",
    subProducts: ["Ring", "Earrings", "Necklaces", "Bangles", "Anklet"],
    bannerHighlight: "Triple Micron 18K Gold Plated",
    purityBadge: "Micron Plated / Anti-Tarnish",
  },
  {
    id: "Utensils",
    slug: "utensils",
    name: "Utensils & Puja Ware",
    tagline: "Sacred Silver & Royal Dinnerware",
    description:
      "Consecrated pure silver puja thalis, kalash, bowls, glasses, and ceremonial sets crafted to bring auspicious blessings to every home.",
    image: "/images/category-utensils.jpg",
    subProducts: ["Utensils"],
    bannerHighlight: "Pure 999 & 925 Silver Utensils",
    purityBadge: "99.9% / 92.5% Purity Certified",
  },
  {
    id: "Idols",
    slug: "divine-idols",
    name: "Divine Idols & Murti",
    tagline: "Auspicious Silver & Gold Consecrated Idols",
    description:
      "Sculpted by generational temple artisans — Lord Ganesha, Goddess Lakshmi, and Bal Gopal in pure sterling silver and gold finish.",
    image: "/images/category-idols.jpg",
    subProducts: ["Idols"],
    bannerHighlight: "Temple Artisan Sculpted Idols",
    purityBadge: "Consecrated Sacred Purity",
  },
  {
    id: "StudexPiercing",
    slug: "studex-piercing",
    name: "Studex® Piercing",
    tagline: "Safe, Hygienic Ear Piercing & First Studs",
    description:
      "Safe, hygienic ear piercing with the Studex® system and a curated range of hypoallergenic first studs.",
    // TODO: Replace with client-supplied Studex® Piercing photography
    image: "/images/products/studex-gold-studs.jpg",
    subProducts: ["Earrings"],
    bannerHighlight: "Studex® Sterile Piercing System",
    purityBadge: "Hypoallergenic Medical-Grade",
  },
  {
    id: "Gemstones",
    slug: "gemstones",
    name: "Gemstones",
    tagline: "Authentic Govt. Lab Certified Natural Gemstones",
    description:
      "Authentic Govt. Lab certified natural gemstones — Ruby (Manik), Emerald (Panna), Blue Sapphire (Neelam), Yellow Sapphire (Pukhraj), Pearl (Moti), Red Coral (Moonga), Hessonite Garnet (Gomed), Cat's Eye (Lehsunia) and Opal (Doodhiya Patthar).",
    // TODO: Replace generic illustrations with client-supplied photography
    image: "/images/generic/gem-ruby.jpg",
    subProducts: ["Gemstones"],
    bannerHighlight: "Authentic Govt. Lab Certified Natural Gemstones",
    purityBadge: "Govt. Lab Certified Natural",
  },
  {
    id: "HealingCrystals",
    slug: "healing-crystals",
    name: "Healing Crystals",
    tagline: "Single & Mixed Bracelets, Crystal Articles & Selenite Bowls",
    description:
      "Single crystal bracelets (Black Tourmaline, Amethyst, Rose Quartz, Citrine, Tiger's Eye, Clear Quartz Sphatik, Green Aventurine, Lapis Lazuli, Pyrite, Black Obsidian & more), mixed crystal bracelets, crystal pyramids, spheres & trees, and Selenite recharging trays & bowls.",
    // TODO: Replace generic illustrations with client-supplied photography
    image: "/images/products/crystal-amethyst.jpg",
    subProducts: ["Bracelets", "MixedBracelets", "CrystalArticles", "Selenite"],
    bannerHighlight: "Hand-Selected Natural Crystals",
    purityBadge: "100% Natural Mineral",
  },
  {
    id: "Bullion",
    slug: "gold-silver-bullion",
    name: "Gold & Silver Bullion",
    tagline: "Trusted Gold & Silver Coins and Bars",
    description:
      "MMTC and ACPL gold and silver coins and bars, plus bank-cut gold and silver bullion.",
    // TODO: Replace generic illustrations with client-supplied photography
    image: "/images/generic/bullion-mmtc-gold-bar.jpg",
    subProducts: ["Bars", "Coins"],
    bannerHighlight: "999.9 / 995 Gold & 999.9 / 999 Silver Bullion",
    purityBadge: "Certified Bullion",
  },
];

const SUB_PRODUCT_LABELS: Record<SubProductId, string> = {
  Ring: "Rings",
  Anklet: "Anklets (Payal)",
  Idols: "Divine Idols",
  Earrings: "Earrings",
  Necklaces: "Necklaces",
  Pendants: "Pendants",
  Chains: "Chains",
  Utensils: "Puja Utensils",
  Bangles: "Bangles & Kadas",
  PoojaArticles: "Pooja Articles",
  Bracelets: "Single Crystal Bracelets",
  MixedBracelets: "Mixed Crystal Bracelets",
  CrystalArticles: "Crystal Articles",
  Selenite: "Selenite Trays & Bowls",
  Gemstones: "Gemstones (Ratna)",
  Bars: "Bars",
  Coins: "Coins",
};

export interface SubProductOption {
  id: SubProductId | "All";
  label: string;
}

/** Sub-product filter options for a category ("All" lists every type in use). */
export const getSubProductsForCategory = (
  categoryId: string,
): SubProductOption[] => {
  const category = CATEGORIES_DATA.find((c) => c.id === categoryId);
  const ids: SubProductId[] = category
    ? category.subProducts
    : Array.from(new Set(CATEGORIES_DATA.flatMap((c) => c.subProducts)));
  return [
    { id: "All", label: "All Items" },
    ...ids.map((id) => ({
      id,
      label: category?.subProductLabels?.[id] ?? SUB_PRODUCT_LABELS[id],
    })),
  ];
};

export const getCategoryName = (categoryId: string) =>
  CATEGORIES_DATA.find((c) => c.id === categoryId)?.name ?? categoryId;

export const getSubProductLabel = (categoryId: string, subId: string) =>
  getSubProductsForCategory(categoryId).find((s) => s.id === subId)?.label ??
  subId;

export const PRODUCTS_DATA: Product[] = [
  // --- GOLD CATEGORY ---
  {
    id: "gold-pendant-1",
    name: "Eternal Heart Diamond Gold Pendant",
    shortName: "Eternal Heart Pendant",
    category: "Gold",
    subProduct: "Pendants",
    rating: 5.0,
    reviewsCount: 156,
    image: "/images/heart-pendant.jpg",
    tag: "Bestseller",
    purity: "18K Yellow Gold with Solitaire Diamond",
    weight: "3.80 grams",
    description:
      "An enchanting open-heart pendant crafted in warm gold, adorned with shimmering pavé accents and a floating diamond solitaire.",
    inStock: true,
    featured: true,
  },
  {
    id: "gold-ring-1",
    name: "Aura Stackable 22K Gold Diamond Rings",
    shortName: "Aura Stackable Rings",
    category: "Gold",
    subProduct: "Ring",
    rating: 4.9,
    reviewsCount: 128,
    image: "/images/rings-stack.jpg",
    tag: "Trending",
    purity: "22K (916 BIS Hallmarked)",
    weight: "6.20 grams",
    description:
      "An exquisite stack of handcrafted 22K gold rings pavé-set with brilliant American diamonds, wearable individually or nested.",
    inStock: true,
    featured: true,
  },
  {
    id: "gold-earring-1",
    name: "Padmavati Royal Gold Jhumkas",
    shortName: "Padmavati Royal Jhumkas",
    category: "Gold",
    subProduct: "Earrings",
    rating: 4.9,
    reviewsCount: 215,
    image: "/images/gold-jhumkas.jpg",
    tag: "Bestseller",
    purity: "22K (916 BIS Hallmarked)",
    weight: "11.20 grams",
    description:
      "Majestic dome jhumkas featuring delicate floral filigree, emerald stone drops, and radiant gold bead hangings.",
    inStock: true,
    featured: true,
  },
  {
    id: "gold-necklace-1",
    name: "Aurelia Temple Polki Gold Choker",
    shortName: "Temple Polki Choker",
    category: "Gold",
    subProduct: "Necklaces",
    rating: 5.0,
    reviewsCount: 88,
    image: "/images/gold-choker.jpg",
    tag: "Heritage Masterpiece",
    purity: "22K (916 BIS Hallmarked)",
    weight: "36.50 grams",
    description:
      "Heirloom South Indian temple bridal choker studded with natural uncut polki stones and radiant south sea pearls.",
    inStock: true,
    featured: true,
  },
  {
    id: "gold-bangle-1",
    name: "Nizam Antique 22K Gold Kada",
    shortName: "Nizam Antique Kada",
    category: "Gold",
    subProduct: "Bangles",
    rating: 4.9,
    reviewsCount: 76,
    image: "/images/gold-kada.jpg",
    tag: "Trending",
    purity: "22K (916 BIS Hallmarked)",
    weight: "19.80 grams",
    description:
      "Hand-carved screw-clasp antique kada adorned with ruby motifs and peacock engraving.",
    inStock: true,
  },

  {
    id: "gold-chain-1",
    name: "Classic 22K Gold Rope Chain",
    shortName: "Classic Gold Chain",
    category: "Gold",
    subProduct: "Chains",
    image: "/images/products/gold-chain.jpg",
    tag: "Everyday Essential",
    purity: "22K (916 BIS Hallmarked)",
    weight: "Available in multiple weights & lengths",
    description:
      "Everyday 22K gold chain with a smooth, durable link — wear it on its own or with your favourite pendant.",
    inStock: true,
  },

  // --- SILVER CATEGORY ---
  {
    id: "silver-pooja-fish",
    name: "Pure Silver Fish (Matsya) for Pooja",
    shortName: "Silver Fish (Matsya)",
    category: "Silver",
    subProduct: "PoojaArticles",
    image: "/images/products/silver-fish.jpg",
    tag: "Vastu & Prosperity",
    purity: "999 Fine / 925 Sterling Silver",
    weight: "Available in multiple sizes",
    description:
      "Auspicious silver fish for pooja, vastu and gifting — a symbol of prosperity and good fortune.",
    certification: "Hallmarked Pure Silver",
    inStock: true,
    featured: true,
  },
  {
    id: "silver-pooja-tortoise",
    name: "Pure Silver Tortoise (Kachhua)",
    shortName: "Silver Tortoise (Kachhua)",
    category: "Silver",
    subProduct: "PoojaArticles",
    image: "/images/products/silver-tortoise.jpg",
    tag: "Vastu Favourite",
    purity: "999 Fine / 925 Sterling Silver",
    weight: "Available in multiple sizes",
    description:
      "Finely detailed silver tortoise for the home temple and vastu — believed to bring stability and long life.",
    certification: "Hallmarked Pure Silver",
    inStock: true,
    featured: true,
  },
  {
    id: "silver-pooja-gada",
    name: "Pure Silver Hanuman Gada",
    shortName: "Hanuman Gada",
    category: "Silver",
    subProduct: "PoojaArticles",
    image: "/images/products/silver-hanuman-gada.jpg",
    purity: "999 Fine / 925 Sterling Silver",
    weight: "Available in multiple sizes",
    description:
      "Silver gada offering for Lord Hanuman, ideal for Tuesday and Saturday pooja and temple offerings.",
    certification: "Hallmarked Pure Silver",
    inStock: true,
  },
  {
    id: "silver-pooja-laxmi-charan",
    name: "Pure Silver Laxmi Charan (Paduka)",
    shortName: "Laxmi Charan",
    category: "Silver",
    subProduct: "PoojaArticles",
    image: "/images/products/silver-laxmi-charan.jpg",
    tag: "Diwali Special",
    purity: "999 Fine / 925 Sterling Silver",
    weight: "Available in multiple sizes",
    description:
      "Goddess Lakshmi's sacred footprints in pure silver — place at the entrance or home temple to welcome prosperity.",
    certification: "Hallmarked Pure Silver",
    inStock: true,
  },
  {
    id: "silver-pooja-khadau-ram",
    name: "Pure Silver Khadau — Shri Ram",
    shortName: "Shri Ram Khadau",
    category: "Silver",
    subProduct: "PoojaArticles",
    image: "/images/products/silver-khadau.jpg",
    purity: "999 Fine / 925 Sterling Silver",
    weight: "Available in multiple sizes",
    description:
      "Traditional silver khadau (charan paduka) of Shri Ram for the home mandir and pooja.",
    certification: "Hallmarked Pure Silver",
    inStock: true,
  },
  {
    id: "silver-pooja-khadau-vishnu",
    name: "Pure Silver Khadau — Bhagwan Vishnu",
    shortName: "Bhagwan Vishnu Khadau",
    category: "Silver",
    subProduct: "PoojaArticles",
    image: "/images/products/silver-khadau.jpg",
    purity: "999 Fine / 925 Sterling Silver",
    weight: "Available in multiple sizes",
    description:
      "Silver khadau of Bhagwan Vishnu with gold-toned accents, for daily pooja and auspicious occasions.",
    certification: "Hallmarked Pure Silver",
    inStock: true,
  },
  {
    id: "silver-pooja-box",
    name: "Engraved Pure Silver Box (Dibbi)",
    shortName: "Silver Box (Dibbi)",
    category: "Silver",
    subProduct: "PoojaArticles",
    image: "/images/products/silver-box.jpg",
    tag: "Gift Favourite",
    purity: "999 Fine / 925 Sterling Silver",
    weight: "Available in multiple sizes",
    description:
      "Engraved round silver box for keeping pooja essentials, dry fruits or as a keepsake gift.",
    certification: "Hallmarked Pure Silver",
    inStock: true,
  },
  {
    id: "silver-pooja-sindoor-box",
    name: "Pure Silver Sindoor Box (Sindoor Dani)",
    shortName: "Silver Sindoor Box",
    category: "Silver",
    subProduct: "PoojaArticles",
    image: "/images/products/silver-sindoor-box.jpg",
    tag: "Bridal Gifting",
    purity: "999 Fine / 925 Sterling Silver",
    weight: "Available in multiple sizes",
    description:
      "Traditional silver sindoor dani — a cherished gift for weddings, Karva Chauth and festive occasions.",
    certification: "Hallmarked Pure Silver",
    inStock: true,
  },
  {
    id: "silver-ring-1",
    name: "Eternal Sparkle 925 Silver Solitaire Ring",
    shortName: "Eternal Sparkle Ring",
    category: "Silver",
    subProduct: "Ring",
    rating: 4.8,
    reviewsCount: 142,
    image: "/images/silver-solitaire-ring.jpg",
    tag: "Trending",
    purity: "925 Sterling Silver",
    weight: "3.20 grams",
    description:
      "High-grade cubic zirconia solitaire crafted in solid 925 sterling silver with tarnish-free platinum plating.",
    inStock: true,
    featured: true,
  },
  {
    id: "silver-anklet-1",
    name: "Chandrika Oxidized 925 Silver Payal",
    shortName: "Chandrika Oxidized Payal",
    category: "Silver",
    subProduct: "Anklet",
    rating: 4.9,
    reviewsCount: 198,
    image: "/images/silver-payal.jpg",
    tag: "Top Rated",
    purity: "925 Sterling Silver",
    weight: "24.50 grams",
    description:
      "Vintage handcrafted tribal silver payal with sweet acoustic ghungroos and authentic tribal motif links.",
    inStock: true,
    featured: true,
  },
  {
    id: "silver-bangle-1",
    name: "Vallari Engraved 925 Silver Bangles (Pair)",
    shortName: "Vallari Silver Bangles",
    category: "Silver",
    subProduct: "Bangles",
    image: "/images/silver-bangle.jpg",
    purity: "925 Sterling Silver",
    weight: "Available in multiple sizes",
    description:
      "A pair of oxidised 925 sterling silver bangles with hand-engraved floral scrollwork and fine beaded borders.",
    inStock: true,
  },
  {
    id: "silver-idols-1",
    name: "999 Pure Silver Bal Gopal Idol (Laddu Gopal)",
    shortName: "Bal Gopal Idol",
    category: "Silver",
    subProduct: "Idols",
    rating: 5.0,
    reviewsCount: 114,
    image: "/images/silver-bal-gopal.jpg",
    tag: "Sacred Blessing",
    purity: "999 Fine Silver (99.9% Purity)",
    weight: "65.00 grams",
    description:
      "Auspicious Bal Gopal idol in meditative butter-holding posture. Ideal for Janmashtami, temple pooja, and auspicious gifting.",
    inStock: true,
    featured: true,
  },
  {
    id: "silver-earring-1",
    name: "Chandrika Filigree 925 Silver Jhumka Drops",
    shortName: "Chandrika Filigree Jhumkas",
    category: "Silver",
    subProduct: "Earrings",
    rating: 4.7,
    reviewsCount: 92,
    image: "/images/silver-drops.jpg",
    tag: "Handmade",
    purity: "925 Sterling Silver",
    weight: "5.80 grams",
    description:
      "Glowing handcrafted 925 sterling silver temple jhumkas with delicate acoustic pearls and floral filigree.",
    inStock: true,
  },
  {
    id: "silver-necklace-1",
    name: "Aria Dainty Diamond Cut 925 Silver Layer",
    shortName: "Aria Diamond Chain",
    category: "Silver",
    subProduct: "Necklaces",
    rating: 4.8,
    reviewsCount: 167,
    image: "/images/silver-chain-layer.jpg",
    tag: "Bestseller",
    purity: "925 Sterling Silver",
    weight: "8.40 grams",
    description:
      "Minimalist double-layer chain with diamond-cut faceted beads for effortless everyday radiance.",
    inStock: true,
  },

  // --- ELECTROPLATED CATEGORY ---
  {
    id: "electro-ring-1",
    name: "Imperial Emerald 18K Electroplated Cocktail Ring",
    shortName: "Imperial Emerald Ring",
    category: "Electroplated",
    subProduct: "Ring",
    rating: 4.7,
    reviewsCount: 84,
    image: "/images/electro-emerald-ring.jpg",
    tag: "Anti-Tarnish",
    purity: "18K Triple Micron Gold Plated",
    weight: "4.10 grams",
    description:
      "Hydro-thermal faceted emerald gemstone surrounded by pavé halos with guaranteed 2-year anti-tarnish coating.",
    inStock: true,
  },
  {
    id: "electro-earring-1",
    name: "Celestial Diamond Hoop 18K Plated Earrings",
    shortName: "Celestial Hoop Earrings",
    category: "Electroplated",
    subProduct: "Earrings",
    rating: 4.9,
    reviewsCount: 230,
    image: "/images/electro-hoop-earrings.jpg",
    tag: "Bestseller",
    purity: "18K Micron Gold & Rhodium",
    weight: "5.20 grams",
    description:
      "Gleaming huggie hoops encrusted inside and out with brilliant Swiss crystals. Hypoallergenic and skin-safe.",
    inStock: true,
    featured: true,
  },
  {
    id: "electro-necklace-1",
    name: "Heart Luminary Electroplated Pendant Set",
    shortName: "Heart Luminary Pendant",
    category: "Electroplated",
    subProduct: "Necklaces",
    rating: 4.8,
    reviewsCount: 178,
    image: "/images/pendant-gift.jpg",
    tag: "Gift Favorite",
    purity: "18K Yellow Gold Micron Plated",
    weight: "6.70 grams",
    description:
      "A shimmering heart motif pendant with matched studs, plated in thick 18K gold layer for durable luster.",
    inStock: true,
  },
  {
    id: "electro-anklet-1",
    name: "Dainty Starburst Electroplated Anklet",
    shortName: "Dainty Starburst Anklet",
    category: "Electroplated",
    subProduct: "Anklet",
    rating: 4.6,
    reviewsCount: 65,
    image: "/images/electro-anklet.jpg",
    tag: "Summer Charm",
    purity: "Micron Gold Plated Brass",
    weight: "3.60 grams",
    description:
      "Water-resistant, skin-friendly dainty charm anklet featuring celestial star drops and lobster lock.",
    inStock: true,
  },
  {
    id: "electro-bangle-1",
    name: "Lumière Crystal Pavé 18K Plated Bangles (Pair)",
    shortName: "Lumière Pavé Bangles",
    category: "Electroplated",
    subProduct: "Bangles",
    image: "/images/electro-bangle.jpg",
    purity: "18K Micron Gold Plated",
    weight: "Available in multiple sizes",
    description:
      "A pair of hinged 18K gold-plated bangles set with rows of sparkling crystal pavé. Anti-tarnish and easy to wear.",
    inStock: true,
  },

  // --- UTENSILS CATEGORY ---
  {
    id: "utensil-thali-1",
    name: "Royal Heritage 925 Pure Silver Puja Thali Set (7 Pcs)",
    shortName: "Heritage Puja Thali",
    category: "Utensils",
    subProduct: "Utensils",
    rating: 5.0,
    reviewsCount: 89,
    image: "/images/silver-puja-thali.jpg",
    tag: "Wedding & Puja Must-Have",
    purity: "925 Sterling Silver Hallmarked",
    weight: "380.00 grams",
    description:
      "Includes 10-inch engraved Thali, Diya, Agarbatti stand, Chandan Vati, Ghanti, Panchamrit Spoon, and Kalash.",
    inStock: true,
    featured: true,
  },
  {
    id: "utensil-glass-1",
    name: "Ayurvedic Pure Silver Health Glass / Tumbler",
    shortName: "Ayurvedic Silver Tumbler",
    category: "Utensils",
    subProduct: "Utensils",
    rating: 4.9,
    reviewsCount: 145,
    image: "/images/silver-tumbler.jpg",
    tag: "Holistic Health",
    purity: "999 Fine Pure Silver",
    weight: "95.00 grams",
    description:
      "Drinking water stored in pure silver tumbler balances Pitta dosha and improves digestion according to ancient Ayurveda.",
    inStock: true,
    featured: true,
  },
  {
    id: "utensil-kalash-1",
    name: "Carved Silver Mangal Kalash & Nariyal",
    shortName: "Carved Mangal Kalash",
    category: "Utensils",
    subProduct: "Utensils",
    rating: 4.9,
    reviewsCount: 52,
    image: "/images/silver-kalash.jpg",
    tag: "Griha Pravesh",
    purity: "925 Sterling Silver",
    weight: "175.00 grams",
    description:
      "Traditional embossed Swastika and Om motifs with sacred detachable silver coconut for auspicious ceremonies.",
    inStock: true,
  },
  {
    id: "utensil-bowl-1",
    name: "Silver Baby Annaprashan Bowl & Spoon Set",
    shortName: "Annaprashan Bowl Set",
    category: "Utensils",
    subProduct: "Utensils",
    rating: 4.9,
    reviewsCount: 118,
    image: "/images/silver-bowl.jpg",
    tag: "Newborn Blessing",
    purity: "999 Fine Pure Silver",
    weight: "70.00 grams",
    description:
      "Smooth rounded anti-bacterial pure silver bowl and baby spoon set presented in luxury royal velvet gift box.",
    inStock: true,
  },

  // --- IDOLS CATEGORY ---
  {
    id: "idol-ganesh-1",
    name: "Vighnaharta Pure Silver Ganesha on Lotus Throne",
    shortName: "Vighnaharta Ganesha Idol",
    category: "Idols",
    subProduct: "Idols",
    rating: 5.0,
    reviewsCount: 204,
    image: "/images/silver-ganesha.jpg",
    tag: "Bestseller",
    purity: "999 Fine Silver (99.9%)",
    weight: "110.00 grams",
    description:
      "Magnificent hand-finished Lord Ganesha idol with antique highlight work and diamond eye embellishments.",
    inStock: true,
    featured: true,
  },
  {
    id: "idol-radha-krishna-1",
    name: "Divine Radha Krishna Eternal Love Silver Idol",
    shortName: "Radha Krishna Murti",
    category: "Idols",
    subProduct: "Idols",
    rating: 4.9,
    reviewsCount: 78,
    image: "/images/radha-krishna-murti.jpg",
    tag: "Sacred Art",
    purity: "925 Sterling Silver with 24K Gold Foil Accents",
    weight: "215.00 grams",
    description:
      "Fine filigree tree backdrop with flute and peacock feather detailing, hand-polished to a heavenly gleam.",
    inStock: true,
  },
  {
    id: "idol-lakshmi-1",
    name: "Dhanlaxmi Wealth Goddess Pure Silver Murti",
    shortName: "Dhanlaxmi Wealth Murti",
    category: "Idols",
    subProduct: "Idols",
    rating: 5.0,
    reviewsCount: 96,
    image: "/images/silver-lakshmi.jpg",
    tag: "Deepavali Special",
    purity: "999 Pure Fine Silver",
    weight: "140.00 grams",
    description:
      "Shower of gold coins flowing from the divine hand, crafted according to Shilpa Shastra temple geometry.",
    inStock: true,
  },
  {
    id: "gold-idols-1",
    name: "24K Gold Lakshmi-Ganesh Divine Chowki",
    shortName: "Lakshmi-Ganesh Chowki",
    category: "Idols",
    subProduct: "Idols",
    rating: 5.0,
    reviewsCount: 62,
    image: "/images/gold-chowki.jpg",
    tag: "Auspicious Festive",
    purity: "24K Gold Plated on 925 Pure Silver Core",
    weight: "32.0 grams",
    description:
      "Sacred consecration for Diwali, Griha Pravesh, and home temple shrine featuring intricately detailed Laxmi-Ganesha blessings.",
    inStock: true,
    featured: true,
  },

  // --- HEALING CRYSTALS ---
  {
    id: "crystal-citrine",
    name: "Natural Citrine Healing Crystal Bracelet",
    shortName: "Citrine Bracelet",
    category: "HealingCrystals",
    subProduct: "Bracelets",
    image: "/images/products/crystal-citrine.jpg",
    tag: "Bestseller",
    purity: "Natural Citrine",
    weight: "8 mm beads · stretchable",
    description:
      "Natural Citrine bead bracelet. Associated with abundance, success and positive energy.",
    certification: "Natural stone, quality checked",
    inStock: true,
    featured: true,
  },
  {
    id: "crystal-amethyst",
    name: "Natural Amethyst Healing Crystal Bracelet",
    shortName: "Amethyst Bracelet",
    category: "HealingCrystals",
    subProduct: "Bracelets",
    image: "/images/products/crystal-amethyst.jpg",
    tag: "Bestseller",
    purity: "Natural Amethyst",
    weight: "8 mm beads · stretchable",
    description:
      "Natural Amethyst bead bracelet. Associated with calm, clarity and restful sleep.",
    certification: "Natural stone, quality checked",
    inStock: true,
    featured: true,
  },
  {
    id: "crystal-pyrite",
    name: "Natural Pyrite Healing Crystal Bracelet",
    shortName: "Pyrite Bracelet",
    category: "HealingCrystals",
    subProduct: "Bracelets",
    image: "/images/products/crystal-pyrite.jpg",
    tag: "Wealth & Luck",
    purity: "Natural Pyrite",
    weight: "8 mm beads · stretchable",
    description:
      "Natural Pyrite bead bracelet. Popular as a stone of wealth, luck and protection.",
    certification: "Natural stone, quality checked",
    inStock: true,
    featured: true,
  },
  {
    id: "crystal-rose-quartz",
    name: "Natural Rose Quartz Healing Crystal Bracelet",
    shortName: "Rose Quartz Bracelet",
    category: "HealingCrystals",
    subProduct: "Bracelets",
    image: "/images/products/crystal-rose-quartz.jpg",
    purity: "Natural Rose Quartz",
    weight: "8 mm beads · stretchable",
    description:
      "Natural Rose Quartz bead bracelet. The stone of love, compassion and emotional healing.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-tiger-eye",
    name: "Natural Tiger Eye Healing Crystal Bracelet",
    shortName: "Tiger Eye Bracelet",
    category: "HealingCrystals",
    subProduct: "Bracelets",
    image: "/images/products/crystal-tiger-eye.jpg",
    purity: "Natural Tiger Eye",
    weight: "8 mm beads · stretchable",
    description:
      "Natural Tiger Eye bead bracelet. Associated with courage, confidence and focus.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-black-tourmaline",
    name: "Natural Black Tourmaline Healing Crystal Bracelet",
    shortName: "Black Tourmaline Bracelet",
    category: "HealingCrystals",
    subProduct: "Bracelets",
    image: "/images/products/crystal-black-tourmaline.jpg",
    purity: "Natural Black Tourmaline",
    weight: "8 mm beads · stretchable",
    description:
      "Natural Black Tourmaline bead bracelet. A grounding stone traditionally used for protection from negativity.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-clear-quartz",
    name: "Natural Clear Quartz (Sphatik) Healing Crystal Bracelet",
    shortName: "Clear Quartz (Sphatik) Bracelet",
    category: "HealingCrystals",
    subProduct: "Bracelets",
    image: "/images/products/crystal-clear-quartz.jpg",
    purity: "Natural Clear Quartz (Sphatik)",
    weight: "8 mm beads · stretchable",
    description:
      "Natural Clear Quartz (Sphatik) bead bracelet. Known as the 'master healer' for clarity and energy.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-green-aventurine",
    name: "Natural Green Aventurine Healing Crystal Bracelet",
    shortName: "Green Aventurine Bracelet",
    category: "HealingCrystals",
    subProduct: "Bracelets",
    image: "/images/products/crystal-green-aventurine.jpg",
    purity: "Natural Green Aventurine",
    weight: "8 mm beads · stretchable",
    description:
      "Natural Green Aventurine bead bracelet. Associated with luck, opportunity and growth.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-lapis-lazuli",
    name: "Natural Lapis Lazuli Healing Crystal Bracelet",
    shortName: "Lapis Lazuli Bracelet",
    category: "HealingCrystals",
    subProduct: "Bracelets",
    image: "/images/products/crystal-lapis-lazuli.jpg",
    purity: "Natural Lapis Lazuli",
    weight: "8 mm beads · stretchable",
    description:
      "Natural Lapis Lazuli bead bracelet. Associated with wisdom, truth and self-expression.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-seven-chakra",
    name: "Natural 7 Chakra Healing Crystal Bracelet",
    shortName: "7 Chakra Bracelet",
    category: "HealingCrystals",
    subProduct: "MixedBracelets",
    image: "/images/products/crystal-seven-chakra.jpg",
    tag: "Balance",
    purity: "Natural 7 Chakra",
    weight: "8 mm beads · stretchable",
    description:
      "Natural 7 Chakra bead bracelet. Seven stones for the seven chakras, for balance and harmony.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-black-obsidian",
    name: "Natural Black Obsidian Healing Crystal Bracelet",
    shortName: "Black Obsidian Bracelet",
    category: "HealingCrystals",
    subProduct: "Bracelets",
    image: "/images/products/crystal-black-obsidian.jpg",
    purity: "Natural Black Obsidian",
    weight: "8 mm beads · stretchable",
    description:
      "Natural Black Obsidian bead bracelet. A protective volcanic stone for grounding and shielding negativity.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-mixed-anxiety-relief",
    name: "Anxiety & Stress Relief Mixed Crystal Bracelet",
    shortName: "Anxiety & Stress Relief",
    category: "HealingCrystals",
    subProduct: "MixedBracelets",
    image: "/images/products/crystal-mixed-anxiety-relief.jpg",
    tag: "Calm & Balance",
    purity: "Amethyst · Rose Quartz · Clear Quartz",
    weight: "8 mm beads · stretchable",
    description:
      "Curated mixed crystal bracelet for anxiety, stress relief, emotional calm and overall well-being.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-mixed-money-magnet",
    name: "Money-Magnet & Business Mixed Crystal Bracelet",
    shortName: "Money-Magnet Bracelet",
    category: "HealingCrystals",
    subProduct: "MixedBracelets",
    image: "/images/products/crystal-mixed-money-magnet.jpg",
    tag: "Business & Wealth",
    purity: "Pyrite · Citrine · Aventurine · Tiger's Eye",
    weight: "8 mm beads · stretchable",
    description:
      "Money-magnet mixed crystal bracelet crafted for businessmen, consultants and entrepreneurs seeking prosperity and focus.",
    certification: "Natural stone, quality checked",
    inStock: true,
    featured: true,
  },
  {
    id: "crystal-mixed-focus-wellbeing",
    name: "Students, Focus & Well-Being Mixed Crystal Bracelet",
    shortName: "Focus & Well-Being",
    category: "HealingCrystals",
    subProduct: "MixedBracelets",
    image: "/images/products/crystal-mixed-focus-wellbeing.jpg",
    tag: "Study & Wellness",
    purity: "Lapis Lazuli · Clear Quartz · Amethyst",
    weight: "8 mm beads · stretchable",
    description:
      "Mixed healing crystal bracelet for students, consultants and everyday vitality — supporting clarity, back comfort and overall well-being.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-article-pyramid",
    name: "Natural Healing Crystal Pyramid",
    shortName: "Crystal Pyramid",
    category: "HealingCrystals",
    subProduct: "CrystalArticles",
    image: "/images/products/crystal-article-pyramid.jpg",
    tag: "Vastu & Décor",
    purity: "Amethyst / Clear Quartz / Rose Quartz",
    weight: "Available in multiple sizes",
    description:
      "Hand-polished natural crystal pyramid for meditation, vastu balance and workspace energy.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-article-sphere",
    name: "Natural Healing Crystal Sphere",
    shortName: "Crystal Sphere",
    category: "HealingCrystals",
    subProduct: "CrystalArticles",
    image: "/images/products/crystal-article-sphere.jpg",
    purity: "Natural Rose / Clear Quartz",
    weight: "Available in multiple sizes",
    description:
      "Smoothly polished natural crystal sphere with stand — radiates calm, balanced energy in any room.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-article-tree",
    name: "Healing Crystal Tree (Tree of Life)",
    shortName: "Crystal Tree",
    category: "HealingCrystals",
    subProduct: "CrystalArticles",
    image: "/images/products/crystal-article-tree.jpg",
    tag: "Prosperity",
    purity: "7 Chakra / Citrine / Pyrite Chips",
    weight: "Handcrafted wire & geode base",
    description:
      "Handcrafted crystal Tree of Life on a natural geode base — ideal for home décor, desks and gifting.",
    certification: "Natural stone, quality checked",
    inStock: true,
  },
  {
    id: "crystal-article-pyrite-stone",
    name: "Natural Raw Pyrite Stone Cluster",
    shortName: "Pyrite Stone Cluster",
    category: "HealingCrystals",
    subProduct: "CrystalArticles",
    image: "/images/products/crystal-article-pyrite-stone.jpg",
    purity: "Natural Raw Pyrite",
    weight: "Available in multiple weights",
    description:
      "Natural raw metallic pyrite stone cluster and desk accessories — known for attracting abundance and confidence.",
    certification: "Natural mineral specimen",
    inStock: true,
  },
  {
    id: "crystal-selenite-bowl",
    name: "Selenite Crystal Recharging Bowl",
    shortName: "Selenite Recharging Bowl",
    category: "HealingCrystals",
    subProduct: "Selenite",
    image: "/images/products/crystal-selenite-bowl.jpg",
    tag: "Cleansing & Charging",
    purity: "100% Natural Moroccan Selenite",
    weight: "Hand-carved mineral bowl",
    description:
      "Hand-carved natural Selenite recharging bowl — cleanses and recharges your crystal bracelets and jewellery overnight.",
    certification: "Natural Selenite mineral",
    inStock: true,
    featured: true,
  },
  {
    id: "crystal-selenite-tray",
    name: "Selenite Recharging Plate & Tray",
    shortName: "Selenite Recharging Tray",
    category: "HealingCrystals",
    subProduct: "Selenite",
    image: "/images/products/crystal-selenite-tray.jpg",
    purity: "100% Natural Moroccan Selenite",
    weight: "Polished rectangular slab",
    description:
      "Polished natural Selenite recharging tray for cleansing and energizing multiple crystal bracelets and articles.",
    certification: "Natural Selenite mineral",
    inStock: true,
  },

  // --- GEMSTONES ---
  {
    id: "gem-ruby",
    name: "Ruby (Manik – माणिक)",
    shortName: "Ruby (Manik – माणिक)",
    category: "Gemstones",
    subProduct: "Gemstones",
    image: "/images/generic/gem-ruby.jpg",
    tag: "Govt. Lab Certified",
    purity: "Natural Ruby (Manik)",
    weight: "Available in multiple carat / ratti sizes",
    description:
      "Stone of the Sun — worn for confidence, leadership and vitality. Authentic Govt. Lab certified natural gemstone; can be set in a gold or silver ring or pendant.",
    certification: "Govt. Lab certified natural gemstone",
    inStock: true,
    featured: true,
  },
  {
    id: "gem-emerald",
    name: "Emerald (Panna – पन्ना)",
    shortName: "Emerald (Panna – पन्ना)",
    category: "Gemstones",
    subProduct: "Gemstones",
    image: "/images/generic/gem-emerald.jpg",
    tag: "Govt. Lab Certified",
    purity: "Natural Emerald (Panna)",
    weight: "Available in multiple carat / ratti sizes",
    description:
      "Stone of Mercury — worn for intellect, communication and business. Authentic Govt. Lab certified natural gemstone; can be set in a gold or silver ring or pendant.",
    certification: "Govt. Lab certified natural gemstone",
    inStock: true,
    featured: true,
  },
  {
    id: "gem-blue-sapphire",
    name: "Blue Sapphire (Neelam – नीलम)",
    shortName: "Blue Sapphire (Neelam – नीलम)",
    category: "Gemstones",
    subProduct: "Gemstones",
    image: "/images/generic/gem-blue-sapphire.jpg",
    tag: "Govt. Lab Certified",
    purity: "Natural Blue Sapphire (Neelam)",
    weight: "Available in multiple carat / ratti sizes",
    description:
      "Stone of Saturn — known for fast results; wear after astrological advice. Authentic Govt. Lab certified natural gemstone; can be set in a gold or silver ring or pendant.",
    certification: "Govt. Lab certified natural gemstone",
    inStock: true,
  },
  {
    id: "gem-yellow-sapphire",
    name: "Yellow Sapphire (Pukhraj – पुखराज)",
    shortName: "Yellow Sapphire (Pukhraj – पुखराज)",
    category: "Gemstones",
    subProduct: "Gemstones",
    image: "/images/products/gem-yellow-sapphire.jpg",
    tag: "Govt. Lab Certified",
    purity: "Natural Yellow Sapphire (Pukhraj)",
    weight: "Available in multiple carat / ratti sizes",
    description:
      "Stone of Jupiter — worn for wisdom, prosperity and marital harmony. Authentic Govt. Lab certified natural gemstone; can be set in a gold or silver ring or pendant.",
    certification: "Govt. Lab certified natural gemstone",
    inStock: true,
  },
  {
    id: "gem-pearl",
    name: "Pearl (Moti – मोती)",
    shortName: "Pearl (Moti – मोती)",
    category: "Gemstones",
    subProduct: "Gemstones",
    image: "/images/generic/gem-pearl.jpg",
    tag: "Govt. Lab Certified",
    purity: "Natural Pearl (Moti)",
    weight: "Available in multiple carat / ratti sizes",
    description:
      "Stone of the Moon — worn for calm, emotional balance and peace of mind. Authentic Govt. Lab certified natural gemstone; can be set in a gold or silver ring or pendant.",
    certification: "Govt. Lab certified natural gemstone",
    inStock: true,
    featured: true,
  },
  {
    id: "gem-red-coral",
    name: "Red Coral (Moonga – मूंगा)",
    shortName: "Red Coral (Moonga – मूंगा)",
    category: "Gemstones",
    subProduct: "Gemstones",
    image: "/images/generic/gem-red-coral.jpg",
    tag: "Govt. Lab Certified",
    purity: "Natural Red Coral (Moonga)",
    weight: "Available in multiple carat / ratti sizes",
    description:
      "Stone of Mars — worn for courage, energy and determination. Authentic Govt. Lab certified natural gemstone; can be set in a gold or silver ring or pendant.",
    certification: "Govt. Lab certified natural gemstone",
    inStock: true,
  },
  {
    id: "gem-hessonite",
    name: "Hessonite Garnet (Gomed – गोमेद)",
    shortName: "Hessonite Garnet (Gomed – गोमेद)",
    category: "Gemstones",
    subProduct: "Gemstones",
    image: "/images/products/gem-hessonite.jpg",
    tag: "Govt. Lab Certified",
    purity: "Natural Hessonite Garnet (Gomed)",
    weight: "Available in multiple carat / ratti sizes",
    description:
      "Stone of Rahu — worn for clarity and to overcome obstacles. Authentic Govt. Lab certified natural gemstone; can be set in a gold or silver ring or pendant.",
    certification: "Govt. Lab certified natural gemstone",
    inStock: true,
  },
  {
    id: "gem-cats-eye",
    name: "Cat's Eye (Lehsunia – लहसुनिया)",
    shortName: "Cat's Eye (Lehsunia – लहसुनिया)",
    category: "Gemstones",
    subProduct: "Gemstones",
    image: "/images/products/gem-cats-eye.jpg",
    tag: "Govt. Lab Certified",
    purity: "Natural Cat's Eye (Lehsunia)",
    weight: "Available in multiple carat / ratti sizes",
    description:
      "Stone of Ketu — worn for intuition and protection. Authentic Govt. Lab certified natural gemstone; can be set in a gold or silver ring or pendant.",
    certification: "Govt. Lab certified natural gemstone",
    inStock: true,
  },
  {
    id: "gem-opal",
    name: "Opal (Doodhiya Patthar – दूधिया पत्थर)",
    shortName: "Opal (Doodhiya Patthar – दूधिया पत्थर)",
    category: "Gemstones",
    subProduct: "Gemstones",
    image: "/images/products/gem-opal.jpg",
    tag: "Govt. Lab Certified",
    purity: "Natural White Opal (Doodhiya Patthar)",
    weight: "Available in multiple carat / ratti sizes",
    description:
      "Stone of Venus — worn for harmony, creativity and elegance. Authentic Govt. Lab certified natural gemstone; can be set in a gold or silver ring or pendant.",
    certification: "Govt. Lab certified natural gemstone",
    inStock: true,
  },
  {
    id: "gem-diamond",
    name: "Diamond (Heera – हीरा)",
    shortName: "Diamond (Heera – हीरा)",
    category: "Gemstones",
    subProduct: "Gemstones",
    image: "/images/products/gem-diamond.jpg",
    tag: "Govt. Lab Certified",
    purity: "Natural Diamond (Heera)",
    weight: "Available in multiple carat / ratti sizes",
    description:
      "Stone of Venus — worn for love, luxury and creativity. Authentic Govt. Lab certified natural gemstone; can be set in a gold or silver ring or pendant.",
    certification: "Govt. Lab certified natural gemstone",
    inStock: true,
  },

  // --- GOLD & SILVER BULLION ---
  {
    id: "bullion-mmtc-gold-bar",
    name: "MMTC Gold Bar (999.9)",
    shortName: "MMTC Gold Bar",
    category: "Bullion",
    subProduct: "Bars",
    image: "/images/generic/bullion-mmtc-gold-bar.jpg",
    tag: "Investment",
    purity: "999.9 Fine Gold (24K)",
    weight: "Available in multiple weights",
    description:
      "24K 999.9 fine gold bar from MMTC — sealed, certified and ideal for investment and gifting.",
    certification: "MMTC certified, sealed pack",
    inStock: true,
    featured: true,
  },
  {
    id: "bullion-mmtc-silver-coin",
    name: "MMTC Silver Coin (999.9)",
    shortName: "MMTC Silver Coin",
    category: "Bullion",
    subProduct: "Coins",
    image: "/images/generic/bullion-mmtc-silver-coin.jpg",
    tag: "Festive Gifting",
    purity: "999.9 Fine Silver",
    weight: "Available in multiple weights",
    description:
      "999.9 fine silver coin from MMTC — a trusted choice for Dhanteras, Diwali and gifting.",
    certification: "MMTC certified, sealed pack",
    inStock: true,
    featured: true,
  },
  {
    id: "bullion-mmtc-silver-bar",
    name: "MMTC Silver Bar (999.9)",
    shortName: "MMTC Silver Bar",
    category: "Bullion",
    subProduct: "Bars",
    image: "/images/generic/bullion-mmtc-silver-bar.jpg",
    purity: "999.9 Fine Silver",
    weight: "Available in multiple weights",
    description:
      "999.9 fine silver bar from MMTC, certified for purity and weight.",
    certification: "MMTC certified, sealed pack",
    inStock: true,
  },
  {
    id: "bullion-acpl-silver-bar",
    name: "ACPL Silver Bar (999)",
    shortName: "ACPL Silver Bar",
    category: "Bullion",
    subProduct: "Bars",
    image: "/images/generic/bullion-acpl-silver-bar.jpg",
    purity: "999 Fine Silver",
    weight: "Available in multiple weights",
    description:
      "999 fine silver bar from ACPL — a popular choice for silver investment.",
    certification: "ACPL certified",
    inStock: true,
  },
  {
    id: "bullion-acpl-silver-coin",
    name: "ACPL Silver Coin (999)",
    shortName: "ACPL Silver Coin",
    category: "Bullion",
    subProduct: "Coins",
    image: "/images/generic/bullion-acpl-silver-coin.jpg",
    purity: "999 Fine Silver",
    weight: "Available in multiple weights",
    description:
      "999 fine silver coin from ACPL for gifting, pooja and investment.",
    certification: "ACPL certified",
    inStock: true,
  },
  {
    id: "bullion-bank-cut-silver",
    name: "Bank-Cut Silver (999)",
    shortName: "Bank-Cut Silver",
    category: "Bullion",
    subProduct: "Bars",
    image: "/images/generic/bullion-bank-cut-silver.jpg",
    purity: "999 Fine Silver",
    weight: "Available in multiple weights",
    description:
      "Bank-cut 999 fine silver bullion for investment at competitive rates.",
    certification: "Bank-cut bullion",
    inStock: true,
  },
  {
    id: "bullion-bank-cut-gold",
    name: "Bank-Cut Gold (995)",
    shortName: "Bank-Cut Gold",
    category: "Bullion",
    subProduct: "Bars",
    image: "/images/generic/bullion-bank-cut-gold.jpg",
    purity: "995 Fine Gold",
    weight: "Available in multiple weights",
    description:
      "Bank-cut 995 fine gold bullion for investment at competitive rates.",
    certification: "Bank-cut bullion",
    inStock: true,
  },
  // --- STUDEX PIERCING ---
  {
    id: "studex-piercing-pair",
    name: "Studex® Classic Gold Ball Piercing Studs (Pair)",
    shortName: "Classic Gold Ball Studs",
    category: "StudexPiercing",
    subProduct: "Earrings",
    rating: 5.0,
    reviewsCount: 42,
    image: "/images/products/studex-gold-studs.jpg",
    secondaryImage: "/images/products/studex-piercing-kit.jpg",
    tag: "₹1,500 / Pair",
    purity: "24K Gold-Plated Surgical Steel",
    weight: "1 Pair (Includes Piercing Service)",
    description:
      "Safe, hygienic ear piercing with the sterile Studex® system — ₹1,500 for a pair including piercing service with hypoallergenic classic gold-plated ball ear studs.",
    certification: "Sterile Studex® System",
    inStock: true,
    featured: true,
  },
  {
    id: "studex-solitaire-cz",
    name: "Studex® Bezel Solitaire Crystal Studs (Pair)",
    shortName: "Bezel Solitaire CZ Studs",
    category: "StudexPiercing",
    subProduct: "Earrings",
    rating: 5.0,
    reviewsCount: 38,
    image: "/images/products/studex-solitaire-cz-studs.jpg",
    secondaryImage: "/images/products/studex-piercing-kit.jpg",
    tag: "₹1,500 / Pair",
    purity: "24K Gold-Plated Surgical Steel",
    weight: "1 Pair (Includes Piercing Service)",
    description:
      "Bezel-set round solitaire cubic zirconia crystal piercing studs in 24K gold-plated surgical steel — ₹1,500 for a pair including sterile Studex® piercing service.",
    certification: "Sterile Studex® System",
    inStock: true,
    featured: true,
  },
  {
    id: "studex-daisy-floral",
    name: "Studex® Floral Daisy Crystal Studs (Pair)",
    shortName: "Floral Daisy Studs",
    category: "StudexPiercing",
    subProduct: "Earrings",
    rating: 4.9,
    reviewsCount: 29,
    image: "/images/products/studex-daisy-studs.jpg",
    secondaryImage: "/images/products/studex-piercing-kit.jpg",
    tag: "₹1,500 / Pair",
    purity: "24K Gold-Plated Surgical Steel",
    weight: "1 Pair (Includes Piercing Service)",
    description:
      "Delicate 24K gold-plated floral daisy ear piercing studs with sparkling crystal center — ₹1,500 for a pair including sterile Studex® piercing service.",
    certification: "Sterile Studex® System",
    inStock: true,
  },
  {
    id: "studex-pearl-bezel",
    name: "Studex® Classic Pearl Bezel Studs (Pair)",
    shortName: "Classic Pearl Bezel Studs",
    category: "StudexPiercing",
    subProduct: "Earrings",
    rating: 5.0,
    reviewsCount: 34,
    image: "/images/products/studex-pearl-studs.jpg",
    secondaryImage: "/images/products/studex-piercing-kit.jpg",
    tag: "₹1,500 / Pair",
    purity: "24K Gold-Plated Surgical Steel",
    weight: "1 Pair (Includes Piercing Service)",
    description:
      "Luminous white pearl bezel-set in 24K gold-plated surgical steel — ₹1,500 for a pair including sterile Studex® piercing service.",
    certification: "Sterile Studex® System",
    inStock: true,
  },
];

export const TESTIMONIALS_DATA = [
  {
    id: "1",
    name: "Priya Sharma",
    city: "Mumbai",
    review:
      "The 22K Royal Solitaire ring looks even more breathtaking in person than the website photos. The BIS Hallmark certification gave me complete confidence.",
    rating: 5,
    verified: true,
    itemPurchased: "Royal Solitaire 22K Gold Ring",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "2",
    name: "Aayush Kapoor",
    city: "New Delhi",
    review:
      "Ordered the 7-piece Silver Puja Thali set for my parents’ 30th anniversary. Exceptional packaging, certificate of purity, and authentic temple finish.",
    rating: 5,
    verified: true,
    itemPurchased: "Royal Heritage 925 Pure Silver Puja Thali Set",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "3",
    name: "Sunita Reddy",
    city: "Hyderabad",
    review:
      "The electroplated emerald ring and silver payal are gorgeous! The craftsmanship and weight feel delightfully luxurious. Fast delivery and secure transit!",
    rating: 5,
    verified: true,
    itemPurchased: "Imperial Emerald Ring & Chandrika Payal",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
  },
];

export const LIVE_BULLION_RATES = {
  gold24K: "₹7,865 / gm",
  gold22K: "₹7,210 / gm",
  gold18K: "₹5,899 / gm",
  silver999: "₹98.50 / gm",
  lastUpdated: "Today at 04:30 PM IST",
};
