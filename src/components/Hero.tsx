import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Line, ease } from "./Reveal";

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotY = useTransform(sx, [-1, 1], [-10, 10]);
  const rotX = useTransform(sy, [-1, 1], [6, -6]);
  const tx = useTransform(sx, [-1, 1], [-24, 24]);

  const imgY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const onMove = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const go = ready;

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      className="relative min-h-[100svh] overflow-hidden bg-white"
    >
      {/* vertical hairlines */}
      <div className="absolute inset-0 flex justify-between px-[6%] pointer-events-none">
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ scaleY: 0 }}
            animate={go ? { scaleY: 1 } : {}}
            transition={{ duration: 1.8, delay: 0.1 * i, ease }}
            style={{ transformOrigin: "top" }}
            className="w-px h-full bg-gradient-to-b from-transparent via-black/[0.05] to-black/[0.02]"
          />
        ))}
      </div>

      {/* light cone */}
      <motion.div
        initial={{ opacity: 0, scaleY: 0.6 }}
        animate={go ? { opacity: 1, scaleY: 1 } : {}}
        transition={{ duration: 2, ease, delay: 0.2 }}
        style={{ transformOrigin: "top" }}
        className="absolute left-1/2 -translate-x-1/2 top-[160px] w-[min(1100px,95vw)] h-[500px] animate-beam pointer-events-none"
      >
        <div
          className="w-full h-full"
          style={{
            clipPath: "polygon(0 0, 100% 0, 68% 100%, 32% 100%)",
            background: "linear-gradient(180deg, rgba(0,0,0,0.09) 0%, rgba(0,0,0,0.05) 60%, rgba(0,0,0,0.03) 100%)",
          }}
        />
      </motion.div>

      {/* copy */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 pt-32 md:pt-40 px-6 text-center"
      >
        <h1 className="text-[clamp(2.8rem,8vw,6.5rem)] leading-[1.02] tracking-[-0.04em] text-[#0b0d12]">
          <Line inView={false} play={go} delay={0.2} className="font-light">
            Stay in the
          </Line>
          <Line inView={false} play={go} delay={0.35} className="font-extrabold">
            Orbit of Vision
          </Line>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={go ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8, ease }}
          className="mt-6 text-neutral-500 text-base md:text-lg"
        >
          Buy VisionPro — starting at <span className="font-bold text-[#0b0d12]">$2,400</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={go ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1, ease }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <motion.a
            href="#buy"
            whileHover={{ y: -3, boxShadow: "0 14px 30px rgba(0,0,0,0.12)" }}
            whileTap={{ scale: 0.96 }}
            className="rounded-xl bg-white border border-black/10 px-6 h-11 flex items-center text-sm font-semibold shadow-sm"
          >
            Book a demo
          </motion.a>
          <motion.a
            href="#showcase"
            whileHover={{ y: -3, boxShadow: "0 14px 30px rgba(11,13,18,0.35)" }}
            whileTap={{ scale: 0.96 }}
            className="group rounded-xl bg-[#0b0d12] text-white px-6 h-11 flex items-center gap-2 text-sm font-semibold"
          >
            Virtual Tour
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* headset */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="relative z-[5] mx-auto mt-[10px] md:mt-[15px] w-[min(980px,96vw)] [perspective:1400px] mix-blend-multiply"
      >
        <motion.div
          initial={{ opacity: 0, y: 140, scale: 0.85 }}
          animate={go ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1.8, delay: 0.5, ease }}
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.img
              src="/images/headset-back.png"
              alt="Orbit VisionPro spatial computer"
              style={{ rotateY: rotY, rotateX: rotX, x: tx }}
              className="w-[54%] h-auto mx-auto select-none"
              draggable={false}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-white to-transparent z-[6] pointer-events-none" />

      {/* sparkle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={go ? { opacity: 1 } : {}}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.svg
          animate={{ rotate: [0, 90, 180, 270, 360], scale: [1, 1.25, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="#0b0d12"
        >
          <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
        </motion.svg>
      </motion.div>
    </section>
  );
}
