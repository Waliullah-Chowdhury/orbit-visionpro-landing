import { animate, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const c = animate(0, 100, {
      duration: 1.8,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setLeaving(true);
        setTimeout(onDone, 900);
      },
    });
    return () => c.stop();
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#0b0d12] text-white flex flex-col items-center justify-center"
      initial={{ y: 0 }}
      animate={{ y: leaving ? "-100%" : 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative h-28 w-28 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-white/10" />
        <div className="absolute inset-0 animate-spin-slow">
          <span className="absolute -top-1 left-1/2 -ml-1 h-2 w-2 rounded-full bg-white shadow-[0_0_20px_4px_rgba(255,255,255,0.7)]" />
        </div>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
        </svg>
      </div>
      <p className="mt-10 text-sm tracking-[0.4em] uppercase text-white/50">Orbit VisionPro</p>
      <p className="mt-3 text-5xl font-extralight tabular-nums">{String(count).padStart(2, "0")}</p>
    </motion.div>
  );
}
