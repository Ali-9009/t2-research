// Prices inherited from the previous catalog are retained where available.
// All other prices are temporary demo values pending verification.
// =====================================
// T² RESEARCH LABS PRODUCT DATA
// =====================================

// Helper to generate product variants
export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  compareAt?: number;
  inStock?: boolean;
  stock?: number | null;
  image?: string;
  images?: string[];
  strength?: string;
  size?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category?: string;
  description?: string;
  image?: string;
  badge?: string | null;
  variants: ProductVariant[];
  defaultVariant?: number;
  price?: number;
  compareAt?: number;
  active?: boolean;
  gallery?: string[];
  coa?: string;
  certificates?: ProductCertificate[];
  specifications?: Record<string, string>;
  storage?: string;
  batch?: string;
  lot?: string;
  laboratory?: string;
  method?: string;
}

export interface ProductCertificate {
  id?: string | number;
  lot?: string;
  date?: string;
  purity?: string | number;
  laboratory?: string;
  url?: string;
  href?: string;
}

type VariantInput = [
  dosage: string,
  filename: string,
  price: number,
  compareAt: number,
  alternateImages?: string[],
];

const createVariants = (
  slug: string,
  variants: VariantInput[]
): ProductVariant[] =>
  variants.map(
    ([dosage, filename, price, compareAt, alternateImages = []]) => ({
      id: `${slug}-${dosage.toLowerCase().replace(/\s+/g, "")}`,
      label: dosage,
      price,
      compareAt,
      inStock: true,
      image: `/products/${filename}`,

      ...(alternateImages.length
        ? {
            images: [filename, ...alternateImages].map(
              (name) => `/products/${name}`
            ),
          }
        : {}),
    })
  );

const productData: Product[] = [
  {
    id: "1",
    slug: "5-amino-1-mq",
    name: "5-Amino-1-MQ",
    category: "Research Compounds",
    description:
      "5-Amino-1-MQ listed for laboratory research and scientific analysis only.",
    image: "/products/5-amino-1-mq-50mg.webp",
    badge: null,

    variants: createVariants("5-amino-1-mq", [
      ["50mg", "5-amino-1-mq-50mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "2",
    slug: "aod-9604",
    name: "AOD-9604",
    category: "Research Peptides",
    description:
      "AOD-9604 listed for laboratory research and scientific analysis only.",
    image: "/products/aod-9604-10mg.webp",
    badge: null,

    variants: createVariants("aod-9604", [
      ["10mg", "aod-9604-10mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "3",
    slug: "bpc-157",
    name: "BPC-157",
    category: "Research Peptides",
    description:
      "BPC-157 listed for laboratory research and scientific analysis only.",
    image: "/products/bpc-157-10mg.webp",
    badge: null,

    variants: createVariants("bpc-157", [
      ["10mg", "bpc-157-10mg.webp", 45, 45],
    ]),

    defaultVariant: 0,
  },
  {
    id: "4",
    slug: "cjc-1295-no-dac-ipamorelin",
    name: "CJC-1295 (No DAC) + Ipamorelin",
    category: "Peptide Blends",
    description:
      "CJC-1295 (No DAC) + Ipamorelin peptide blend listed for laboratory research and scientific analysis only.",
    image: "/products/cjc-1295-no-dac-ipamorelin-10mg.webp",
    badge: null,

    variants: createVariants("cjc-1295-no-dac-ipamorelin", [
      ["10mg", "cjc-1295-no-dac-ipamorelin-10mg.webp", 65, 65],
    ]),

    defaultVariant: 0,
  },
  {
    id: "5",
    slug: "cagrilintide",
    name: "Cagrilintide",
    category: "Research Peptides",
    description:
      "Cagrilintide listed for laboratory research and scientific analysis only.",
    image: "/products/cagrilintide-10mg.webp",
    badge: null,

    variants: createVariants("cagrilintide", [
      ["10mg", "cagrilintide-10mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "6",
    slug: "epitalon",
    name: "Epitalon",
    category: "Research Peptides",
    description:
      "Epitalon listed for laboratory research and scientific analysis only.",
    image: "/products/epitalon-10mg.webp",
    badge: null,

    variants: createVariants("epitalon", [
      ["10mg", "epitalon-10mg.webp", 42, 42],
    ]),

    defaultVariant: 0,
  },
  {
    id: "7",
    slug: "ghk-cu",
    name: "GHK-Cu",
    category: "Research Peptides",
    description:
      "GHK-Cu listed for laboratory research and scientific analysis only.",
    image: "/products/ghk-cu-50mg.webp",
    badge: null,

    variants: createVariants("ghk-cu", [
      ["50mg", "ghk-cu-50mg.webp", 55, 55],
      ["100mg", "ghk-cu-100mg.webp", 95, 95],
    ]),

    defaultVariant: 0,
  },
  {
    id: "8",
    slug: "glow",
    name: "GLOW",
    category: "Peptide Blends",
    description:
      "GLOW peptide blend listed for laboratory research and scientific analysis only.",
    image: "/products/glow-blend-70mg.webp",
    badge: null,

    variants: createVariants("glow-blend", [
      ["70mg", "glow-blend-70mg.webp", 85, 85, ["glow-blend-70mg-detail.webp"]],
    ]),

    defaultVariant: 0,
  },
  {
    id: "9",
    slug: "glutathione",
    name: "Glutathione",
    category: "Research Compounds",
    description:
      "Glutathione listed for laboratory research and scientific analysis only.",
    image: "/products/glutathione-1500mg.webp",
    badge: null,

    variants: createVariants("glutathione", [
      ["1500mg", "glutathione-1500mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "10",
    slug: "klow",
    name: "KLOW",
    category: "Peptide Blends",
    description:
      "KLOW peptide blend listed for laboratory research and scientific analysis only.",
    image: "/products/klow-blend-80mg.webp",
    badge: null,

    variants: createVariants("klow-blend", [
      ["80mg", "klow-blend-80mg.webp", 95, 95, ["klow-blend-80mg-detail.webp"]],
    ]),

    defaultVariant: 0,
  },
  {
    id: "11",
    slug: "kpv",
    name: "KPV",
    category: "Research Peptides",
    description:
      "KPV listed for laboratory research and scientific analysis only.",
    image: "/products/kpv-10mg.webp",
    badge: null,

    variants: createVariants("kpv", [["10mg", "kpv-10mg.webp", 38, 38]]),

    defaultVariant: 0,
  },
  {
    id: "12",
    slug: "mots-c",
    name: "MOTS-C",
    category: "Research Peptides",
    description:
      "MOTS-C listed for laboratory research and scientific analysis only.",
    image: "/products/mots-c-10mg.webp",
    badge: null,

    variants: createVariants("mots-c", [
      ["10mg", "mots-c-10mg.webp", 50, 50],
      ["40mg", "mots-c-40mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "13",
    slug: "melanotan-ii",
    name: "Melanotan II",
    category: "Research Peptides",
    description:
      "Melanotan II listed for laboratory research and scientific analysis only.",
    image: "/products/melanotan-ii-10mg.webp",
    badge: null,

    variants: createVariants("melanotan-ii", [
      ["10mg", "melanotan-ii-10mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "14",
    slug: "nad-plus",
    name: "NAD+",
    category: "Research Compounds",
    description:
      "NAD+ listed for laboratory research and scientific analysis only.",
    image: "/products/nad-plus-500mg.webp",
    badge: null,

    variants: createVariants("nad-plus", [
      ["500mg", "nad-plus-500mg.webp", 50, 50],
      ["1000mg", "nad-plus-1000mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "15",
    slug: "pt-141",
    name: "PT-141",
    category: "Research Peptides",
    description:
      "PT-141 listed for laboratory research and scientific analysis only.",
    image: "/products/pt-141-10mg.webp",
    badge: null,

    variants: createVariants("pt-141", [["10mg", "pt-141-10mg.webp", 50, 50]]),

    defaultVariant: 0,
  },
  {
    id: "16",
    slug: "retatrutide",
    name: "Retatrutide",
    category: "Research Peptides",
    description:
      "Retatrutide listed for laboratory research and scientific analysis only.",
    image: "/products/retatrutide-10mg.webp",
    badge: null,

    variants: createVariants("retatrutide", [
      ["10mg", "retatrutide-10mg.webp", 50, 50],
      ["20mg", "retatrutide-20mg.webp", 50, 50],
      ["30mg", "retatrutide-30mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "17",
    slug: "ss-31",
    name: "SS-31",
    category: "Research Peptides",
    description:
      "SS-31 listed for laboratory research and scientific analysis only.",
    image: "/products/ss-31-10mg.webp",
    badge: null,

    variants: createVariants("ss-31", [["10mg", "ss-31-10mg.webp", 50, 50]]),

    defaultVariant: 0,
  },
  {
    id: "18",
    slug: "selank",
    name: "Selank",
    category: "Research Peptides",
    description:
      "Selank listed for laboratory research and scientific analysis only.",
    image: "/products/selank-10mg.webp",
    badge: null,

    variants: createVariants("selank", [["10mg", "selank-10mg.webp", 50, 50]]),

    defaultVariant: 0,
  },
  {
    id: "19",
    slug: "semaglutide",
    name: "Semaglutide",
    category: "Research Peptides",
    description:
      "Semaglutide listed for laboratory research and scientific analysis only.",
    image: "/products/semaglutide-20mg.webp",
    badge: null,

    variants: createVariants("semaglutide", [
      ["20mg", "semaglutide-20mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "20",
    slug: "semax",
    name: "Semax",
    category: "Research Peptides",
    description:
      "Semax listed for laboratory research and scientific analysis only.",
    image: "/products/semax-10mg.webp",
    badge: null,

    variants: createVariants("semax", [["10mg", "semax-10mg.webp", 50, 50]]),

    defaultVariant: 0,
  },
  {
    id: "21",
    slug: "tb-500",
    name: "TB500",
    category: "Research Peptides",
    description:
      "TB500 listed for laboratory research and scientific analysis only.",
    image: "/products/tb-500-5mg.webp",
    badge: null,

    variants: createVariants("tb-500", [
      ["5mg", "tb-500-5mg.webp", 50, 50],
      ["10mg", "tb-500-10mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "22",
    slug: "tesamorelin",
    name: "Tesamorelin",
    category: "Research Peptides",
    description:
      "Tesamorelin listed for laboratory research and scientific analysis only.",
    image: "/products/tesamorelin-10mg.webp",
    badge: null,

    variants: createVariants("tesamorelin", [
      ["10mg", "tesamorelin-10mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "23",
    slug: "thymosin-alpha-1",
    name: "Thymosin Alpha-1",
    category: "Research Peptides",
    description:
      "Thymosin Alpha-1 listed for laboratory research and scientific analysis only.",
    image: "/products/thymosin-alpha-1-5mg.webp",
    badge: null,

    variants: createVariants("thymosin-alpha-1", [
      ["5mg", "thymosin-alpha-1-5mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "24",
    slug: "tirzepitide",
    name: "Tirzepitide",
    category: "Research Peptides",
    description:
      "Tirzepitide listed for laboratory research and scientific analysis only.",
    image: "/products/tirzepitide-20mg.webp",
    badge: null,

    variants: createVariants("tirzepitide", [
      ["20mg", "tirzepitide-20mg.webp", 50, 50],
      ["40mg", "tirzepitide-40mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
  {
    id: "25",
    slug: "wolverine",
    name: "Wolverine",
    category: "Peptide Blends",
    description:
      "Wolverine peptide blend listed for laboratory research and scientific analysis only.",
    image: "/products/wolverine-20mg.webp",
    badge: null,

    variants: createVariants("wolverine", [
      ["20mg", "wolverine-20mg.webp", 50, 50],
    ]),

    defaultVariant: 0,
  },
];

const productOrder = [
  "bpc-157",
  "ghk-cu",
  "cjc-1295-no-dac-ipamorelin",
  "klow",
  "glow",
  "epitalon",
  "kpv",
  "5-amino-1-mq",
  "aod-9604",
  "cagrilintide",
  "glutathione",
  "mots-c",
  "melanotan-ii",
  "nad-plus",
  "pt-141",
  "retatrutide",
  "ss-31",
  "selank",
  "semaglutide",
  "semax",
  "tb-500",
  "tesamorelin",
  "thymosin-alpha-1",
  "tirzepitide",
  "wolverine",
];

export const products: Product[] = [...productData].sort((a, b) => {
  const aIndex = productOrder.indexOf(a.slug);
  const bIndex = productOrder.indexOf(b.slug);

  return (
    (aIndex === -1 ? Infinity : aIndex) - (bIndex === -1 ? Infinity : bIndex)
  );
});

// =====================================
// PRODUCT HELPERS
// =====================================

export const getProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);

export const getFeaturedProducts = () =>
  products.filter((product) => product.badge === "Featured");
