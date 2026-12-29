type LoaderArgs = { src: string; width: number; quality?: number };

/** Asks the photo's own CDN for the right size, so no image server is needed. */
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.includes("images.unsplash.com")) {
    return `${src}?auto=format&fit=max&w=${width}&q=${quality ?? 72}`;
  }
  if (src.includes("images.pexels.com")) {
    return `${src}?auto=compress&cs=tinysrgb&fit=max&w=${width}`;
  }
  return src;
}
