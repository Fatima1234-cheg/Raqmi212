export type ImageSize =
  | "square_hd"
  | "square"
  | "portrait_4_3"
  | "portrait_16_9"
  | "landscape_4_3"
  | "landscape_16_9";

/**
 * Builds a replaceable placeholder image URL.
 *
 * Every visual on the website goes through this helper, so swapping in real
 * work later only means replacing the returned string with a local path,
 * e.g. `image: "/work/aya-coffeeshop/cover.jpg"`.
 */
export function img(prompt: string, size: ImageSize = "landscape_4_3") {
  return `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt
  )}&image_size=${size}`;
}
