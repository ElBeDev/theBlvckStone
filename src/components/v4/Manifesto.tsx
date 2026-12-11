"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { CAPS, fit } from "./fit";

// A sentence that lights up word by word while the section is pinned. The
// bar under it shows how far the reading has gone. With reduced motion the
// section is not pinned and the sentence is fully lit.
function Word({ word, index, total, progress }: { word: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = 0.08 + (index / total) * 0.72;
  const opacity = useTransform(progress, [start, start + 0.72 / total + 0.04], [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="motion-reduce:!opacity-100">
      {word}{" "}
    </motion.span>
  );
}

export function Manifesto({ kicker, text }: { kicker: React.ReactNode; text: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);
  const words = text.split(/\s+/);

  return (
    <section ref={ref} className="relative h-[220vh] md:h-[280vh] motion-reduce:!h-auto">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center px-5 md:px-8 motion-reduce:static motion-reduce:py-32">
        <div className="mb-8">{kicker}</div>
        <div className="cq w-full max-w-5xl">
          <p style={fit(text)} className={`v-display fit mx-auto max-w-[20ch] text-center ${CAPS.md}`}>
            {words.map((word, i) => (
              <Word key={`${word}-${i}`} word={word} index={i} total={words.length} progress={scrollYProgress} />
            ))}
          </p>
        </div>
        <div className="absolute bottom-[8vh] h-px w-40 bg-rule motion-reduce:hidden" aria-hidden="true">
          <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-accent" />
        </div>
      </div>
    </section>
  );
}
