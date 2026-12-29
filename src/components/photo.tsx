import Image from "next/image";
import type { Photo as PhotoData } from "@/data/images";

type Props = { photo: PhotoData; sizes: string; className?: string; preload?: boolean; decorative?: boolean };

/** Fills its nearest positioned parent. */
export function Photo({ photo, sizes, className = "", preload = false, decorative = false }: Props) {
  return (
    <Image
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      fill
      sizes={sizes}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      className={`object-cover ${photo.flip ? "-scale-x-100" : ""} ${className}`}
      style={{ objectPosition: photo.position }}
    />
  );
}
