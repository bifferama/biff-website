export interface Stat {
  id: string;
  label: string;
  /** Null until B!FF confirms a number. Never guess. */
  value: string | null;
  /** ISO date (YYYY-MM-DD) the figure was checked. Set this when value is set. */
  asOf: string | null;
  /** Extra note shown inside the placeholder when value is null. */
  pendingNote: string;
}

export const stats: Stat[] = [
  {
    id: "fathers-daughter-instagram-views",
    label: "Instagram views on Father’s Daughter",
    value: null,
    asOf: null,
    pendingNote:
      "An older press kit mentioned an Instagram view count for this single. That figure is unconfirmed and is intentionally not shown. Add a number only with the date it was checked.",
  },
  {
    id: "spotify-monthly-listeners",
    label: "Spotify monthly listeners",
    value: null,
    asOf: null,
    pendingNote: "No Spotify listener count was in the source designs.",
  },
  {
    id: "instagram-followers",
    label: "Instagram followers",
    value: null,
    asOf: null,
    pendingNote: "No follower count was in the source designs.",
  },
  {
    id: "tiktok-followers",
    label: "TikTok followers",
    value: null,
    asOf: null,
    pendingNote: "No follower count was in the source designs.",
  },
  {
    id: "youtube-subscribers",
    label: "YouTube subscribers",
    value: null,
    asOf: null,
    pendingNote: "No subscriber count was in the source designs.",
  },
];
