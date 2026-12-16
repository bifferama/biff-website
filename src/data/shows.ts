export interface ShowDate {
  /** ISO date YYYY-MM-DD. */
  date: string;
  venue: string;
  city: string;
  /** Ticket or event URL, or null. */
  url: string | null;
  note?: string;
}

/**
 * Add a confirmed show by appending an object.
 * An empty list renders the empty state. Do not invent dates.
 */
export const upcomingShows: ShowDate[] = [];

/** Headline dates B!FF wants listed as past shows. Band Jaren touring is a credit, not a date list. */
export const pastShows: ShowDate[] = [];

export function formatShowDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
