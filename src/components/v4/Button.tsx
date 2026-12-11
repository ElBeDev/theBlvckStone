import { ArrowRight } from "@phosphor-icons/react/ssr";
import { Link } from "@/i18n/navigation";

const BASE =
  "inline-flex items-center gap-3 whitespace-nowrap font-extrabold uppercase [font-variation-settings:'wdth'_75] transition-[transform,background-color,color] duration-300 hover:-translate-y-0.5 active:translate-y-0";

const VARIANTS = {
  solid: "bg-signal text-petrol hover:bg-ivory",
  ghost: "border border-ink-3 text-ink-0 hover:border-ink-0",
} as const;

const SIZES = {
  md: "px-5 py-3 text-[0.9375rem] tracking-[0.02em]",
  lg: "px-7 py-4 text-base tracking-[0.02em] md:text-lg",
} as const;

export function buttonClass(variant: keyof typeof VARIANTS = "solid", size: keyof typeof SIZES = "lg") {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]}`;
}

// The one action per view is amber; a secondary path is outlined.
export function Button({
  href = "/contacto",
  label,
  variant = "solid",
  size = "lg",
  className = "",
}: {
  href?: string;
  label: string;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <Link href={href} className={`${buttonClass(variant, size)} ${className}`}>
      {label}
      <ArrowRight size={size === "lg" ? 20 : 16} weight="bold" aria-hidden="true" />
    </Link>
  );
}
