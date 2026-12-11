"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export type HeroSlide = { image: string; label: string };

// The opening screen: full bleed from the first second. Strong photos take
// turns with a slow push-in, the title sits at the lower left, and a bar
// along the foot names each photo's subject and fills while it is shown.
// Scrolling away drifts the photo down and fades the title. With reduced
// motion there is no rotation, no push-in and no drift.
const SHOW_MS = 7000;

export function HeroSlides({ slides, children }: { slides: HeroSlide[]; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const fade = useTransform(scrollYProgress, [0, 0.55], [1, reduce ? 1 : 0]);
  const lift = useTransform(scrollYProgress, [0, 0.55], ["0px", reduce ? "0px" : "-48px"]);
  const next = () => setActive((i) => (i + 1) % slides.length);

  return (
    <section ref={ref} className="relative isolate h-svh min-h-[40rem] overflow-hidden" aria-roledescription="carousel">
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10" aria-hidden="true">
        {slides.map((slide, i) => {
          const on = i === active;
          return (
            <div
              key={slide.image}
              className={`hero-photo absolute inset-0 transition-opacity duration-[1400ms] ease-out ${on ? "opacity-100" : "opacity-0"}`}
            >
              <Image
                src={slide.image}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className={`object-cover ${
                  on
                    ? "scale-100 transition-transform duration-[8000ms] ease-out"
                    : "scale-[1.1] transition-transform delay-[1400ms] duration-0"
                } motion-reduce:!scale-100`}
              />
            </div>
          );
        })}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(26_27_27/0.78)_0%,rgb(26_27_27/0.35)_55%,rgb(26_27_27/0.15)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_27_27/0.55)_0%,transparent_28%,transparent_55%,rgb(26_27_27/0.85)_88%,var(--ground)_100%)]" />
      </motion.div>

      <motion.div style={{ opacity: fade, y: lift }} className="mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-32 md:px-8 md:pb-36">
        {children}
      </motion.div>

      <div
        className="absolute inset-x-0 bottom-0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <ol className="mx-auto grid max-w-7xl grid-cols-4 gap-3 px-5 pb-7 md:gap-6 md:px-8 md:pb-9">
          {slides.map((slide, i) => {
            const on = i === active;
            return (
              <li key={slide.image}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={on}
                  aria-label={slide.label}
                  className="group block w-full pt-3 text-left"
                >
                  <span className="block h-px bg-ink-3" aria-hidden="true">
                    {on && (
                      <span
                        key={active}
                        onAnimationEnd={next}
                        style={{
                          animationName: reduce ? "none" : "tab-progress",
                          animationDuration: `${SHOW_MS}ms`,
                          animationTimingFunction: "linear",
                          animationFillMode: "forwards",
                          animationPlayState: paused ? "paused" : "running",
                        }}
                        className={`block h-px origin-left bg-accent ${reduce ? "scale-x-100" : ""}`}
                      />
                    )}
                  </span>
                  <span className="mt-3 flex items-baseline gap-3">
                    <span className={`v-mono ${on ? "text-accent" : "text-ink-2"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={`v-mono hidden transition-colors lg:inline ${on ? "text-ink-0" : "text-ink-2 group-hover:text-ink-1"}`}>
                      {slide.label}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
