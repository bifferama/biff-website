export interface PressQuote {
  quote: string;
  source: string;
  url: string | null;
  /** ISO date, or null. */
  date: string | null;
}

/** Real quotes only. An empty list renders a placeholder. Do not draft a quote. */
export const pressQuotes: PressQuote[] = [];
