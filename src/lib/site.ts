export const siteConfig = {
  name: "Muaz Poh's Lifewave",
  shortName: "Muaz Poh's Lifewave",
  tagline: "Build a wellness business you can teach",
  description:
    "Independent LifeWave Brand Partner journal from Muaz Poh — weekly recruiting tasks, commission stories, and a playbook your downline can replicate with SEO.",
  author: {
    name: "Muaz Poh",
    role: "LifeWave Brand Partner",
    location: "Malaysia",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  shopUrl:
    process.env.NEXT_PUBLIC_LIFEWAVE_SHOP_URL ?? "https://www.lifewave.com/",
  joinUrl:
    process.env.NEXT_PUBLIC_LIFEWAVE_JOIN_URL ?? "https://www.lifewave.com/",
  nav: [
    { href: "/my-journey", label: "My Journey" },
    { href: "/journal", label: "Journal" },
    { href: "/events", label: "Events" },
    { href: "/products", label: "Products" },
    { href: "/playbook", label: "Playbook" },
    { href: "/join", label: "Join" },
  ],
} as const;
