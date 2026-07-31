export interface ProductBenefit {
  icon: "sparkle" | "droplet" | "shield";
  title: string;
  text: string;
}

export interface AccordionItem {
  title: string;
  content: string;
  defaultOpen?: boolean;
}

export interface ProductDetail {
  slug: string;
  name: string;
  eyebrow: string; // small label above the product name
  price: number;
  size: string;
  badges: string[];
  description: string;
  heroImage: string;
  galleryImages: string[]; // small thumbnails under/beside hero
  benefits: ProductBenefit[];
  accordion: AccordionItem[];
  lifestyle: {
    image: string;
    headline: string;
    subheadline: string;
  };
}

export const PRODUCT_DETAILS: Record<string, ProductDetail> = {
  cleanser: {
    slug: "cleanser",
    name: "Luminous Gel-to-Milk Cleanser",
    eyebrow: "Touch-First Skincare",
    price: 40.0,
    size: "150ml / 5.1 fl oz",
    badges: ["150ML / 5.1 FL OZ", "HYDRATING", "NON-STRIPPING"],
    description:
      "A weightless ritual that melts on contact. This innovative cleanser starts as a silk-weight gel to lift impurities, then transforms into a nourishing milk when mixed with water. Leaves skin silk-smooth, never tight, and deeply hydrated.",
    heroImage: "/lume-product-1.png",
    galleryImages: ["/feature-1.png", "/feature-2.png", "/feature-3.jpeg"],
    benefits: [
      {
        icon: "sparkle",
        title: "Gel-to-Milk",
        text: "Melts into a rich emulsion",
      },
      {
        icon: "sparkle",
        title: "Second-Skin",
        text: "Soft-touch, satin finish",
      },
    ],
    accordion: [
      {
        title: "Key Ingredients",
        defaultOpen: true,
        content:
          "Jasmine Extract: Soothes and calms inflammation while providing a subtle, natural fragrance. Botanical Emollients: Mimics the skin's natural lipids to ensure deep hydration during the cleansing phase.",
      },
      {
        title: "The Ritual",
        content:
          "Apply to dry skin and massage gently in circular motions. Add warm water to emulsify into a milk. Rinse thoroughly and feel the silk-touch finish.",
      },
      {
        title: "Full Ingredients",
        content:
          "CAPRYLIC/CAPRIC TRIGLYCERIDE, GLYCERIN, AQUA (WATER), SUCROSE LAURATE, JASMINUM OFFICINALE EXTRACT, HELIANTHUS ANNUUS SEED OIL, SUCROSE STEARATE, TOCOPHEROL, SUCROSE PALMITATE.",
      },
    ],
    lifestyle: {
      image: "/plant1.png",
      headline: "Skin you can't stop touching.",
      subheadline: "Experience the ritual of pure, tactile luxury.",
    },
  },

  moisturizer: {
    slug: "moisturizer",
    name: "Restorative Velvet Moisturizer",
    eyebrow: "Restorative Line",
    price: 68.0,
    size: "50ml / 1.7 oz",
    badges: ["50ML / 1.7 OZ", "BARRIER REPAIR", "VELVET FINISH"],
    description:
      "Engineered with silk-weight viscosity that vanishes into skin in under 10 seconds, leaving a soft-touch matte-satin finish that lasts. A rich, restorative cream built to reinforce your skin's natural barrier overnight.",
    heroImage: "/lume-product-2.png",
    galleryImages: ["/feature-1.png", "/feature-2.png", "/feature-3.jpeg"],
    benefits: [
      { icon: "droplet", title: "Zero Residue", text: "Non-greasy, never heavy" },
      { icon: "shield", title: "24H Barrier", text: "Continuous protection" },
    ],
    accordion: [
      {
        title: "Key Ingredients",
        defaultOpen: true,
        content:
          "Ceramide Complex: Triple-milled lipids that mimic the skin's natural barrier to lock in moisture and repel irritants. Hyaluronic Acid: Multi-weight molecules that penetrate deep into the dermis for multi-level hydration. Squalane: Pure, plant-derived oil that weightlessly softens and improves skin elasticity.",
      },
      {
        title: "How to Apply",
        content:
          "Warm a pea-sized amount between fingertips and gently press into cleansed, damp skin. Use morning and night.",
      },
      {
        title: "Full Ingredients",
        content:
          "AQUA (WATER), GLYCERIN, SQUALANE, CERAMIDE NP, CERAMIDE AP, CERAMIDE EOP, PHYTOSPHINGOSINE, CHOLESTEROL, SODIUM LAUROYL LACTYLATE, CARBOMER, XANTHAN GUM, HYALURONIC ACID, PHENOXYETHANOL, ETHYLHEXYLGLYCERIN.",
      },
    ],
    lifestyle: {
      image: "/plant2.png",
      headline: "The Morning Ritual",
      subheadline:
        "A weightless touch that prepares your skin for the day ahead. Absorbed before you finish applying.",
    },
  },

  spf: {
    slug: "spf",
    name: "Invisible Veil SPF 50+",
    eyebrow: "Advanced UV Protection",
    price: 48.0,
    size: "60ml / 2.0 fl oz",
    badges: ["60ML / 2.0 FL OZ", "BROAD SPECTRUM", "NO WHITE CAST"],
    description:
      "A broad-spectrum SPF 50+ that vanishes into skin in under 10 seconds — no white cast, no pilling, just protection. Engineered with silk-weight texture technology to mimic the skin's natural barrier for all-day resilience.",
    heroImage: "/lume-product-3.png",
    galleryImages: ["/feature-1.png", "/feature-2.png", "/feature-3.jpeg"],
    benefits: [
      { icon: "sparkle", title: "Zero Weight", text: "Feels like nothing once absorbed" },
      { icon: "shield", title: "Matte Satin", text: "Blurred finish, never greasy" },
    ],
    accordion: [
      {
        title: "The Formula",
        defaultOpen: true,
        content:
          "Second-Skin Finish: Engineered with silk-weight texture technology to mimic the skin's natural barrier — no white cast, no pilling, just protection. High-Altitude Defense: Broad-spectrum SPF 50+ protection against UVA/UVB and blue light, stabilized for all-day resilience.",
      },
      {
        title: "Application Ritual",
        content:
          "Apply two finger-lengths of serum to clean skin. Massage upwards from the center of the face. Allow 10 seconds for the invisible veil to set. Pro tip: reapply every 2 hours if outdoors for a luminous, protected glow.",
      },
      {
        title: "Full Ingredients",
        content:
          "AQUA (WATER), ZINC OXIDE, DIMETHICONE, GLYCERIN, NIACINAMIDE, TOCOPHERYL ACETATE, SODIUM HYALURONATE, PHENOXYETHANOL.",
      },
    ],
    lifestyle: {
      image: "/plant3.png",
      headline: "Vanish into skin in under 10 seconds.",
      subheadline: "Weightless, broad-spectrum protection for every day.",
    },
  },
};

export function getProductDetail(slug: string): ProductDetail | undefined {
  return PRODUCT_DETAILS[slug];
}

export function getAllProductSlugs(): string[] {
  return Object.keys(PRODUCT_DETAILS);
}
