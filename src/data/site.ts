export const artistName = "B!FF";

/** Confirmed public booking address. Do not publish a phone number. */
export const publicEmail = "musicbybiff@gmail.com";

export const location = "Nashville, TN";

/** Prepared from the 13 Dec 2026 Canva inventory. Change when copy is updated. */
export const contentAsOf = "2026-12-16";

export const nav = [
  { href: "/music", label: "Music" },
  { href: "/merch", label: "Merch" },
  { href: "/epk", label: "EPK" },
  { href: "/shows", label: "Shows" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const socials = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@bifferama",
    href: "https://www.instagram.com/bifferama/",
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@bifferama",
    href: "https://www.tiktok.com/@bifferama",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@bifferama",
    href: "https://www.youtube.com/@bifferama",
  },
] as const;

export const pages = {
  home: {
    title: "B!FF | Pop, soul, and R&B from Nashville",
    description:
      "B!FF is an independent pop, soul, and R&B singer-songwriter and keys player in Nashville, TN. Hear the music, read the story, and book a show.",
  },
  music: {
    title: "Music | B!FF",
    description:
      "Singles from B!FF: Father's Daughter, Just a Little Faith, The Rest of Our Lives, and Loving U is Easy. Streaming links go here when they are confirmed.",
  },
  epk: {
    title: "Electronic Press Kit | B!FF",
    description:
      "Booking press kit for B!FF, an independent Nashville singer-songwriter and keys player. Bio, credits, photos, and how to book.",
  },
  shows: {
    title: "Shows | B!FF",
    description:
      "Upcoming shows for B!FF. No dates are confirmed yet. Booking inquiries go through the contact form.",
  },
  about: {
    title: "About | B!FF",
    description:
      "B!FF is a pop and R&B singer-songwriter from California, now in Nashville, writing songs about the joy and pain of being alive.",
  },
  contact: {
    title: "Contact and Booking | B!FF",
    description:
      "Book B!FF or say hello. Email musicbybiff@gmail.com or use the contact form. No public phone number is listed.",
  },
  merch: {
    title: "Merch | B!FF",
    description:
      "B!FF merch drop, coming soon. Tee, tote, vinyl, cassette, and sticker teasers. Join the drop list. Nothing is for sale yet.",
  },
} as const;

export function pageUrl(pathname: string, site: URL | undefined): string {
  const base = site ?? new URL("https://example.com");
  return new URL(pathname, base).href;
}

export function publicSiteHost(site: URL | undefined): string | null {
  if (!site || site.hostname === "example.com") return null;
  return site.origin;
}
