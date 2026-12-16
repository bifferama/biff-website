import type { ImageMetadata } from "astro";
import fathersDaughter from "../assets/covers/fathers-daughter.jpg";
import justALittleFaith from "../assets/covers/just-a-little-faith.jpg";
import restOfOurLives from "../assets/covers/pink-picnic-disco-balls-unlabeled.jpg";
import lovingU from "../assets/covers/loving-u-is-easy.jpg";

export interface ReleaseLinks {
  spotify: string | null;
  appleMusic: string | null;
  youtube: string | null;
  amazonMusic: string | null;
}

export interface Release {
  slug: string;
  title: string;
  /** ISO year-month when the month is known, or a year. */
  released: string;
  dateLabel: string;
  type: "Single";
  cover: ImageMetadata;
  coverAlt: string;
  links: ReleaseLinks;
  /** Spotify or YouTube embed URL only. See safeEmbed(). */
  embedUrl: string | null;
  /** Shown on the home music row, matching the website mockup. */
  onHome: boolean;
}

const emptyLinks: ReleaseLinks = {
  spotify: null,
  appleMusic: null,
  youtube: null,
  amazonMusic: null,
};

export const releases: Release[] = [
  {
    slug: "fathers-daughter",
    title: "Father’s Daughter",
    released: "2026-09",
    dateLabel: "Sep 2026",
    type: "Single",
    cover: fathersDaughter,
    coverAlt:
      "Cover art for Father’s Daughter: a Polaroid of a man and a young girl, with the title written underneath.",
    links: { ...emptyLinks },
    embedUrl: null,
    onHome: true,
  },
  {
    slug: "just-a-little-faith",
    title: "Just a Little Faith",
    released: "2025-12",
    dateLabel: "Dec 2025",
    type: "Single",
    cover: justALittleFaith,
    coverAlt:
      "Cover art for Just a Little Faith: a collage with cut-out title letters, stars, roses, and photos.",
    links: { ...emptyLinks },
    embedUrl: null,
    onHome: true,
  },
  {
    slug: "the-rest-of-our-lives",
    title: "The Rest of Our Lives",
    released: "2025-02",
    dateLabel: "Feb 2025",
    type: "Single",
    cover: restOfOurLives,
    coverAlt:
      "Cover art for The Rest of Our Lives: a pink picnic cloth with disco balls, heart-shaped sunglasses, and a Polaroid.",
    links: { ...emptyLinks },
    embedUrl: null,
    onHome: true,
  },
  {
    slug: "loving-u-is-easy",
    title: "Loving U is Easy",
    released: "2023",
    dateLabel: "2023",
    type: "Single",
    cover: lovingU,
    coverAlt:
      "Cover art for Loving U is Easy: a person outdoors with windblown blonde hair and pink script lettering.",
    links: { ...emptyLinks },
    embedUrl: null,
    onHome: true,
  },
];

const embedPattern =
  /^https:\/\/(open\.spotify\.com\/embed\/|www\.youtube\.com\/embed\/|www\.youtube-nocookie\.com\/embed\/)/;

export function safeEmbed(url: string | null): string | null {
  if (!url) return null;
  return embedPattern.test(url) ? url : null;
}

export function safeHttp(url: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.href;
  } catch {
    return null;
  }
  return null;
}

export const linkLabels: Record<keyof ReleaseLinks, string> = {
  spotify: "Spotify",
  appleMusic: "Apple Music",
  youtube: "YouTube",
  amazonMusic: "Amazon Music",
};
