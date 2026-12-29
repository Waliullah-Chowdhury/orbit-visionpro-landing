import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const text =
  "A spatial computer that dissolves the edge of the screen. Your apps, your memories and your people — placed in the world around you, with a precision your eyes can't tell from real.";

function Word({ w, range, p }: { w: string; range: [number, number]; p: MotionValue<number> }) {
  const opacity = useTransform(p, range, [0.12, 1]);
  const y = useTransform(p, range, [8, 0]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block mr-[0.28em]">
      {w}
    </motion.span>
  );
}

export default function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");

  return (
    <section ref={ref} className="bg-white px-6 md:px-12 py-28 md:py-44">
      <div className="mx-auto max-w-6xl">
        <p className="mb-10 text-xs tracking-[0.4em] uppercase text-neutral-400 flex items-center gap-3">
          <span className="h-px w-10 bg-neutral-300" /> The vision
        </p>
        <p className="text-[clamp(1.9rem,4.6vw,4rem)] font-semibold leading-[1.12] tracking-[-0.03em]">
          {words.map((w, i) => (
            <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]} />
          ))}
        </p>
      </div>
    </section>
  );
}
