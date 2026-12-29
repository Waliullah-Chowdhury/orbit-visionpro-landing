import { AnimatePresence, motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Line, Reveal } from "./Reveal";

const tiers = [
  { id: "256", storage: "256 GB", price: 2400, note: "For everyday spatial computing" },
  { id: "512", storage: "512 GB", price: 2600, note: "For creators and power users" },
  { id: "1tb", storage: "1 TB", price: 2800, note: "For the uncompromising" },
];
const perks = ["Two-year warranty included", "Free engraving & fitting", "Complimentary 1:1 onboarding", "30-day effortless returns"];

export default function Pricing() {
  const [sel, setSel] = useState(tiers[0]);

  return (
    <section id="buy" className="bg-[#07080b] text-white px-6 md:px-12 py-28 md:py-40 relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-white/[0.06] blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px] grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div>
          <h2 className="text-[clamp(2.6rem,6.5vw,5.5rem)] leading-[1] tracking-[-0.045em]">
            <Line className="font-light">Make it</Line>
            <Line delay={0.12} className="font-extrabold">yours today</Line>
          </h2>
          <Reveal delay={0.2} className="mt-8 max-w-md text-white/55 text-lg">
            Choose your storage. Every VisionPro ships with the precision-fit light seal, dual-loop band and travel case.
          </Reveal>
          <ul className="mt-10 space-y-4">
            {perks.map((p, i) => (
              <Reveal key={p} delay={0.1 * i} y={20}>
                <li className="flex items-center gap-3 text-white/80">
                  <span className="h-6 w-6 rounded-full bg-white/10 flex items-center justify-center">
                    <Check size={13} />
                  </span>
                  {p}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 md:p-10">
            <div className="grid grid-cols-3 gap-2 rounded-2xl bg-white/5 p-1.5">
              {tiers.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSel(t)}
                  className="relative h-12 rounded-xl text-sm font-semibold transition-colors"
                >
                  {sel.id === t.id && (
                    <motion.span
                      layoutId="tier-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-white"
                    />
                  )}
                  <span className={`relative ${sel.id === t.id ? "text-[#0b0d12]" : "text-white/60"}`}>{t.storage}</span>
                </button>
              ))}
            </div>

            <div className="mt-12 h-[120px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={sel.id}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -60, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="text-7xl md:text-8xl font-extralight tracking-[-0.05em] tabular-nums">
                    ${sel.price.toLocaleString()}
                  </div>
                  <p className="mt-2 text-white/50">{sel.note}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.button
              whileHover={{ y: -3, boxShadow: "0 20px 50px rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.97 }}
              className="group mt-10 w-full h-14 rounded-2xl bg-white text-[#0b0d12] font-bold flex items-center justify-center gap-2"
            >
              Reserve yours
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1.5" />
            </motion.button>
            <p className="mt-4 text-center text-xs text-white/40">Or from ${Math.round(sel.price / 24)}/mo for 24 months</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
