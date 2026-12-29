import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2.4, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {v.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

const stats = [
  { to: 23, suffix: "M", label: "Pixels across two displays" },
  { to: 12, suffix: "ms", label: "Photon-to-eye latency" },
  { to: 2.5, suffix: "h", label: "Battery, all-day with pack", decimals: 1 },
  { to: 100, suffix: "%", label: "On-device privacy" },
];

export default function Stats() {
  return (
    <section className="bg-white px-6 md:px-12 pb-28 md:pb-40">
      <div className="mx-auto max-w-[1400px] grid grid-cols-2 lg:grid-cols-4 border-t border-black/10">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="py-12 pr-6 lg:border-r last:border-r-0 border-black/10 lg:pl-8 first:pl-0">
            <div className="text-[clamp(3rem,6vw,5.5rem)] font-extralight leading-none tracking-[-0.05em]">
              <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} />
            </div>
            <p className="mt-4 text-sm text-neutral-500 max-w-[200px]">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
