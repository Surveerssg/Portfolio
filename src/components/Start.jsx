// src/components/Start.jsx
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "@fontsource/amita/700.css";

const greetings = [
  { text: "Hello", sub: "INITIALIZING INTERFACE" },
  { text: "Namaste", sub: "LOADING ARCHITECTURE" },
  { text: "नमस्ते", sub: "ENTERING PORTFOLIO" },
];

export default function Start() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1 < greetings.length ? prev + 1 : prev));
    }, 1150);

    const timer = setTimeout(() => {
      navigate("/home");
    }, 3600);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [navigate]);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#04060e] overflow-hidden select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Subtle futuristic grid & radial aurora */}
      <div className="absolute inset-0 futuristic-grid opacity-70 pointer-events-none" />
      <div
        className="absolute w-[620px] h-[620px] rounded-full blur-[140px] opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(129,140,248,0.28) 45%, transparent 70%)",
        }}
      />

      {/* Rotating Orbital Rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full border border-cyan-400/15 pointer-events-none"
      >
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
      </motion.div>
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute w-[230px] h-[230px] md:w-[310px] md:h-[310px] rounded-full border border-dashed border-indigo-400/20 pointer-events-none"
      />

      {/* Greeting Sequence */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 18, scale: 0.96, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -18, scale: 1.04, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center gap-3"
          >
            <span className="font-mono text-[11px] tracking-[0.35em] text-cyan-300/80 uppercase">
              {greetings[index].sub}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold font-[Amita] cyber-text-gradient drop-shadow-[0_0_28px_rgba(56,189,248,0.4)] py-2">
              {greetings[index].text}
            </h1>
          </motion.div>
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="mt-8 w-44 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 3.5, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 shadow-[0_0_10px_#38bdf8]"
          />
        </div>
      </div>

      {/* Skip / Enter Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        onClick={() => navigate("/home")}
        className="mt-10 z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] hover:bg-cyan-400/15 border border-white/10 hover:border-cyan-400/40 text-xs font-mono tracking-widest text-slate-300 hover:text-cyan-200 transition-all duration-300 cursor-pointer"
      >
        ENTER NOW <ArrowRight size={13} />
      </motion.button>
    </motion.div>
  );
}
