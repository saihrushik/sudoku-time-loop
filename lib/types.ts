export type Tag = "veg" | "vegan" | "jain" | "bestseller" | "chef";

export type SpiceLevel = 0 | 1 | 2 | 3;

export interface PriceVariant {
  /** e.g. "4 oz", "2 Pcs" — omit for a single price */
  label?: string;
  amount: number;
}

export interface AddOn {
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  prices: PriceVariant[];
  tags: Tag[];
  spiceLevel?: SpiceLevel;
  /** e.g. ["Coconut chutney", "Sambhar"] */
  servedWith?: string[];
  addOns?: AddOn[];
}

export interface Category {
  id: string;
  name: string;
  tagline?: string;
  items: MenuItem[];
}

export interface Restaurant {
  name: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  website: string;
  note: string;
}
