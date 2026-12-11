"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import { ICONS } from "./icons";

export type AccordionItem = {
  title: string;
  text: string;
  icon?: string;
  tags?: string[];
  image?: string;
};

// Rows between hairlines; one open at a time. When the items carry photos,
// the open one shows beside the list on wide screens.
export function Accordion({
  items,
  header,
  tagsLabel,
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  header?: React.ReactNode;
  tagsLabel?: string;
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();
  const withImages = items.some((item) => item.image);
  const shown = open ?? 0;

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        {header}
        {withImages && (
          <div className="relative mt-12 hidden aspect-[4/5] lg:block">
            {items.map((item, i) =>
              item.image ? (
                <div
                  key={item.image + i}
                  className={`wash absolute inset-0 transition-opacity duration-700 ease-out-expo ${i === shown ? "opacity-100" : "opacity-0"}`}
                  aria-hidden="true"
                >
                  <Image src={item.image} alt="" fill sizes="40vw" className="object-cover" />
                </div>
              ) : null,
            )}
          </div>
        )}
      </div>
      <ul className="border-t border-rule lg:col-span-7">
        {items.map((item, i) => {
          const on = open === i;
          const Icon = item.icon ? ICONS[item.icon] : null;
          return (
            <li key={item.title} className="border-b border-rule">
              <h3>
                <button
                  type="button"
                  id={`${id}-h${i}`}
                  aria-expanded={on}
                  aria-controls={`${id}-p${i}`}
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full items-center gap-5 py-6 text-left md:py-7"
                >
                  {Icon && (
                    <Icon size={26} weight="fill" className={`shrink-0 transition-colors duration-300 ${on ? "text-accent" : "text-ink-2"}`} aria-hidden="true" />
                  )}
                  <span data-depth={on ? 0 : 1} className="v-title flex-1 text-xl md:text-2xl">
                    {item.title}
                  </span>
                  {on ? <Minus size={20} weight="bold" className="shrink-0" /> : <Plus size={20} weight="bold" className="shrink-0 text-ink-2" />}
                </button>
              </h3>
              <div
                id={`${id}-p${i}`}
                role="region"
                aria-labelledby={`${id}-h${i}`}
                className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <div className={`pb-8 ${Icon ? "md:pl-[3.1rem]" : ""}`}>
                    <p className="v-body max-w-[60ch] text-base text-ink-1 md:text-lg">{item.text}</p>
                    {item.tags && item.tags.length > 0 && (
                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        {tagsLabel && <span className="v-mono mr-2 text-ink-2">{tagsLabel}</span>}
                        {item.tags.map((tag) => (
                          <span key={tag} className="v-mono border border-rule px-3 py-1.5 text-ink-1">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
