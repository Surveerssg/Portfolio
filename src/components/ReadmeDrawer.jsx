import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, ExternalLink, Github } from "lucide-react";

export default function ReadmeDrawer({ project, onClose }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <motion.aside
        key="panel"
        className="fixed right-0 top-0 h-full z-[201] w-full max-w-xl flex flex-col border-l border-cyan-400/25 shadow-[-20px_0_60px_rgba(2,6,23,0.9)]"
        style={{ background: "linear-gradient(165deg, rgba(11,16,32,0.98) 0%, rgba(4,6,14,0.99) 100%)" }}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 py-5 border-b border-cyan-400/15 shrink-0 bg-white/[0.02]">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <BookOpen size={14} className="text-cyan-400" />
              <span className="font-mono text-[11px] text-cyan-300/90 font-medium tracking-[0.2em] uppercase">
                {project.type}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white leading-tight">{project.name}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close drawer"
            className="p-2 mt-1 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition shrink-0 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Short description */}
          <p className="text-slate-300 text-sm leading-relaxed border-l-2 border-cyan-400/50 pl-4">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 bg-white/[0.04] border border-cyan-400/25 text-cyan-100/90 font-mono rounded-full text-xs"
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
              transition={{ delay: si * 0.06, duration: 0.35 }}
              className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-4"
            >
              <h3 className="font-mono text-xs font-semibold text-cyan-300 uppercase tracking-[0.18em] mb-3">
                {section.heading}
              </h3>
              <ul className="space-y-2.5">
                {section.points.map((point, pi) => (
                  <li key={pi} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                    <span className="text-cyan-400 shrink-0 mt-0.5 text-xs">▸</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Footer links */}
        <div className="shrink-0 px-6 py-4 border-t border-cyan-400/15 bg-white/[0.02] flex gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-cyan-500/25 to-indigo-500/25 border border-cyan-400/50 text-white rounded-xl hover:from-cyan-500/45 hover:to-indigo-500/45 transition text-sm font-medium shadow-[0_0_20px_rgba(56,189,248,0.18)]"
            >
              <ExternalLink size={14} className="text-cyan-300" /> {project.demoLabel || "Live Demo"}
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/5 border border-white/15 text-slate-200 rounded-xl hover:bg-white/10 hover:text-white transition text-sm font-medium"
            >
              <Github size={14} /> View Code
            </a>
          )}
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
