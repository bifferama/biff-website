export interface MerchTeaser {
  id: string;
  title: string;
  blurb: string;
}

/** Lookbook only. No prices, no checkout, no invented stock. */
export const merchTeasers: MerchTeaser[] = [
  {
    id: "tee",
    title: "Sunburst tee",
    blurb: "A graphic tee teaser. Coming soon. Not for sale, and there is no price.",
  },
  {
    id: "tote",
    title: "Daylight tote",
    blurb: "A tote teaser for the first drop. Coming soon. Nothing to add to a cart.",
  },
  {
    id: "shelf",
    title: "Shelf bundle",
    blurb: "A vinyl and cassette teaser. Coming soon. This is not a confirmed format or a preorder.",
  },
  {
    id: "stickers",
    title: "Tender sticker pack",
    blurb: "A sticker-pack teaser. Coming soon. No checkout on this page.",
  },
];
