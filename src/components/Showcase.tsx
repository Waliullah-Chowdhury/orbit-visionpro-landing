import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  { n: "01", title: "Micro-OLED, 23M pixels", body: "More pixels than a 4K TV for each eye. Text is crisp, colour is true." },
  { n: "02", title: "Eye, hand & voice", body: "Look to select. Pinch to act. No controllers — just you." },
  { n: "03", title: "R2 spatial chip", body: "Twelve milliseconds from world to eye. Zero perceived lag." },
];

export default function Showcase() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const scale = useTransform(p, [0, 1], [0.78, 1.25]);
  const rotate = useTransform(p, [0, 1], [-8, 8]);
  const x = useTransform(p, [0, 0.5, 1], ["-8%", "6%", "-6%"]);
  const ringScale = useTransform(p, [0, 1], [0.6, 1.4]);
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);

  const o0 = useTransform(p, [0, 0.08, 0.28, 0.36], [0, 1, 1, 0]);
  const o1 = useTransform(p, [0.33, 0.43, 0.6, 0.68], [0, 1, 1, 0]);
  const o2 = useTransform(p, [0.65, 0.75, 0.95, 1], [0, 1, 1, 1]);
  const ops = [o0, o1, o2];

  return (
    <section id="showcase" ref={ref} className="relative h-[380vh] bg-[#07080b] text-white">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* ambient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,0.10),transparent_60%)]" />
        <motion.div
          style={{ scale: ringScale }}
          className="absolute left-1/2 top-1/2 -ml-[300px] -mt-[300px] h-[600px] w-[600px] rounded-full border border-white/10"
        />
        <motion.div
          style={{ scale: ringScale }}
          className="absolute left-1/2 top-1/2 -ml-[450px] -mt-[450px] h-[900px] w-[900px] rounded-full border border-white/5"
        />

        <div className="absolute top-24 left-6 md:left-12 text-xs tracking-[0.4em] uppercase text-white/40">
          Virtual tour
        </div>

        <motion.img
          src="/images/headset-side.png"
          alt="VisionPro detail"
          style={{ scale, rotate, x }}
          className="absolute inset-0 m-auto h-[62vh] w-auto max-w-[90vw] object-contain rounded-3xl"
          draggable={false}
        />

        {/* copy */}
        <div className="absolute inset-x-0 bottom-16 md:bottom-24 px-6 md:px-12">
          <div className="relative mx-auto max-w-[1400px] h-40">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                style={{ opacity: ops[i] }}
                className="absolute inset-0 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
              >
                <h3 className="text-4xl md:text-6xl font-bold tracking-[-0.04em] max-w-2xl">
                  <span className="text-white/30 font-light mr-4">{s.n}</span>
                  {s.title}
                </h3>
                <p className="max-w-sm text-white/55 text-base md:text-lg">{s.body}</p>
              </motion.div>
            ))}
          </div>
          <div className="mx-auto max-w-[1400px] mt-6 h-px bg-white/10">
            <motion.div style={{ width: bar }} className="h-px bg-white" />
          </div>
        </div>
      </div>
    </section>
  );
}
