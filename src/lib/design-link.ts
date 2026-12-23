import { type PlateConfig, defaultConfig, plateText } from "./plates";
import { site } from "./site";

// A link that opens the builder on exactly this plate (read by DesignFromLink).
// Only what differs from a new plate goes in it, so it stays short.
export function designLink(c: PlateConfig) {
  const q = new URLSearchParams();
  const text = plateText(c);
  if (text) q.set("reg", text);
  if (c.type === "show") q.set("type", "show");
  if (c.type === "show" && c.font) q.set("font", c.font);
  for (const k of ["style", "size", "which", "material", "badge", "border", "fixing"] as const)
    if (c[k] !== defaultConfig[k] || (k === "which" && c.type === "show")) q.set(k, c[k]);
  return `${site.url}/design${q.size ? `?${q}` : ""}`;
}
