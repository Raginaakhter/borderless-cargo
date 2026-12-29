import type { Metadata } from "next";
import { images } from "@/data/images";
import { site } from "@/data/site";

const ogImage = {
  url: `${images.planeBelow.src}?auto=format&fit=crop&crop=entropy&w=1200&h=630&q=75`,
  width: 1200,
  height: 630,
  alt: images.planeBelow.alt,
};

export function pageMeta({ title, description, path, index = true }: { title: string; description: string; path: string; index?: boolean }): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, locale: "en_AU", type: "website", images: [ogImage] },
    twitter: { card: "summary_large_image", title: full, description, images: [ogImage.url] },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
