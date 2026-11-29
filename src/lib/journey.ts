/**
 * Edit this file monthly with your real LifeWave Brand Partner numbers.
 * Figures are shown publicly for teaching/transparency — always keep the income disclaimer.
 */

export type KeywordStat = {
  keyword: string;
  leads: number;
  joins: number;
};

export type MonthlyJourney = {
  id: string;
  monthLabel: string;
  /** ISO month start, e.g. 2026-10-01 */
  month: string;
  incomeMyr: number;
  newJoins: number;
  patchesSold: number;
  customers: number;
  conversations: number;
  articlesPublished: number;
  topKeywords: KeywordStat[];
  highlight: string;
};

export const journeyTotals = {
  startedLabel: "March 2025",
  roleTitle: "LifeWave Brand Ambassador",
  lifetimeJoins: 28,
  lifetimePatches: 412,
  lifetimeCustomers: 96,
} as const;

/** Newest month first */
export const monthlyJourney: MonthlyJourney[] = [
  {
    id: "2026-10",
    monthLabel: "October 2026",
    month: "2026-10-01",
    incomeMyr: 4850,
    newJoins: 2,
    patchesSold: 48,
    customers: 11,
    conversations: 22,
    articlesPublished: 4,
    topKeywords: [
      { keyword: "LifeWave Brand Partner Malaysia", leads: 18, joins: 1 },
      { keyword: "wellness side hustle Malaysia", leads: 14, joins: 1 },
      { keyword: "X39 patch review", leads: 21, joins: 0 },
    ],
    highlight:
      "SEO article on weekly recruiting sprint drove the strongest Join-page traffic.",
  },
  {
    id: "2026-09",
    monthLabel: "September 2026",
    month: "2026-09-01",
    incomeMyr: 3920,
    newJoins: 1,
    patchesSold: 36,
    customers: 9,
    conversations: 18,
    articlesPublished: 3,
    topKeywords: [
      { keyword: "how to join LifeWave", leads: 16, joins: 1 },
      { keyword: "phototherapy patch Malaysia", leads: 12, joins: 0 },
      { keyword: "IceWave benefits", leads: 9, joins: 0 },
    ],
    highlight:
      "Focused follow-ups on warm leads converted one new Brand Partner.",
  },
  {
    id: "2026-08",
    monthLabel: "August 2026",
    month: "2026-08-01",
    incomeMyr: 3180,
    newJoins: 3,
    patchesSold: 41,
    customers: 8,
    conversations: 25,
    articlesPublished: 4,
    topKeywords: [
      { keyword: "network marketing wellness Malaysia", leads: 11, joins: 2 },
      { keyword: "LifeWave commission", leads: 8, joins: 0 },
      { keyword: "Silent Nights patch", leads: 15, joins: 1 },
    ],
    highlight:
      "Team teach week — three partners joined after seeing the 90-day playbook.",
  },
  {
    id: "2026-07",
    monthLabel: "July 2026",
    month: "2026-07-01",
    incomeMyr: 2740,
    newJoins: 1,
    patchesSold: 29,
    customers: 7,
    conversations: 16,
    articlesPublished: 2,
    topKeywords: [
      { keyword: "LifeWave X39 Malaysia", leads: 19, joins: 0 },
      { keyword: "Brand Partner playbook", leads: 7, joins: 1 },
    ],
    highlight: "Product education content lifted patch volume mid-month.",
  },
];

export function getLatestMonth() {
  return monthlyJourney[0];
}

export function formatMyr(amount: number) {
  return new Intl.NumberFormat("en-MY", {
    style: "currency",
    currency: "MYR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function sumJourneyField(
  field: keyof Pick<
    MonthlyJourney,
    | "incomeMyr"
    | "newJoins"
    | "patchesSold"
    | "customers"
    | "conversations"
    | "articlesPublished"
  >,
) {
  return monthlyJourney.reduce((sum, row) => sum + row[field], 0);
}
