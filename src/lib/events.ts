export type EventItem = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  format: string;
  length: string;
  level: string;
  accent: string;
  accentSoft: string;
  hosts: { name: string; image: string }[];
  href: string;
};

export const events: EventItem[] = [
  {
    slug: "weekly-recruiting-lab",
    title: "weekly recruiting lab+",
    shortTitle: "recruiting lab+",
    description:
      "Live practice for conversations, follow-ups, and closing Brand Partner invites without pressure.",
    format: "Live Zoom · every Thursday",
    length: "60 minutes",
    level: "All partners",
    accent: "#9d174d",
    accentSoft: "#fce7f3",
    hosts: [
      {
        name: "Muaz Poh",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Aisha",
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Danial",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Siti",
        image:
          "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      },
    ],
    href: "/join",
  },
  {
    slug: "seo-lead-bootcamp",
    title: "seo lead bootcamp+",
    shortTitle: "seo bootcamp+",
    description:
      "Build your keyword → article → CTA system so your team can duplicate organic leads every week.",
    format: "Hybrid · live + replays",
    length: "3 sessions",
    level: "Growing teams",
    accent: "#c2410c",
    accentSoft: "#ffedd5",
    hosts: [
      {
        name: "Muaz Poh",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Nadia",
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Rafiq",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Mei",
        image:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80",
      },
    ],
    href: "/playbook",
  },
  {
    slug: "product-experience-night",
    title: "product experience night+",
    shortTitle: "experience night+",
    description:
      "Hands-on LifeWave product education, patch placement basics, and customer-care scripts for Malaysia.",
    format: "In-person + online stream",
    length: "90 minutes",
    level: "Customers & partners",
    accent: "#166534",
    accentSoft: "#dcfce7",
    hosts: [
      {
        name: "Muaz Poh",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Farah",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Haziq",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
      },
      {
        name: "Lina",
        image:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      },
    ],
    href: "/products",
  },
];
