import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Github, ExternalLink, BookOpen } from "lucide-react";
import ReadmeDrawer from "./ReadmeDrawer";

export default function LightweightGallery({ items, onItemClick }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [readmeProject, setReadmeProject] = useState(null);

  useEffect(() => {
    if (isPaused || !items || items.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [items, isPaused]);

  if (!items || items.length === 0) return null;

  const next = () => setIndex((prev) => (prev + 1) % items.length);
  const prev = () => setIndex((prev) => (prev - 1 + items.length) % items.length);

  const currentItem = items[index];

  return (
    <div
      className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center px-4 md:px-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main row */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full gap-6 md:gap-12">

        {/* Left: text */}
        <div className="w-full md:w-1/2 flex flex-col items-start justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.35 }}
              className="w-full"
            >
              <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                {currentItem.name}
              </h3>

              <p className="text-[#7c90a0] mt-2 text-sm font-semibold tracking-widest uppercase">
                {currentItem.type || "Project"}
              </p>

              <p className="text-gray-300 mt-4 text-sm md:text-base leading-relaxed">
                {currentItem.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {(currentItem.tech || []).map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-[#4e5166]/30 border border-[#7c90a0]/30 text-[#b5aa9d] text-xs rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-3 mt-5">
                {currentItem.demo && (
                  <a
                    href={currentItem.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 bg-[#7c90a0]/20 border border-[#7c90a0]/50 text-[#7c90a0] rounded-full hover:bg-[#7c90a0]/40 hover:text-white transition font-medium text-sm flex items-center gap-2"
                  >
                    <ExternalLink size={15} /> Live Demo
                  </a>
                )}
                {currentItem.github && (
                  <a
                    href={currentItem.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 bg-white/5 border border-white/15 text-gray-300 rounded-full hover:bg-white/10 transition font-medium text-sm flex items-center gap-2"
                  >
                    <Github size={15} /> Code
                  </a>
                )}
                {currentItem.github && (
                  <button
                    onClick={() => { setIsPaused(true); setReadmeProject(currentItem); }}
                    className="px-5 py-2 bg-[#4e5166]/40 border border-[#7c90a0]/30 text-[#b5aa9d] rounded-full hover:bg-[#4e5166]/70 hover:text-white transition font-medium text-sm flex items-center gap-2"
                  >
                    <BookOpen size={15} /> Read more
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end items-center">
          <div className="relative w-full max-w-[480px] aspect-video">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.93, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1,    filter: "blur(0px)" }}
                exit={{   opacity: 0, scale: 1.05,  filter: "blur(8px)" }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="absolute inset-0 rounded-2xl overflow-hidden border border-[#7c90a0]/25 shadow-[0_0_40px_rgba(124,144,160,0.15)] group"
              >
                <img
                  src={currentItem.image}
                  alt={currentItem.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* Navigation */}
      <div className="mt-8 flex flex-col items-center gap-4">
        <div className="flex gap-6">
          <button
            onClick={prev}
            className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#7c90a0]/20 transition hover:scale-110 active:scale-95"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#7c90a0]/20 transition hover:scale-110 active:scale-95"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`rounded-full transition-all duration-300 ${
                i === index
                  ? "w-5 h-2 bg-[#7c90a0] shadow-[0_0_8px_#7c90a0]"
                  : "w-2 h-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* README drawer */}
      {readmeProject && (
        <ReadmeDrawer
          project={readmeProject}
          onClose={() => { setReadmeProject(null); setIsPaused(false); }}
        />
      )}
    </div>
  );
}
