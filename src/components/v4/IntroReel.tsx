"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

// The opening: five photos in a row, small, over the black ground. As the
// visitor scrolls, the centre one opens to fill the screen and the side ones
// slide out, and the title comes forward over it. Under 768px and with
// reduced motion the hero is simply open from the start (the !important
// utilities override the inline motion styles).
const SIDE_SLOTS = [
  { left: "3vw", out: -18 },
  { left: "21vw", out: -10 },
  { left: "66vw", out: 10 },
  { left: "84vw", out: 18 },
];

const STILL = "max-md:!transform-none motion-reduce:!transform-none";

function Side({ src, slot, progress }: { src: string; slot: (typeof SIDE_SLOTS)[number]; progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 0.5], ["0vw", `${slot.out}vw`]);
  const opacity = useTransform(progress, [0, 0.35], [1, 0]);
  return (
    <motion.div
      style={{ left: slot.left, x, opacity }}
      className="wash absolute top-[33%] hidden aspect-[4/3] w-[13vw] md:block motion-reduce:!hidden"
      aria-hidden="true"
    >
      <Image src={src} alt="" fill sizes="14vw" className="object-cover" />
    </motion.div>
  );
}

export function IntroReel({ images, children }: { images: string[]; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const clipPath = useTransform(scrollYProgress, [0, 0.55], ["inset(33% 41% 41% 41%)", "inset(0% 0% 0% 0%)"]);
  const shade = useTransform(scrollYProgress, [0.15, 0.55], [0, 1]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [0.5, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.5], ["34vh", "0vh"]);
  const [center, ...rest] = [images[2], images[0], images[1], images[3], images[4]];

  return (
    <section ref={ref} className="relative md:h-[230vh] motion-reduce:!h-auto">
      <div className="relative h-svh min-h-[38rem] overflow-hidden md:sticky md:top-0">
        {rest.map((src, i) => (
          <Side key={src} src={src} slot={SIDE_SLOTS[i]} progress={scrollYProgress} />
        ))}

        <motion.div
          style={{ clipPath }}
          className="wash absolute inset-0 max-md:![clip-path:none] motion-reduce:![clip-path:none]"
          aria-hidden="true"
        >
          <Image src={center} alt="" fill priority sizes="100vw" className="object-cover" />
          <motion.div
            style={{ opacity: shade }}
            className="absolute inset-0 z-[2] bg-[linear-gradient(180deg,rgb(11_15_16/0.55)_0%,rgb(11_15_16/0.2)_40%,rgb(11_15_16/0.75)_80%,var(--ground)_100%)] max-md:!opacity-100 motion-reduce:!opacity-100"
          />
        </motion.div>

        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className={`absolute inset-x-0 bottom-0 z-10 max-md:!opacity-100 motion-reduce:!opacity-100 ${STILL}`}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
