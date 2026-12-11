"use client";

import { useRef } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { ICONS } from "./icons";

export type Pain = { icon: string; title: string; text: string };

// Cards on a horizontal rail: native scroll and snap, buttons for mouse and
// keyboard. The rail starts at the content column and runs off the right edge.
export function PainRail({
  items,
  header,
  footer,
  prevLabel,
  nextLabel,
}: {
  items: Pain[];
  header: React.ReactNode;
  footer?: React.ReactNode;
  prevLabel: string;
  nextLabel: string;
}) {
  const rail = useRef<HTMLUListElement>(null);
  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const width = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * width, behavior: "smooth" });
  };

  return (
    <section className="py-24 md:py-36">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:px-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">{header}</div>
        <div className="flex gap-2">
          <button type="button" onClick={() => step(-1)} aria-label={prevLabel} className="flex h-12 w-12 items-center justify-center border border-rule text-ink-1 transition-colors hover:border-ink-0 hover:text-ink-0">
            <CaretLeft size={20} weight="bold" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={nextLabel} className="flex h-12 w-12 items-center justify-center border border-rule text-ink-1 transition-colors hover:border-ink-0 hover:text-ink-0">
            <CaretRight size={20} weight="bold" />
          </button>
        </div>
      </div>

      <ul
        ref={rail}
        className="rail mt-14 flex gap-4 overflow-x-auto pb-2 pl-5 pr-5 scroll-pl-5 md:pl-8 md:scroll-pl-8 xl:pl-[calc((100vw-80rem)/2+2rem)] xl:scroll-pl-[calc((100vw-80rem)/2+2rem)]"
      >
        {items.map((item, i) => {
          const Icon = ICONS[item.icon];
          return (
            <li
              key={item.title}
              className="group flex min-h-[22rem] w-[82vw] shrink-0 flex-col justify-between border border-rule p-7 transition-colors duration-300 hover:bg-panel sm:w-[22rem] md:p-9"
            >
              <div className="flex items-start justify-between">
                {Icon && <Icon size={36} weight="fill" className="text-ink-0 transition-colors duration-300 group-hover:text-accent" aria-hidden="true" />}
                <span className="v-mono text-ink-2">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <h3 className="v-title text-[1.75rem] md:text-3xl">{item.title}</h3>
                <p className="v-body mt-4 text-base text-ink-1 md:text-[1.0625rem]">{item.text}</p>
              </div>
            </li>
          );
        })}
        <li aria-hidden="true" className="w-px shrink-0" />
      </ul>

      {footer && <div className="mx-auto mt-14 max-w-7xl px-5 md:px-8">{footer}</div>}
    </section>
  );
}
