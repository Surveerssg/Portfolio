import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Github, ExternalLink, BookOpen, Sparkles } from "lucide-react";
import ReadmeDrawer from "./ReadmeDrawer";

export default function LightweightGallery({ items, onItemClick }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [readmeProject, setReadmeProject] = useState(null);

  useEffect(() => {
    if (isPaused || !items || items.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [items, isPaused]);

  if (!items || items.length === 0) return null;

  const next = () => setIndex((prev) => (prev + 1) % items.length);
  const prev = () => setIndex((prev) => (prev - 1 + items.length) % items.length);

  const currentItem = items[index];
  const paddedIndex = String(index + 1).padStart(2, "0");
  const paddedTotal = String(items.length).padStart(2, "0");

  return (
    <div
      className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center px-2 sm:px-4 md:px-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main glass stage */}
      <div className="w-full glass-panel rounded-3xl p-6 sm:p-8 md:p-10 relative overflow-hidden">
        {/* Subtle ambient corner glow */}
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-500/10 blur-[90px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-indigo-500/10 blur-[90px] pointer-events-none" />

        {/* Main row */}
        <div className="relative z-10 flex flex-col-reverse md:flex-row items-center justify-between w-full gap-8 md:gap-12">
          {/* Left: text */}
          <div className="w-full md:w-1/2 flex flex-col items-start justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.35 }}
                className="w-full"
              >
                {/* Telemetry & Category Header */}
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 tracking-wider">
                    {paddedIndex} / {paddedTotal}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium tracking-[0.18em] uppercase text-indigo-300">
                    <Sparkles size={12} className="text-cyan-400" />
                    {currentItem.type || "Project"}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight">
                  {currentItem.name}
                </h3>

                <p className="text-slate-300 mt-4 text-sm md:text-base leading-relaxed">
                  {currentItem.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {(currentItem.tech || []).map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/[0.04] border border-cyan-400/20 text-cyan-100/90 font-mono text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-3 mt-6">
                  {currentItem.demo && (
                    <a
                      href={currentItem.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-gradient-to-r from-cyan-500/25 to-indigo-500/25 border border-cyan-400/50 text-white rounded-full hover:from-cyan-500/45 hover:to-indigo-500/45 transition-all duration-300 font-medium text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(56,189,248,0.2)]"
                    >
                      <ExternalLink size={15} className="text-cyan-300" /> {currentItem.demoLabel || "Live Demo"}
                    </a>
                  )}
                  {currentItem.github && (
                    <a
                      href={currentItem.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-white/[0.05] border border-white/15 text-slate-200 rounded-full hover:bg-white/10 hover:border-white/30 transition-all duration-300 font-medium text-sm flex items-center gap-2"
                    >
                      <Github size={15} /> Code
                    </a>
                  )}
                  {currentItem.github && (
                    <button
                      onClick={() => {
                        setIsPaused(true);
                        setReadmeProject(currentItem);
                      }}
                      className="px-5 py-2.5 bg-indigo-500/15 border border-indigo-400/35 text-indigo-200 rounded-full hover:bg-indigo-500/30 hover:text-white transition-all duration-300 font-medium text-sm flex items-center gap-2 cursor-pointer"
                    >
                      <BookOpen size={15} /> Read more
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: image inside futuristic HUD frame */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end items-center">
            <div
              onClick={() => onItemClick?.(currentItem)}
              className="relative w-full max-w-[500px] aspect-video cursor-pointer group"
              title="Click to inspect project"
            >
              {/* Outer glow */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-cyan-400/30 via-transparent to-indigo-500/30 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-2xl overflow-hidden border border-cyan-400/30 bg-[#050812] shadow-[0_0_45px_rgba(56,189,248,0.16)]"
                >
                  <img
                    src={currentItem.image}
                    alt={currentItem.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle vignette & HUD corner brackets */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04060e]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-cyan-300/70 pointer-events-none" />
                  <div className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-cyan-300/70 pointer-events-none" />
                  <div className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-indigo-300/70 pointer-events-none" />
                  <div className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-indigo-300/70 pointer-events-none" />

                  <div className="absolute bottom-3 right-4 flex items-center justify-end pointer-events-none">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-slate-200/90 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                      CLICK TO EXPAND ↗
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Navigation Controls + Quick Jump Strip */}
        <div className="relative z-10 mt-9 pt-6 border-t border-white/[0.07] flex flex-col items-center gap-5">
          {/* Quick Project Selector Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {items.map((item, i) => {
              const active = i === index;
              return (
                <button
                  key={item.name}
                  onClick={() => setIndex(i)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? "bg-cyan-400/20 border border-cyan-400/60 text-cyan-200 shadow-[0_0_15px_rgba(56,189,248,0.25)]"
                      : "bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white hover:border-white/25"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate max-w-[140px]">{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next & Progress Dots */}
          <div className="flex items-center gap-5">
            <button
              onClick={prev}
              aria-label="Previous project"
              className="p-2.5 rounded-full bg-white/[0.04] border border-white/15 text-slate-200 hover:bg-cyan-400/20 hover:border-cyan-400/50 hover:text-cyan-200 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to project ${i + 1}`}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    i === index
                      ? "w-6 h-2 bg-gradient-to-r from-cyan-400 to-indigo-400 shadow-[0_0_10px_#38bdf8]"
                      : "w-2 h-2 bg-white/20 hover:bg-white/45"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next project"
              className="p-2.5 rounded-full bg-white/[0.04] border border-white/15 text-slate-200 hover:bg-cyan-400/20 hover:border-cyan-400/50 hover:text-cyan-200 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* README drawer */}
      {readmeProject && (
        <ReadmeDrawer
          project={readmeProject}
          onClose={() => {
            setReadmeProject(null);
            setIsPaused(false);
          }}
        />
      )}
    </div>
  );
}
