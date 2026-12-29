import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Eye, Hand, Cpu, Volume2, Battery, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Line, Reveal } from "./Reveal";

function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const sx = useSpring(x, { stiffness: 150, damping: 20 });
  const sy = useSpring(y, { stiffness: 150, damping: 20 });
  const rx = useTransform(sy, [0, 1], [6, -6]);
  const ry = useTransform(sx, [0, 1], [-6, 6]);
  const glow = useTransform(
    [sx, sy],
    ([a, b]: number[]) => `radial-gradient(400px circle at ${a * 100}% ${b * 100}%, rgba(255,255,255,0.9), transparent 55%)`
  );
  return (
    <motion.div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width);
        y.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={`relative overflow-hidden rounded-[28px] border border-black/[0.06] bg-[#f5f5f7] ${className}`}
    >
      <motion.div style={{ background: glow }} className="pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}

const items = [
  { icon: Eye, title: "Eye tracking", body: "Navigate with a glance. Every pixel responds to where you look.", span: "md:col-span-2" },
  { icon: Hand, title: "Hand gestures", body: "Pinch, drag and flick through space.", span: "" },
  { icon: Cpu, title: "Dual-chip silicon", body: "Desktop-class power in a feather-light frame.", span: "" },
  { icon: Volume2, title: "Spatial audio", body: "Sound that sits in the room, not in your head.", span: "" },
  { icon: Battery, title: "All-day comfort", body: "Featherweight materials and a precision-fit band.", span: "" },
  { icon: ShieldCheck, title: "Private by design", body: "Your eyes, your data. Processed on-device, always.", span: "md:col-span-2" },
];

export default function Features() {
  return (
    <section id="features" className="bg-white px-6 md:px-12 py-28 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <h2 className="text-[clamp(2.6rem,6.5vw,5.5rem)] leading-[1] tracking-[-0.045em]">
            <Line className="font-light">Engineered for</Line>
            <Line delay={0.12} className="font-extrabold">the extraordinary</Line>
          </h2>
          <Reveal delay={0.2} className="max-w-sm text-neutral-500 text-lg">
            Every detail, from the laminated glass to the last pixel, is crafted to disappear — leaving only the experience.
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 4) * 0.08} className={it.span}>
              <Tilt className="h-full min-h-[280px] md:min-h-[320px]">
                <div className="flex h-full flex-col justify-between p-8 md:p-10">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    className="h-14 w-14 rounded-2xl bg-[#0b0d12] text-white flex items-center justify-center"
                  >
                    <it.icon size={24} strokeWidth={1.5} />
                  </motion.div>
                  <div className="mt-16">
                    <h3 className="text-2xl md:text-3xl font-bold tracking-[-0.03em]">{it.title}</h3>
                    <p className="mt-3 text-neutral-500 max-w-sm">{it.body}</p>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
