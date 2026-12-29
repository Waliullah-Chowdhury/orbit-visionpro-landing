import { motion } from "framer-motion";

const cols = [
  { h: "Product", l: ["VisionPro", "Accessories", "Compare", "Specs"] },
  { h: "Experience", l: ["Book a demo", "Virtual tour", "Stores", "Gift cards"] },
  { h: "Company", l: ["About", "Careers", "Press", "Contact"] },
];

export default function Footer() {
  return (
    <footer className="bg-[#07080b] text-white px-6 md:px-12 pt-10 pb-10 border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid md:grid-cols-5 gap-12 pb-20">
          <div className="md:col-span-2">
            <p className="text-xl font-light text-white/60">
              Orbit <span className="font-bold text-white">VisionPro</span>
            </p>
            <p className="mt-4 max-w-xs text-white/40">Stay in the orbit of vision.</p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <p className="text-xs tracking-[0.3em] uppercase text-white/40 mb-5">{c.h}</p>
              <ul className="space-y-3">
                {c.l.map((x) => (
                  <li key={x}>
                    <motion.a
                      href="#home"
                      whileHover={{ x: 6 }}
                      className="inline-block text-white/70 hover:text-white transition-colors"
                    >
                      {x}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.p
          initial={{ y: 80, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-outline-light font-black tracking-[-0.06em] leading-[0.85] text-[clamp(4rem,19vw,19rem)] text-center select-none"
        >
          VisionPro
        </motion.p>

        <div className="mt-10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-white/35">
          <p>© 2026 Orbit Labs. All rights reserved. Concept design.</p>
          <p>Privacy · Terms · Cookies</p>
        </div>
      </div>
    </footer>
  );
}
