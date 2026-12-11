"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type StepItem = { title: string; text: string; image: string };

// The engagement as steps. On wide screens the photo holds still at the right
// and changes as each step reaches the middle of the screen; the step being
// read is bright, the others recede. On small screens each step carries its
// own photo.
export function StickySteps({ items, label }: { items: StepItem[]; label: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid gap-12 md:grid-cols-12 md:gap-10">
      <ol className="md:col-span-6 lg:col-span-5">
        {items.map((item, i) => (
          <li
            key={item.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
            className="flex flex-col justify-center py-10 md:min-h-[70vh] md:py-0"
          >
            <p className="v-mono text-accent">
              {label} {String(i + 1).padStart(2, "0")}
            </p>
            <h3 data-depth={i === active ? 0 : 2} className="v-title mt-4 text-[2rem] md:text-[2.125rem] lg:text-[2.5rem] xl:text-5xl max-md:!text-ink-0">
              {item.title}
            </h3>
            <p className={`v-body mt-5 max-w-[46ch] text-lg transition-colors duration-500 ${i === active ? "text-ink-1" : "text-ink-2"} max-md:!text-ink-1`}>
              {item.text}
            </p>
            <div className="wash relative mt-8 aspect-[4/3] md:hidden">
              <Image src={item.image} alt="" fill sizes="100vw" className="object-cover" />
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden md:col-span-6 md:block lg:col-span-6 lg:col-start-7">
        <div className="sticky top-[15vh] h-[70vh]">
          {items.map((item, i) => (
            <div
              key={item.image}
              className={`wash absolute inset-0 transition-opacity duration-700 ease-out-expo ${i === active ? "opacity-100" : "opacity-0"}`}
              aria-hidden="true"
            >
              <Image src={item.image} alt="" fill sizes="50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
