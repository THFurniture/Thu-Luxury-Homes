import { imageSizes } from "./image-sizes";

export function imageAttributes(src: string | undefined, sizes = "100vw") {
  if (!src?.startsWith("/") || src.startsWith("//")) return {};
  const url = new URL(src, "https://image.local");
  const [width, height, ...variants] = imageSizes[decodeURI(url.pathname)] ?? [];
  if (!width || !height) return {};

  const srcSet = variants.map((variant) =>
    url.pathname.replace(/\.([^.]+)$/, "-" + variant + "w.$1") + " " + variant + "w",
  );
  if (srcSet.length) srcSet.push(url.pathname + " " + width + "w");

  return {
    width,
    height,
    decoding: "async" as const,
    ...(srcSet.length ? { srcSet: srcSet.join(", "), sizes } : {}),
  };
}
