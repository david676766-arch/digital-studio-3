import type { StaticImageData } from "next/image";
import { photos, type PhotoKey } from "@/config/site";

/** Locally stored, statically imported photo (includes width, height and a blur placeholder). */
export function photoSrc(key: PhotoKey): StaticImageData {
  return photos[key].img;
}
