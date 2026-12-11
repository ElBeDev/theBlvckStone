import type { CSSProperties } from "react";

// Display caps per breakpoint (docs/DISENO_V4.md §4). The .fit rule in
// globals.css shrinks below the cap only when the longest word would not fit
// whole in its column.
export const CAPS = {
  hero: "[--cap:3rem] sm:[--cap:4.25rem] md:[--cap:5.25rem] lg:[--cap:6.75rem] xl:[--cap:8rem]",
  xl: "[--cap:3rem] sm:[--cap:4rem] md:[--cap:5rem] lg:[--cap:6.5rem] xl:[--cap:7.5rem]",
  lg: "[--cap:2.5rem] sm:[--cap:3.25rem] md:[--cap:4rem] lg:[--cap:5rem] xl:[--cap:5.5rem]",
  md: "[--cap:2.125rem] sm:[--cap:2.5rem] md:[--cap:3rem] lg:[--cap:3.5rem] xl:[--cap:4rem]",
  sm: "[--cap:1.75rem] sm:[--cap:2rem] md:[--cap:2.25rem] lg:[--cap:2.5rem]",
} as const;

export type DisplaySize = keyof typeof CAPS;

// The letter count of the longest word, handed to .fit as --fit.
export function longestWord(text: string) {
  return Math.max(1, ...text.split(/\s+/).map((word) => word.replace(/[.,;:¿?¡!]/g, "").length));
}

export function fit(text: string): CSSProperties {
  return { "--fit": longestWord(text) } as CSSProperties;
}
