const words = ["Spatial", "Immersive", "Precise", "Effortless", "Infinite", "Visionary"];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <section className="relative py-14 md:py-20 border-y border-black/5 overflow-hidden bg-white">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center shrink-0">
            {row.map((w, i) => (
              <div key={`${k}-${i}`} className="flex items-center">
                <span
                  className={`text-[clamp(3rem,9vw,8rem)] leading-none tracking-[-0.04em] px-6 md:px-10 ${
                    i % 2 ? "text-outline font-black" : "font-extralight text-[#0b0d12]"
                  }`}
                >
                  {w}
                </span>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#0b0d12" className="shrink-0">
                  <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
                </svg>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
