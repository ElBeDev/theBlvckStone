import { CAPS, fit, longestWord, type DisplaySize } from "./fit";

// A condensed display line sized to its column. The wrapper is the size
// container (.cq), so the same line fits whole in a full row or a half.
export function Display({
  text,
  as: Tag = "h2",
  size = "lg",
  depth = 0,
  className = "",
  wrapClassName = "",
  measure,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  size?: DisplaySize;
  depth?: 0 | 1 | 2 | 3;
  className?: string;
  wrapClassName?: string;
  /** Line length in ch; never narrower than the longest word needs. */
  measure?: number;
}) {
  // Condensed capitals run wider than the ch unit (the width of "0"), so a
  // word of n letters needs about 1.2n ch to sit whole on one line.
  const style = measure ? { ...fit(text), maxWidth: `${Math.max(measure, Math.ceil(longestWord(text) * 1.2))}ch` } : fit(text);
  return (
    <div className={`cq w-full ${wrapClassName}`}>
      <Tag data-depth={depth} style={style} className={`v-display fit ${CAPS[size]} ${className}`}>
        {text}
      </Tag>
    </div>
  );
}
