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

export interface Product {
  id: string;
  name: string;
  shortName?: string;
  category: CategoryId;
  subProduct:
    | "Ring"
    | "Anklet"
    | "Idols"
    | "Earrings"
    | "Necklaces"
    | "Utensils"
    | "Bangles";
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  image: string;
  secondaryImage: string;
  tag?: string;
  purity: string;
  weight: string;
  description: string;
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
  subProducts: string[];
  bannerHighlight: string;
  purityBadge: string;
}

export const CATEGORIES_DATA: CategoryInfo[] = [
  {
    id: "Gold",
    slug: "gold",
    name: "Gold Jewellery",
    tagline: "Timeless 22K & 18K Hallmarked Elegance",
    description:
      "Impeccably crafted yellow, rose, and antique gold treasures certified with authentic BIS hallmark for everlasting radiance.",
    image: "/images/gold-payal.jpg",
    subProducts: [
      "Ring",
      "Earrings",
      "Necklaces",
      "Bangles",
      "Anklet",
      "Idols",
    ],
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
    image: "/images/silver-drops.jpg",
    subProducts: [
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
    image: "/images/electro-emerald-ring.jpg",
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
    image: "/images/silver-kalash.jpg",
    subProducts: ["Utensils", "Idols"],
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
    image: "/images/silver-ganesha.jpg",
    subProducts: ["Idols", "Utensils"],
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
    image: "/images/electro-hoop-earrings.jpg",
    subProducts: ["Earrings"],
    bannerHighlight: "Studex® Sterile Piercing System",
    purityBadge: "Hypoallergenic Medical-Grade",
  },
  {
    id: "Gemstones",
    slug: "gemstones",
    name: "Gemstones",
    tagline: "Certified Precious & Semi-Precious Stones",
    description:
      "Certified precious and semi-precious gemstones, chosen for colour, clarity and character.",
    // TODO: Replace with client-supplied Gemstones photography
    image: "/images/electro-emerald-ring.jpg",
    subProducts: ["Ring", "Necklaces", "Earrings"],
    bannerHighlight: "Lab-Certified Natural Gemstones",
    purityBadge: "Certified Natural Origin",
  },
  {
    id: "HealingCrystals",
    slug: "healing-crystals",
    name: "Healing Crystals",
    tagline: "Natural Crystals & Crystal Décor",
    description:
      "Natural crystals and crystal décor, picked for their beauty and energy.",
    // TODO: Replace with client-supplied Healing Crystals photography
    image: "/images/silver-solitaire-ring.jpg",
    subProducts: [],
    bannerHighlight: "Hand-Selected Natural Crystals",
    purityBadge: "100% Natural Mineral",
  },
  {
    id: "Bullion",
    slug: "gold-silver-bullion",
    name: "Gold & Silver Bullion",
    tagline: "Trusted Gold & Silver Coins and Bars",
    description: "Gold and silver coins and bars from a trusted name.",
    // TODO: Replace with client-supplied Gold & Silver Bullion photography
    image: "/images/gold-chowki.jpg",
    subProducts: [],
    bannerHighlight: "24K 999.9 Gold & 999 Silver Bullion",
    purityBadge: "999.9 / 999 Certified Bullion",
  },
];

export const SUB_PRODUCTS_LIST = [
  { id: "All", label: "All Items", icon: "Sparkles" },
  { id: "Ring", label: "Rings", icon: "CircleDot" },
  { id: "Anklet", label: "Anklets (Payal)", icon: "Footprints" },
  { id: "Idols", label: "Divine Idols", icon: "Crown" },
  { id: "Earrings", label: "Earrings", icon: "Gem" },
  { id: "Necklaces", label: "Necklaces & Pendants", icon: "Ribbon" },
  { id: "Utensils", label: "Puja Utensils", icon: "Utensils" },
  { id: "Bangles", label: "Bangles & Kadas", icon: "Circle" },
] as const;

export const PRODUCTS_DATA: Product[] = [
  // --- GOLD CATEGORY ---
  {
    id: "gold-pendant-1",
    name: "Eternal Heart Diamond Gold Pendant",
    shortName: "Eternal Heart Pendant",
    category: "Gold",
    subProduct: "Necklaces",
    price: 36500,
    originalPrice: 42000,
    rating: 5.0,
    reviewsCount: 156,
    image: "/images/heart-pendant.jpg",
    secondaryImage: "/images/pendant-gift.jpg",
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
    price: 48500,
    originalPrice: 56000,
    rating: 4.9,
    reviewsCount: 128,
    image: "/images/rings-stack.jpg",
    secondaryImage: "/images/heart-pendant.jpg",
    tag: "Trending",
    purity: "22K (916 BIS Hallmarked)",
    weight: "6.20 grams",
    description:
      "An exquisite stack of handcrafted 22K gold rings pavé-set with brilliant American diamonds, wearable individually or nested.",
    inStock: true,
    featured: true,
  },
  {
    id: "gold-anklet-1",
    name: "Ghungroo Royal 22K Gold Anklet (Payal)",
    shortName: "Ghungroo Royal Anklet",
    category: "Gold",
    subProduct: "Anklet",
    price: 64200,
    originalPrice: 72000,
    rating: 4.8,
    reviewsCount: 94,
    image: "/images/gold-payal.jpg",
    secondaryImage: "/images/category-gold.jpg",
    tag: "Bridal Pick",
    purity: "22K (916 BIS Hallmarked)",
    weight: "8.80 grams",
    description:
      "Traditional Indian bride bridal payal with gentle musical bells and delicate handcrafted filigree chains.",
    inStock: true,
    featured: true,
  },
  {
    id: "gold-idols-1",
    name: "24K Gold Lakshmi-Ganesh Divine Chowki",
    shortName: "Lakshmi-Ganesh Chowki",
    category: "Gold",
    subProduct: "Idols",
    price: 112000,
    originalPrice: 128000,
    rating: 5.0,
    reviewsCount: 62,
    image: "/images/gold-chowki.jpg",
    secondaryImage: "/images/category-idols.jpg",
    tag: "Auspicious Festive",
    purity: "24K Gold Plated on 925 Pure Silver Core",
    weight: "32.0 grams",
    description:
      "Sacred consecration for Diwali, Griha Pravesh, and home temple shrine featuring intricately detailed Laxmi-Ganesha blessings.",
    inStock: true,
    featured: true,
  },
  {
    id: "gold-earring-1",
    name: "Padmavati Royal Gold Jhumkas",
    shortName: "Padmavati Royal Jhumkas",
    category: "Gold",
    subProduct: "Earrings",
    price: 86500,
    originalPrice: 98000,
    rating: 4.9,
    reviewsCount: 215,
    image: "/images/gold-jhumkas.jpg",
    secondaryImage: "/images/gold-choker.jpg",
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
    price: 245000,
    originalPrice: 275000,
    rating: 5.0,
    reviewsCount: 88,
    image: "/images/gold-choker.jpg",
    secondaryImage: "/images/gold-jhumkas.jpg",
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
    price: 135000,
    originalPrice: 152000,
    rating: 4.9,
    reviewsCount: 76,
    image: "/images/gold-kada.jpg",
    secondaryImage: "/images/category-gold.jpg",
    tag: "Trending",
    purity: "22K (916 BIS Hallmarked)",
    weight: "19.80 grams",
    description:
      "Hand-carved screw-clasp antique kada adorned with ruby motifs and peacock engraving.",
    inStock: true,
  },

  // --- SILVER CATEGORY ---
  {
    id: "silver-ring-1",
    name: "Eternal Sparkle 925 Silver Solitaire Ring",
    shortName: "Eternal Sparkle Ring",
    category: "Silver",
    subProduct: "Ring",
    price: 3499,
    originalPrice: 4999,
    rating: 4.8,
    reviewsCount: 142,
    image: "/images/silver-solitaire-ring.jpg",
    secondaryImage: "/images/rings-stack.jpg",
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
    price: 6899,
    originalPrice: 8999,
    rating: 4.9,
    reviewsCount: 198,
    image: "/images/silver-payal.jpg",
    secondaryImage: "/images/category-silver.jpg",
    tag: "Top Rated",
    purity: "925 Sterling Silver",
    weight: "24.50 grams",
    description:
      "Vintage handcrafted tribal silver payal with sweet acoustic ghungroos and authentic tribal motif links.",
    inStock: true,
    featured: true,
  },
  {
    id: "silver-idols-1",
    name: "999 Pure Silver Bal Gopal Idol (Laddu Gopal)",
    shortName: "Bal Gopal Idol",
    category: "Silver",
    subProduct: "Idols",
    price: 18500,
    originalPrice: 22000,
    rating: 5.0,
    reviewsCount: 114,
    image: "/images/silver-bal-gopal.jpg",
    secondaryImage: "/images/silver-ganesha.jpg",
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
    price: 4299,
    originalPrice: 5800,
    rating: 4.7,
    reviewsCount: 92,
    image: "/images/silver-drops.jpg",
    secondaryImage: "/images/category-silver.jpg",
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
    price: 5499,
    originalPrice: 7200,
    rating: 4.8,
    reviewsCount: 167,
    image: "/images/silver-chain-layer.jpg",
    secondaryImage: "/images/heart-pendant.jpg",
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
    price: 1899,
    originalPrice: 2899,
    rating: 4.7,
    reviewsCount: 84,
    image: "/images/electro-emerald-ring.jpg",
    secondaryImage: "/images/category-electroplated.jpg",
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
    price: 2199,
    originalPrice: 3299,
    rating: 4.9,
    reviewsCount: 230,
    image: "/images/electro-hoop-earrings.jpg",
    secondaryImage: "/images/category-electroplated.jpg",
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
    price: 2499,
    originalPrice: 3999,
    rating: 4.8,
    reviewsCount: 178,
    image: "/images/pendant-gift.jpg",
    secondaryImage: "/images/heart-pendant.jpg",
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
    price: 1599,
    originalPrice: 2499,
    rating: 4.6,
    reviewsCount: 65,
    image: "/images/electro-anklet.jpg",
    secondaryImage: "/images/gold-payal.jpg",
    tag: "Summer Charm",
    purity: "Micron Gold Plated Brass",
    weight: "3.60 grams",
    description:
      "Water-resistant, skin-friendly dainty charm anklet featuring celestial star drops and lobster lock.",
    inStock: true,
  },

  // --- UTENSILS CATEGORY ---
  {
    id: "utensil-thali-1",
    name: "Royal Heritage 925 Pure Silver Puja Thali Set (7 Pcs)",
    shortName: "Heritage Puja Thali",
    category: "Utensils",
    subProduct: "Utensils",
    price: 78500,
    originalPrice: 89000,
    rating: 5.0,
    reviewsCount: 89,
    image: "/images/silver-puja-thali.jpg",
    secondaryImage: "/images/category-utensils.jpg",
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
    price: 14200,
    originalPrice: 16500,
    rating: 4.9,
    reviewsCount: 145,
    image: "/images/silver-tumbler.jpg",
    secondaryImage: "/images/silver-kalash.jpg",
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
    price: 36000,
    originalPrice: 42000,
    rating: 4.9,
    reviewsCount: 52,
    image: "/images/silver-kalash.jpg",
    secondaryImage: "/images/silver-puja-thali.jpg",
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
    price: 9800,
    originalPrice: 11500,
    rating: 4.9,
    reviewsCount: 118,
    image: "/images/silver-bowl.jpg",
    secondaryImage: "/images/silver-puja-thali.jpg",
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
    price: 24500,
    originalPrice: 28500,
    rating: 5.0,
    reviewsCount: 204,
    image: "/images/silver-ganesha.jpg",
    secondaryImage: "/images/gold-chowki.jpg",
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
    price: 49000,
    originalPrice: 58000,
    rating: 4.9,
    reviewsCount: 78,
    image: "/images/radha-krishna-murti.jpg",
    secondaryImage: "/images/silver-ganesha.jpg",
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
    price: 31500,
    originalPrice: 36000,
    rating: 5.0,
    reviewsCount: 96,
    image: "/images/silver-lakshmi.jpg",
    secondaryImage: "/images/silver-ganesha.jpg",
    tag: "Deepavali Special",
    purity: "999 Pure Fine Silver",
    weight: "140.00 grams",
    description:
      "Shower of gold coins flowing from the divine hand, crafted according to Shilpa Shastra temple geometry.",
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
