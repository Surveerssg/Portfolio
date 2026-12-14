import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, ExternalLink, Github } from "lucide-react";

export default function ReadmeDrawer({ project, onClose }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <motion.aside
        key="panel"
        className="fixed right-0 top-0 h-full z-[201] w-full max-w-xl flex flex-col border-l border-[#7c90a0]/20"
        style={{ background: "linear-gradient(160deg, #1c1f2e 0%, #111420 100%)" }}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 py-5 border-b border-[#7c90a0]/15 shrink-0">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <BookOpen size={15} className="text-[#7c90a0]" />
              <span className="text-xs text-[#7c90a0] font-medium tracking-widest uppercase">
                {project.type}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white leading-tight">{project.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 mt-1 rounded-full text-gray-500 hover:text-white hover:bg-white/8 transition shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Short description */}
          <p className="text-gray-300 text-sm leading-relaxed border-l-2 border-[#7c90a0]/40 pl-4">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 bg-[#4e5166]/30 border border-[#7c90a0]/25 text-[#b5aa9d] rounded-full text-xs"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Detail sections */}
          {(project.details || []).map((section, si) => (
            <motion.div
              key={si}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: si * 0.07, duration: 0.35 }}
            >
              <h3 className="text-sm font-semibold text-[#7c90a0] uppercase tracking-wider mb-3">
                {section.heading}
              </h3>
              <ul className="space-y-2.5">
                {section.points.map((point, pi) => (
                  <li key={pi} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                    <span className="text-[#7c90a0] shrink-0 mt-0.5 text-xs">▸</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Footer links */}
        <div className="shrink-0 px-6 py-4 border-t border-[#7c90a0]/15 flex gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#7c90a0]/20 border border-[#7c90a0]/40 text-[#7c90a0] rounded-xl hover:bg-[#7c90a0]/35 hover:text-white transition text-sm font-medium"
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/5 border border-white/10 text-gray-300 rounded-xl hover:bg-white/10 hover:text-white transition text-sm font-medium"
            >
              <Github size={14} /> View Code
            </a>
          )}
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
