export const categories = [
  {
    slug: "weekly-tasks",
    label: "Weekly Tasks",
    description:
      "Daily and weekly recruiting actions you can copy — conversations, follow-ups, and content sprints that fill your pipeline.",
  },
  {
    slug: "success-stories",
    label: "Success Stories",
    description:
      "Real wins from customers and Brand Partners — proof that the system works when you stay consistent.",
  },
  {
    slug: "commission-reports",
    label: "Commission Reports",
    description:
      "Transparent monthly results. Motivation with context — not hype. Income varies; past results are not guarantees.",
  },
  {
    slug: "marketing-plan",
    label: "Marketing Plan",
    description:
      "Funnels, messaging, and SEO tactics that turn strangers into product customers and Brand Partner leads.",
  },
  {
    slug: "succession-plan",
    label: "Succession Plan",
    description:
      "How your downline grows, duplicates, and builds leaders who can run the playbook without you.",
  },
  {
    slug: "industry-insights",
    label: "Industry Insights",
    description:
      "Honest education on building a wellness network business — mindset, compliance, and long-game strategy.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function isCategorySlug(slug: string): slug is CategorySlug {
  return categories.some((c) => c.slug === slug);
}
