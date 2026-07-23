export type ProductShape = "bottle" | "jar" | "spray";

export interface Product {
  id: string;
  name: string;
  tag: string;
  size: string;
  href: string;
  /** Solid/gradient background tint — replaces the full photo background */
  backgroundColor: string;
  /** Path under /public — transparent PNG cutout of the product */
  cutoutImage: string;
  shape: ProductShape;
  cutoutColor: string;
  cutoutAccent: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "cleanser",
    name: "Luminous Gel-to-Milk Cleanser",
    tag: "Hydrating Cleanser",
    size: "150ml / 5.1 fl oz",
    href: "/products/luminous-cleanser",
    backgroundColor: "linear-gradient(135deg, #FBF9F6 0%, #EDE8E0 100%)",
    cutoutImage: "/product1.png",
    shape: "bottle",
    cutoutColor: "#ffffff",
    cutoutAccent: "#d8d2c2",
  },
  {
    id: "moisturizer",
    name: "Restorative Velvet Moisturizer",
    tag: "Restorative Cream",
    size: "50ml / 1.7 oz",
    href: "/products/velvet-moisturizer",
    backgroundColor: "linear-gradient(135deg, #F2EFE6 0%, #D9D2C5 100%)",
    cutoutImage: "/product2.png",
    shape: "jar",
    cutoutColor: "#fbf9f6",
    cutoutAccent: "#c9b98f",
  },
  {
    id: "spf",
    name: "Invisible Veil SPF 50+",
    tag: "SPF 50+",
    size: "60ml / 2.0 fl oz",
    href: "/products/invisible-veil-spf",
    backgroundColor: "linear-gradient(135deg, #F5EFE0 0%, #E3D6B5 100%)",
    cutoutImage: "/product3.png",
    shape: "spray",
    cutoutColor: "#f6e9d8",
    cutoutAccent: "#c99a4b",
  },
];

export const DRAG_THRESHOLD = 90;
export const TAP_MAX_MOVE = 6;
