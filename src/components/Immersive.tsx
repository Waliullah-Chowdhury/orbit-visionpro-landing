import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { useRef } from "react";
import { Line, Reveal } from "./Reveal";

export default function Immersive() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(p, [0, 1], ["-12%", "12%"]);
  const radius = useTransform(p, [0, 0.35], [64, 0]);
  const inset = useTransform(p, [0, 0.35], [40, 0]);

  return (
    <section id="immersive" ref={ref} className="relative bg-white py-10">
      <motion.div
        style={{ borderRadius: radius, marginLeft: inset, marginRight: inset }}
        className="relative h-[90vh] min-h-[600px] overflow-hidden"
      >
        <motion.img
          src="/images/immersive.jpg"
          alt="Living with VisionPro"
          style={{ y }}
          className="absolute inset-0 h-[125%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />

        <div className="absolute inset-x-0 bottom-0 p-8 md:p-16 text-white flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <h2 className="text-[clamp(2.6rem,6.5vw,5.5rem)] leading-[1] tracking-[-0.045em]">
            <Line className="font-light">Step inside</Line>
            <Line delay={0.12} className="font-extrabold">your own world</Line>
          </h2>
          <Reveal delay={0.25} className="max-w-sm">
            <p className="text-white/70 text-lg">
              Book a private 30-minute demo at a store near you. We'll fit the band, calibrate your eyes and walk you through.
            </p>
            <motion.a
              href="#buy"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white text-[#0b0d12] px-6 h-12 text-sm font-semibold"
            >
              <MapPin size={16} /> Find a store
            </motion.a>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
