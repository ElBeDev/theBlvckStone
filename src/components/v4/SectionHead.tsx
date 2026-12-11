import { Display } from "./Display";
import { Kicker } from "./Kicker";
import type { DisplaySize } from "./fit";

// Kicker, display title and an optional lead: the opening of every section.
export function SectionHead({
  kicker,
  title,
  text,
  size = "lg",
  as = "h2",
  align = "left",
  className = "",
  children,
}: {
  kicker?: string;
  title: string;
  text?: string;
  size?: DisplaySize;
  as?: "h1" | "h2";
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "flex flex-col items-center text-center" : ""} ${className}`}>
      {kicker && <Kicker className="mb-6">{kicker}</Kicker>}
      <Display text={title} as={as} size={size} measure={18} className={center ? "mx-auto" : ""} />
      {text && (
        <p className={`v-body mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-1 md:text-xl ${center ? "mx-auto" : ""}`}>{text}</p>
      )}
      {children}
    </div>
  );
}
