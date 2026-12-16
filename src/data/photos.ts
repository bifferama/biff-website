import type { ImageMetadata } from "astro";
import stool from "../assets/press/01-green-stool-jersey.jpg";
import frame from "../assets/press/02-green-hand-frame-closeup.jpg";
import laughing from "../assets/press/03-green-floor-laughing.jpg";
import offering from "../assets/press/04-blue-red-phone-offering.jpg";
import listening from "../assets/press/05-blue-red-phone-listening.jpg";
import coat from "../assets/press/06-red-leopard-coat-full.jpg";
import sunglasses from "../assets/press/07-red-leopard-sunglasses-closeup.jpg";
import boots from "../assets/press/08-red-leopard-low-angle-boots.jpg";
import headphones from "../assets/press/09-yellow-headphones-hair-flying.jpg";
import glasses from "../assets/press/10-yellow-glasses-arms-crossed.jpg";
import gnr from "../assets/press/11-blue-red-hat-gnr-tee.jpg";
import beret from "../assets/press/12-yellow-green-beret-sunglasses.jpg";

/** Shown wherever a press photo is credited. */
export const photoCredit = "Photos by Dawson Bourdette";

/** Zip of the same web-resolution JPEGs linked individually. */
export const pressZipPath = "/press/biff-press-photos-web.zip";

export interface PressPhoto {
  id: string;
  title: string;
  file: string;
  image: ImageMetadata;
  alt: string;
  backdrop: "yellow" | "green" | "blue" | "red";
}

export const pressPhotos: PressPhoto[] = [
  {
    id: "headphones",
    title: "Yellow backdrop, headphones, hair flying",
    file: "09-yellow-headphones-hair-flying.jpg",
    image: headphones,
    backdrop: "yellow",
    alt: "B!FF laughing with eyes squeezed shut and hair flying, both hands on green over-ear headphones, wearing a blue and green striped polo against a yellow backdrop.",
  },
  {
    id: "beret",
    title: "Orange backdrop, green beret",
    file: "12-yellow-green-beret-sunglasses.jpg",
    image: beret,
    backdrop: "yellow",
    alt: "B!FF leaning toward the camera in a mint-green beret and narrow sunglasses, wearing a blue and green knit polo against an orange backdrop.",
  },
  {
    id: "glasses",
    title: "Yellow backdrop, arms crossed",
    file: "10-yellow-glasses-arms-crossed.jpg",
    image: glasses,
    backdrop: "yellow",
    alt: "B!FF looking up at the camera with arms crossed, wearing thick black glasses and a blue and green striped polo against a yellow backdrop.",
  },
  {
    id: "laughing",
    title: "Green floor, laughing",
    file: "03-green-floor-laughing.jpg",
    image: laughing,
    backdrop: "green",
    alt: "B!FF sitting on a green studio floor and laughing with head tilted back, wearing a dark green jersey with a leopard-print sleeve and white sneakers.",
  },
  {
    id: "stool",
    title: "Green backdrop, red stool",
    file: "01-green-stool-jersey.jpg",
    image: stool,
    backdrop: "green",
    alt: "B!FF seated on a red stool against a green backdrop, wearing a dark green jersey over a leopard-print sleeve, loose dark pants, and white sneakers.",
  },
  {
    id: "frame",
    title: "Green backdrop, hands framing a smile",
    file: "02-green-hand-frame-closeup.jpg",
    image: frame,
    backdrop: "green",
    alt: "Close-up of B!FF smiling with eyes closed, framing the face with both hands, silver nail polish, against a green backdrop, wearing a dark green jersey.",
  },
  {
    id: "offering",
    title: "Blue backdrop, offering the red phone",
    file: "04-blue-red-phone-offering.jpg",
    image: offering,
    backdrop: "blue",
    alt: "B!FF smiling and holding a bright red lip-shaped telephone toward the camera, wearing a leopard-print fuzzy hat and a red lace sleeve against a blue backdrop.",
  },
  {
    id: "listening",
    title: "Blue backdrop, on the red phone",
    file: "05-blue-red-phone-listening.jpg",
    image: listening,
    backdrop: "blue",
    alt: "B!FF lying on a blue backdrop in a leopard-print fuzzy hat, holding a red telephone receiver to one ear, with the red lip-shaped phone base in front.",
  },
  {
    id: "coat",
    title: "Red backdrop, leopard coat",
    file: "06-red-leopard-coat-full.jpg",
    image: coat,
    backdrop: "red",
    alt: "B!FF standing against a red backdrop in a leopard-print coat, black sunglasses, and black boots, with hair blowing to one side.",
  },
  {
    id: "sunglasses",
    title: "Red backdrop, sunglasses close-up",
    file: "07-red-leopard-sunglasses-closeup.jpg",
    image: sunglasses,
    backdrop: "red",
    alt: "Close-up of B!FF against a red backdrop, lifting black sunglasses with one hand, wearing a leopard-print coat and red bracelets.",
  },
  {
    id: "boots",
    title: "Red backdrop, low angle, boots",
    file: "08-red-leopard-low-angle-boots.jpg",
    image: boots,
    backdrop: "red",
    alt: "B!FF photographed from a low angle against a red backdrop, hands in the hair, wearing a leopard-print jacket and black sunglasses, with black boots large in the foreground.",
  },
  {
    id: "gnr",
    title: "Blue backdrop, red hat",
    file: "11-blue-red-hat-gnr-tee.jpg",
    image: gnr,
    backdrop: "blue",
    alt: "B!FF smiling with both hands on a red fuzzy bucket hat, wearing a black graphic t-shirt and red lace sleeves against a blue backdrop.",
  },
];

export function photoById(id: string): PressPhoto {
  const photo = pressPhotos.find((item) => item.id === id);
  if (!photo) throw new Error(`Missing photo ${id}`);
  return photo;
}

export function downloadPath(photo: PressPhoto): string {
  return `/press/${photo.file}`;
}
