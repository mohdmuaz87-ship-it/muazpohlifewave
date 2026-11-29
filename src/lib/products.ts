export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  image: string;
  shopPath?: string;
};

export const products: Product[] = [
  {
    slug: "x39",
    name: "LifeWave X39®",
    tagline: "Flagship phototherapy patch for everyday vitality and an active lifestyle.",
    category: "Vitality",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "x49",
    name: "LifeWave X49™",
    tagline: "Performance-focused patch for strength, stamina, and recovery routines.",
    category: "Performance",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "icewave",
    name: "LifeWave IceWave®",
    tagline: "Fast-acting dual-patch system for movement comfort on the go.",
    category: "Movement",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "silent-nights",
    name: "LifeWave Silent Nights®",
    tagline: "Support deeper rest so you wake ready for the next recruiting day.",
    category: "Sleep",
    image:
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "y-age-aeon",
    name: "LifeWave Y-Age Aeon®",
    tagline: "Wellness support for balance, calm, and everyday harmony.",
    category: "Wellness",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "cellergize-morning",
    name: "Cellergize® Morning",
    tagline: "Nutritional support paired with your morning patch ritual.",
    category: "Nutrition",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
  },
];
