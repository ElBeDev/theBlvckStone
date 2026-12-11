import { ArrowUpRight } from "@phosphor-icons/react/ssr";

// The mono label above a section title: a turquoise arrow, then the topic.
export function Kicker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`v-mono flex items-center gap-2.5 text-ink-1 ${className}`}>
      <ArrowUpRight size={14} weight="bold" className="shrink-0 text-accent" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
