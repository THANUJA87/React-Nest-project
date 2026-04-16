import ceramicMugImg from "../assets/mug.jpg";
import linenToteImg from "../assets/linen.jpg";
import oakTrayImg from "../assets/tray.jpeg";

export const PRODUCTS = [
  {
    id: "linen-tote",
    title: "Linen Tote",
    description:
      "Soft everyday carry bag with spacious interior and inner zipper pocket.",
    details:
      "Made from premium washed linen with reinforced straps, this tote is designed for daily errands, office commutes, and weekend trips. Lightweight, durable, and easy to fold.",
    image: linenToteImg,
    price: 48,
  },
  {
    id: "ceramic-mug",
    title: "Ceramic Mug",
    description:
      "Hand-glazed stoneware mug with a balanced grip and cozy matte finish.",
    details:
      "Each mug is kiln-fired for durability and finished with a warm, tactile glaze. Ideal for coffee or tea rituals and safe for both microwave and dishwasher use.",
    image: ceramicMugImg,
    price: 22,
  },
  {
    id: "oak-tray",
    title: "Oak Serving Tray",
    description:
      "Solid oak tray for serving, organizing desk items, or styling interiors.",
    details:
      "Crafted from responsibly sourced oak with smooth rounded edges and natural oil finish. A versatile piece for kitchen counters, coffee tables, or entryway essentials.",
    image: oakTrayImg,
    price: 65,
  },
];

export const STEPS = [
  {
    number: "01",
    title: "Create your seller profile",
    description:
      "Sign in as a seller, register your store, and add basic storefront details.",
  },
  {
    number: "02",
    title: "List your products",
    description:
      "Add titles, pricing, descriptions, and images so shoppers can browse your catalog.",
  },
  {
    number: "03",
    title: "Start receiving orders",
    description:
      "Published listings appear in the marketplace where customers can discover and buy.",
  },
];

export const NAV_LINKS = [
  { to: "/", hash: "features", label: "Marketplace" },
  { to: "/sell", label: "Sell" },
  { to: "/", hash: "how-it-works", label: "How It Works" },
  { to: "/", hash: "cta", label: "Become a Seller" },
];
