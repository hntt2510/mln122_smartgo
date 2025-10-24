import { motion, useAnimation } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Bot, ChevronDown, TrendingUp, Calendar, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { smoothScroll } from "@/lib/utils";

const useCounter = (end: number, duration = 1200, enabled = true) => {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setValue(Math.round(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [end, duration, enabled]);
  return value;
};

const HeroSection = () => {
  const stats = useMemo(
    () => [
      { icon: TrendingUp, label: "Thị phần", end: 70, suffix: "%" },
      { icon: Calendar, label: "Phát triển", end: 3, suffix: " năm" },
      { icon: DollarSign, label: "Vốn đầu tư", end: 250, suffix: "M+" },
    ],
    []
  );

  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement | null>(null);

  // particles positions
  const particles = useMemo(() => Array.from({ length: 20 }).map(() => ({
    x: Math.random() * 120,
    y: Math.random() * 120,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 5,
    duration: Math.random() * 12 + 8,
    blur: Math.random() * 3,
  })), []);

  // simple parallax based on scroll
  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      controls.start({ y: -center * 0.04 });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [controls]);

  const scrollToContent = () => smoothScroll("#situation");

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden" aria-label="Hero">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] to-[#1e293b]" />

      {/* Particles layer */}
      <motion.div
        ref={containerRef}
        animate={controls}
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/8"
            style={{ width: p.size, height: p.size, left: `${(i * 7) % 100}%`, top: `${(i * 13) % 100}%`, filter: `blur(${p.blur}px)` }}
            animate={{
              y: [0, (i % 2 === 0 ? -20 : 20), 0],
              x: [(i % 3) * 2, -(i % 4) * 2, (i % 3) * 2],
            }}
            transition={{ repeat: Infinity, duration: p.duration, delay: p.delay, ease: "easeInOut" }}
          />
        ))}
      </motion.div>

      {/* Glass card content */}
      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="backdrop-blur-md bg-white/5 border border-white/6 max-w-5xl mx-auto p-6 md:p-12 rounded-3xl"
        >
          <motion.div className="flex flex-col items-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 80 }}
              className="flex justify-center mb-6"
            >
              <div className="w-20 h-20 bg-[#2563eb]/15 rounded-2xl flex items-center justify-center">
                <Bot className="w-10 h-10 text-[#2563eb]" />
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-6xl lg:text-7xl font-black text-center leading-tight mb-4"
            >
              <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">SmartGo Case Study</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-md md:text-lg text-gray-300 text-center max-w-3xl mx-auto mb-8 leading-relaxed"
            >
              Phân tích xu hướng độc quyền trong nền kinh tế thị trường Việt Nam
              <span className="text-[#dc2626] font-semibold"> {' '}qua lý thuyết Mác - Lênin</span>
            </motion.p>

            {/* Stats */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.15 } },
              }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-8"
            >
              {stats.map((stat, idx) => {
                const Count = useCounter(stat.end, 1200, true);
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/3 backdrop-blur border border-white/8 rounded-xl p-5 text-center transition-transform"
                  >
                    <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center rounded-full" style={{ backgroundColor: `${stat.end === 70 ? 'rgba(59,130,246,0.12)' : 'rgba(99,102,241,0.06)'}` }}>
                      <Icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-[#3b82f6] mb-1">
                      {stat.suffix === "%" ? `${Count}${stat.suffix}` : stat.suffix === "M+" ? `$${Count}${stat.suffix}` : `${Count}${stat.suffix}`}
                    </div>
                    <div className="text-sm text-gray-300">{stat.label}</div>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="flex justify-center">
              <Button onClick={scrollToContent} className="px-8 py-3 bg-[#2563eb] hover:bg-[#1e40af] text-white rounded-full shadow-lg animate-pulse">
                Khám phá phân tích 🔍
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer" onClick={scrollToContent}>
        <ChevronDown className="w-8 h-8 text-white/80" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
