import type { ImageMetadata } from "astro";
import crouch from "../assets/press/blue-crouch-leopard-hat-lips-phone.jpg";
import gnr from "../assets/press/blue-red-fuzzy-hat-gnr-tee.jpg";
import jersey from "../assets/press/green-jersey-sitting-laughing.jpg";
import leopard from "../assets/press/red-leopard-jacket-sunglasses.jpg";
import headphones from "../assets/press/yellow-headphones-hair-flying.jpg";
import beret from "../assets/press/yellow-lying-teal-beret.jpg";

/** One site-wide credit. Do not repeat it as a caption on each photo. */
export const photoCredit = "Photos by Dawson Bourdette";

export const pressZipPath = "/press/biff-press-photos-web.zip";

export interface PressPhoto {
  id: string;
  title: string;
  file: string;
  image: ImageMetadata;
  alt: string;
}

export const pressPhotos: PressPhoto[] = [
  {
    id: "beret",
    title: "Orange backdrop, teal beret",
    file: "yellow-lying-teal-beret.jpg",
    image: beret,
    alt: "B!FF reclining on an orange studio floor, wearing a teal beret, narrow sunglasses, a green striped knit polo, dark green pants, and black shoes.",
  },
  {
    id: "headphones",
    title: "Yellow backdrop, headphones",
    file: "yellow-headphones-hair-flying.jpg",
    image: headphones,
    alt: "B!FF laughing with eyes squeezed shut and hair flying, both hands on green over-ear headphones, wearing a blue and green striped polo against a yellow backdrop.",
  },
  {
    id: "jersey",
    title: "Green backdrop, jersey",
    file: "green-jersey-sitting-laughing.jpg",
    image: jersey,
    alt: "B!FF sitting on a green studio floor and laughing, wearing a dark green jersey with a leopard-print sleeve and white sneakers.",
  },
  {
    id: "leopard",
    title: "Red backdrop, leopard jacket",
    file: "red-leopard-jacket-sunglasses.jpg",
    image: leopard,
    alt: "B!FF standing against a red backdrop in a leopard-print jacket and black sunglasses, hair blowing to one side.",
  },
  {
    id: "crouch",
    title: "Blue backdrop, leopard hat and lip phone",
    file: "blue-crouch-leopard-hat-lips-phone.jpg",
    image: crouch,
    alt: "B!FF crouching on a blue backdrop in a leopard-print fuzzy hat and red lace sleeves, with a red lip-shaped telephone on the floor.",
  },
  {
    id: "gnr",
    title: "Blue backdrop, red fuzzy hat",
    file: "blue-red-fuzzy-hat-gnr-tee.jpg",
    image: gnr,
    alt: "B!FF smiling with both hands on a red fuzzy hat, wearing a black graphic t-shirt and red lace sleeves against a blue backdrop.",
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
