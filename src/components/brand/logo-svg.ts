import {
  BOX_HORIZONTAL,
  BOX_ICON,
  BOX_LOCKUP,
  LOGO_BOTTOM,
  LOGO_REG,
  LOGO_TEXT,
  LOGO_TOP,
  TEXT_BESIDE,
} from "./logo-paths";

export type LogoVariant = "horizontal" | "lockup" | "icon";

/** Colours for the upper triangle, the lower triangle, and the wordmark with ®. */
export type LogoColors = { top: string; bottom: string; text: string };

// Official artwork colours (Paleta de Colores.ai / Logo The Blvck Stone.ai).
export const BRAND = {
  turquoise: "#2fb5af",
  teal: "#0b7176",
  petrol: "#052e33",
  black: "#1a1b1b",
  grayLight: "#e6e6e7",
  gray: "#b4b4b4",
  stroke: "#333333",
} as const;

// On the site's dark ground: turquoise above (as in the official Logo 9),
// ivory below and for the name, so neither triangle disappears into black.
export const ON_DARK: LogoColors = { top: BRAND.turquoise, bottom: "#f5f8f7", text: "#f5f8f7" };
// On light grounds: the colours of the master artwork.
export const ON_LIGHT: LogoColors = { top: BRAND.teal, bottom: BRAND.stroke, text: BRAND.black };

export function logoViewBox(variant: LogoVariant) {
  const box = variant === "horizontal" ? BOX_HORIZONTAL : variant === "icon" ? BOX_ICON : BOX_LOCKUP;
  return box.join(" ");
}

/** The inner SVG markup for a variant, coloured. */
export function logoMarkup(variant: LogoVariant, colors: LogoColors, registered = true) {
  // Colours are written into each path (not left as currentColor) so the
  // markup also works as a standalone file in design tools and email.
  const g = (color: string, body: string, transform = "") =>
    `<g${transform ? ` transform="${transform}"` : ""}>${body.replaceAll("currentColor", color)}</g>`;
  const parts = [g(colors.top, LOGO_TOP), g(colors.bottom, LOGO_BOTTOM)];
  if (variant !== "icon" && registered) parts.push(g(colors.text, LOGO_REG));
  if (variant === "lockup") parts.push(g(colors.text, LOGO_TEXT));
  if (variant === "horizontal") parts.push(g(colors.text, LOGO_TEXT, TEXT_BESIDE));
  return parts.join("");
}

/** A standalone SVG document (for files, OG images and email). */
export function logoSvg(variant: LogoVariant, colors: LogoColors, registered = true) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logoViewBox(variant)}">${logoMarkup(variant, colors, registered)}</svg>`;
}
