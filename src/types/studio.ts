export type NailShape = "Almond" | "Coffin" | "Square" | "Stiletto" | "Round";

export type NailAccent =
  | "Polos (Clean Gloss)"
  | "Glitter"
  | "French Tip"
  | "Chrome / Pearl"
  | "Minimalist Flower";

export interface NailColorOption {
  id: string;
  code: string;
  name: string;
  category: string;
  hex: string;
  tipHex?: string;
  sheerOpacity?: number;
}

export interface CustomNailDesign {
  color: NailColorOption;
  shape: NailShape;
  accent: NailAccent;
  /** Per-finger overrides (index 0 = thumb, 4 = pinky) or null for uniform */
  fingerColors: (string | null)[];
  fingerAccents: (NailAccent | null)[];
  notes?: string;
}

export type LookbookCategory =
  | "Semua"
  | "Minimalist"
  | "Korean Style"
  | "Bridal"
  | "French Twist"
  | "3D Gel";

export interface LookbookItem {
  id: string;
  title: string;
  category: Exclude<LookbookCategory, "Semua">;
  price: number;
  durationMins: number;
  colorCodes: string[];
  description: string;
  image: string;
  aspectClass: string;
  presetShape: NailShape;
  presetAccent: NailAccent;
  presetColorHex: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: "Manicure" | "Gel & Extensions" | "Art & Care";
  price: number;
  durationMins: number;
  description: string;
  popular?: boolean;
}

export interface EstimatorOption {
  id: string;
  name: string;
  group: "base" | "addon";
  price: number;
  durationMins: number;
  perUnitLabel?: string;
  maxQty?: number;
  note?: string;
}

export interface NailArtist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  avatarInitials: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  treatment: string;
  rating: number;
  quote: string;
  visitDate: string;
}
