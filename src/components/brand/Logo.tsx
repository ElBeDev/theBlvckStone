import { logoMarkup, logoViewBox, ON_DARK, type LogoColors, type LogoVariant } from "./logo-svg";

// The official mark, from the client's artwork. `horizontal` (mark + name
// beside it) for the header and small places; `lockup` (name under the upper
// triangle, as designed) where there is room; `icon` (triangles only) for
// tiny sizes and backgrounds. Paths are verbatim from the .ai file.
export function Logo({
  variant = "horizontal",
  colors = ON_DARK,
  registered = true,
  title = "The Blvck Stone",
  className = "",
}: {
  variant?: LogoVariant;
  colors?: LogoColors;
  registered?: boolean;
  title?: string | null;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={logoViewBox(variant)}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title ?? undefined}
      aria-hidden={title ? undefined : true}
      dangerouslySetInnerHTML={{ __html: logoMarkup(variant, colors, registered) }}
    />
  );
}
