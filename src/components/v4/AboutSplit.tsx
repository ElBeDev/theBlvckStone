import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Button } from "./Button";
import { Display } from "./Display";
import { Kicker } from "./Kicker";

// Who we are: the title at the left, the lead, a sentence and the signed
// commitments as mono bullets at the right.
export function AboutSplit({
  kicker,
  title,
  lead,
  text,
  bullets,
  cta,
  href,
}: {
  kicker: string;
  title: string;
  lead: string;
  text: string;
  bullets: string[];
  cta?: string;
  href?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Kicker className="mb-6">{kicker}</Kicker>
          <Display text={title} size="lg" />
        </div>
        <div className="lg:col-span-7">
          <p className="v-title text-2xl leading-tight md:text-[2rem]">{lead}</p>
          <p className="v-body mt-6 max-w-[56ch] text-lg text-ink-1">{text}</p>
          <ul className="mt-10 space-y-4 border-t border-rule pt-8">
            {bullets.map((b) => (
              <li key={b} className="v-mono flex items-start gap-3 text-ink-0">
                <ArrowUpRight size={14} weight="bold" className="mt-[0.2rem] shrink-0 text-accent" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
          {cta && href && (
            <div className="mt-10">
              <Button href={href} label={cta} variant="ghost" size="md" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
