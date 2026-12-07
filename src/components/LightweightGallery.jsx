import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Github, ExternalLink } from "lucide-react";

export default function LightweightGallery({ items, onItemClick }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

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
      className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center relative min-h-[500px] px-4 md:px-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main Content Area (Row) */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full gap-8 md:gap-16">
        
        {/* Left Side: Details */}
        <div className="w-full md:w-1/2 flex flex-col items-start justify-center min-h-[400px] relative py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.4 }}
              className="w-full relative"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-white drop-shadow-md leading-tight">
                {currentItem.name}
              </h3>
              <p className="text-blue-400 mt-3 text-lg font-semibold tracking-wide uppercase">
                {currentItem.type || "Project"}
              </p>
              <p className="text-gray-300 mt-6 text-base md:text-lg leading-relaxed">
                 {currentItem.description}
              </p>
              
              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-6">
                {(currentItem.tech || []).map((tech, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-blue-200 text-sm rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-4 mt-8">
                {currentItem.link && (
                  <a 
                    href={currentItem.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-6 py-3 bg-blue-500/20 border border-blue-500/50 text-blue-300 rounded-full hover:bg-blue-500/40 transition-colors font-medium shadow-[0_0_15px_rgba(59,130,246,0.2)] flex items-center gap-2"
                  >
                    <ExternalLink size={20} /> Live Demo
                  </a>
                )}
                {currentItem.github && (
                  <a 
                    href={currentItem.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-6 py-3 bg-white/5 border border-white/20 text-gray-200 rounded-full hover:bg-white/10 transition-colors font-medium flex items-center gap-2"
                  >
                    <Github size={20} /> Code
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end items-center relative mt-12 md:mt-0">
          <div className="relative w-[320px] md:w-[500px] lg:w-[550px] aspect-video flex justify-center items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.2)] border border-blue-400/30 group"
              >
                <img 
                  src={currentItem.image} 
                  alt={currentItem.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* Bottom Area: Navigation */}
      <div className="mt-16 flex flex-col items-center gap-6">
        <div className="flex gap-8">
          {/* Left Arrow */}
          <button 
            onClick={prev}
            className="p-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/20 transition backdrop-blur-md hover:scale-110 active:scale-95 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
          >
            <ChevronLeft size={24} />
          </button>
          
          {/* Right Arrow */}
          <button 
            onClick={next}
            className="p-4 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/20 transition backdrop-blur-md hover:scale-110 active:scale-95 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        
        {/* Navigation Dots */}
        <div className="flex gap-3 mt-4">
          {items.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${i === index ? 'bg-blue-400 scale-125 shadow-[0_0_10px_#3b82f6]' : 'bg-white/30 hover:bg-white/60'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
