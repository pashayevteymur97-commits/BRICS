import { imageData } from "@/data/images.generated";

// Neutral warm tone shown if an image has no generated preview yet.
const fallbackBlur =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjMiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjMiIGZpbGw9IiNlNGRkZDIiLz48L3N2Zz4=";

/** Width, height and blur preview for an image in /public. */
export function imageProps(src: string) {
  const data = imageData[src];
  return {
    src,
    width: data?.width ?? 1600,
    height: data?.height ?? 1100,
    placeholder: "blur" as const,
    blurDataURL: data?.blurDataURL ?? fallbackBlur,
  };
}
