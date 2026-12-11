"use client";

import Image from "next/image";
import { useState } from "react";

export type Pillar = { title: string; text: string };

// A full-bleed photo with the section's title at the centre and three
// pillars as tabs along the bottom. The active tab fills its line in 6 s and
// hands over to the next; pointing at the row pauses it.
export function PillarTabs({ image, header, items }: { image: string; header: React.ReactNode; items: Pillar[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <section className="relative isolate overflow-hidden">
      <div className="wash wash-dim absolute inset-0 -z-10" aria-hidden="true">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="mx-auto flex min-h-svh max-w-7xl flex-col justify-between px-5 pb-12 pt-28 md:px-8 md:pb-16 md:pt-36">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">{header}</div>

        <div
          role="tablist"
          className="mt-20 grid gap-6 md:grid-cols-3 md:gap-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {items.map((item, i) => {
            const on = i === active;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group text-left"
              >
                <span data-depth={on ? 0 : 2} className="v-title block text-2xl md:text-[1.75rem]">
                  {item.title}
                </span>
                <span
                  className={`v-body grid text-base text-ink-1 transition-[grid-template-rows,opacity,margin] duration-500 ease-out-expo ${
                    on ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <span className="overflow-hidden">{item.text}</span>
                </span>
                <span className="mt-5 block h-px bg-rule" aria-hidden="true">
                  {on && (
                    <span
                      key={`${active}`}
                      onAnimationEnd={() => setActive((active + 1) % items.length)}
                      style={{
                        animationName: "tab-progress",
                        animationDuration: "6s",
                        animationTimingFunction: "linear",
                        animationFillMode: "forwards",
                        animationPlayState: paused ? "paused" : "running",
                      }}
                      className="block h-px origin-left bg-accent motion-reduce:!scale-x-100"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
