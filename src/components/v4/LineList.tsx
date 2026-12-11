"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import { fit } from "./fit";

export type LineItem = {
  number: string;
  word: string;
  title: string;
  text: string;
  href: string;
  image: string;
  meta?: string;
};

// The lines as rows: number, a big condensed word, the title and sentence.
// Pointing at a row brings its photo up behind the whole list.
export function LineList({ items, cta }: { items: LineItem[]; cta: string }) {
  const [hover, setHover] = useState<number | null>(null);
  // Every word takes the size of the longest one, so the column reads even.
  const longest = items.reduce((a, b) => (b.word.length > a.length ? b.word : a), "");

  return (
    <div className="relative isolate">
      <div className="pointer-events-none absolute inset-0 -z-10 hidden lg:block" aria-hidden="true">
        {items.map((item, i) => (
          <div
            key={item.href + item.image}
            className={`wash wash-dim absolute inset-0 transition-opacity duration-700 ease-out-expo ${hover === i ? "opacity-60" : "opacity-0"}`}
          >
            <Image src={item.image} alt="" fill sizes="100vw" className="object-cover" />
          </div>
        ))}
      </div>
      <ul className="mx-auto max-w-7xl border-t border-rule px-5 md:px-8" onMouseLeave={() => setHover(null)}>
        {items.map((item, i) => (
          <li key={item.href + item.word} className="border-b border-rule">
            <Link
              href={item.href}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-3 py-7 md:gap-x-8 md:py-9 lg:grid-cols-[4rem_minmax(0,5fr)_minmax(0,6fr)_auto]"
            >
              <span className="v-mono text-ink-2">{item.number}</span>
              <span className="cq block min-w-0">
                <span
                  data-depth={hover === null || hover === i ? 0 : 2}
                  style={fit(longest)}
                  className="v-display fit block whitespace-nowrap [--cap:2.75rem] sm:[--cap:3.75rem] md:[--cap:4.5rem] lg:[--cap:5.5rem]"
                >
                  {item.word}
                </span>
              </span>
              <span className="col-span-3 col-start-1 sm:col-start-2 lg:col-span-1 lg:col-start-3">
                <span className="v-title block text-lg md:text-xl">{item.title}</span>
                <span className="v-body mt-2 block max-w-[52ch] text-base text-ink-1">{item.text}</span>
                {item.meta && <span className="v-mono mt-3 block text-ink-2">{item.meta}</span>}
              </span>
              <span className="col-start-3 row-start-1 flex h-12 w-12 items-center justify-center border border-rule transition-colors duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-petrol lg:col-start-4">
                <ArrowUpRight size={20} weight="bold" aria-label={cta} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
