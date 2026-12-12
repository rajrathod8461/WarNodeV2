export const COUNTRY_FLAG_CDN =
  "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg";

const LOCAL_FLAGS = new Set(["ae", "de", "eu", "in", "sg", "us"]);

/** Local SVG flags for bundled regions; jsDelivr CDN fallback for others */
export function countryFlagUrl(code: string): string {
  const normalized = code.trim().toLowerCase();
  if (normalized.startsWith("http")) {
    return normalized;
  }
  if (LOCAL_FLAGS.has(normalized)) {
    return `/flags/${normalized}.svg`;
  }
  return `${COUNTRY_FLAG_CDN}/${normalized}.svg`;
}
