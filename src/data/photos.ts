export interface PressPhoto {
  id: string;
  title: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  /** High-res download. Null until B!FF supplies a file. */
  downloadUrl: string | null;
  /** Photographer credit. Null until confirmed. */
  credit: string | null;
}

export const pressPhotos: PressPhoto[] = [
  {
    id: "hero-orange",
    title: "Orange studio, green beanie",
    src: "/images/stand-ins/hero-orange.jpg",
    width: 1400,
    height: 1114,
    alt: "B!FF reclining on an orange studio floor, wearing a green knit beanie, a green striped top, dark green pants, and black boots. Low-resolution stand-in.",
    downloadUrl: null,
    credit: null,
  },
  {
    id: "about-red-lace",
    title: "Red lace, hands on hat",
    src: "/images/stand-ins/about-red-lace.jpg",
    width: 640,
    height: 1138,
    alt: "B!FF smiling with both hands on a red hat, wearing a red lace top over a graphic t-shirt. Low-resolution stand-in.",
    downloadUrl: null,
    credit: null,
  },
  {
    id: "banner-leopard",
    title: "Leopard print and sunglasses",
    src: "/images/stand-ins/banner-leopard.jpg",
    width: 1000,
    height: 458,
    alt: "B!FF standing in a leopard-print outfit and sunglasses, hair moving, against a red backdrop. Low-resolution stand-in.",
    downloadUrl: null,
    credit: null,
  },
  {
    id: "blue-squat",
    title: "Blue backdrop, leopard hat",
    src: "/images/stand-ins/blue-squat.jpg",
    width: 900,
    height: 1080,
    alt: "B!FF squatting against a blue backdrop in a leopard-print hat, black outfit, and red lace arm warmers, with a red lip-shaped phone on the floor. Low-resolution stand-in.",
    downloadUrl: null,
    credit: null,
  },
  {
    id: "live-keys",
    title: "Live at the keys",
    src: "/images/stand-ins/live-keys.jpg",
    width: 760,
    height: 808,
    alt: "B!FF singing into a microphone while playing a red keyboard, wearing a purple top. Low-resolution stand-in.",
    downloadUrl: null,
    credit: null,
  },
];

export function photoById(id: string): PressPhoto {
  const photo = pressPhotos.find((item) => item.id === id);
  if (!photo) throw new Error(`Missing photo ${id}`);
  return photo;
}
