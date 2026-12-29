import "@fontsource-variable/urbanist";
import { motion, useScroll, useSpring } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import Preloader from "./components/Preloader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Statement from "./components/Statement";
import Showcase from "./components/Showcase";
import Features from "./components/Features";
import Stats from "./components/Stats";
import Immersive from "./components/Immersive";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const done = useCallback(() => {
    setReady(true);
    setLoading(false);
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  return (
    <div className="font-sans">
      {loading && <Preloader onDone={done} />}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#2b3cff] origin-left z-[60]"
      />
      <Nav ready={ready || !loading} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <Statement />
        <Showcase />
        <Features />
        <Stats />
        <Immersive />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
