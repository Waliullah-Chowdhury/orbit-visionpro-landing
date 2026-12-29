import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ShoppingBag, ChevronDown } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Demo", href: "#showcase" },
  { label: "Features", href: "#features" },
  { label: "Stores", href: "#immersive" },
];

export default function Nav({ ready }: { ready: boolean }) {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div
        className={`mx-auto max-w-[1400px] px-5 md:px-10 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "py-3" : "py-6"
        }`}
      >
        <a href="#home" className="text-[17px] tracking-tight text-neutral-500 font-light">
          Orbit <span className="font-bold text-[#0b0d12]">VisionPro</span>
        </a>

        <nav
          className={`hidden md:flex items-center gap-1 rounded-full border px-2 py-1.5 transition-all duration-500 ${
            scrolled
              ? "bg-white/70 backdrop-blur-xl border-black/10 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
              : "bg-white/60 backdrop-blur-md border-black/5"
          }`}
        >
          {links.map((l, i) => (
            <div key={l.label} className="flex items-center">
              {i === 2 && (
                <svg width="14" height="14" viewBox="0 0 24 24" className="mx-2" fill="#0b0d12">
                  <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
                </svg>
              )}
              <a
                href={l.href}
                onClick={() => setActive(l.label)}
                className={`relative px-4 py-1.5 text-[13px] font-medium transition-colors ${
                  active === l.label ? "text-[#0b0d12]" : "text-neutral-400 hover:text-[#0b0d12]"
                }`}
              >
                {l.label}
                {active === l.label && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-4 right-4 -bottom-0.5 h-[2px] rounded bg-[#0b0d12]"
                  />
                )}
              </a>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1, rotate: -6 }}
            whileTap={{ scale: 0.92 }}
            className="h-10 w-10 rounded-full flex items-center justify-center text-[#2b3cff]"
            aria-label="Bag"
          >
            <ShoppingBag size={18} strokeWidth={1.8} />
          </motion.button>
          <button className="hidden sm:flex items-center gap-2 rounded-xl border border-black/10 bg-white px-4 h-10 text-[13px] font-medium hover:border-black/30 transition">
            Canada <ChevronDown size={14} />
          </button>
          <motion.a
            href="#buy"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-xl bg-[#0b0d12] text-white px-6 h-10 flex items-center text-[13px] font-semibold"
          >
            Buy
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
