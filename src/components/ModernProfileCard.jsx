import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Briefcase, Terminal } from 'lucide-react';

const ModernProfileCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative w-full max-w-md group"
    >
      {/* Ambient holographic glow */}
      <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-cyan-400/45 via-indigo-500/25 to-violet-500/45 opacity-60 group-hover:opacity-100 blur-[2px] transition-opacity duration-500 -z-10" />
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-cyan-500/15 via-transparent to-violet-500/15 blur-2xl opacity-70 -z-20 pointer-events-none" />

      {/* Card Container */}
      <div className="relative rounded-3xl overflow-hidden bg-[#070b16]/90 backdrop-blur-2xl border border-cyan-400/20 shadow-[0_25px_70px_-15px_rgba(2,6,23,0.95)]">
        {/* Top HUD Bar */}
        <div className="relative z-20 flex items-center justify-between px-5 py-3 border-b border-white/[0.07] bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <Terminal size={13} className="text-cyan-400" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-cyan-300/80 uppercase">
              DEV_ID // SSG-01
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            <span className="font-mono text-[10px] tracking-wider text-emerald-300/90 uppercase">
              ONLINE
            </span>
          </div>
        </div>

        {/* Profile Image Section */}
        <div className="relative h-72 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b16] via-[#070b16]/20 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-violet-500/10 z-10 pointer-events-none" />

          {/* Corner HUD Reticles */}
          <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-cyan-400/60 z-20 pointer-events-none" />
          <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-cyan-400/60 z-20 pointer-events-none" />

          <img
            src="/profile.jpeg"
            alt="Surveer Singh Guglani"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>

        {/* Content Section */}
        <div className="relative p-6 space-y-5 bg-gradient-to-b from-[#070b16] to-[#050812]">
          {/* Name and Title */}
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Surveer Singh Guglani
            </h3>
            <div className="flex items-center gap-2 text-slate-300">
              <Briefcase size={15} className="text-cyan-400 shrink-0" />
              <p className="text-sm font-medium">SWE Intern @ NatWest Group</p>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <MapPin size={15} className="text-indigo-400 shrink-0" />
              <p className="text-sm">New Delhi, India · NSUT CS</p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 divide-x divide-white/10 py-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
            <div className="text-center px-2">
              <p className="text-xl font-bold font-display text-cyan-300 drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]">
                700+
              </p>
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mt-0.5">
                DSA
              </p>
            </div>
            <div className="text-center px-2">
              <p className="text-xl font-bold font-display text-sky-200 drop-shadow-[0_0_12px_rgba(186,230,253,0.3)]">
                8.38
              </p>
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mt-0.5">
                CGPA
              </p>
            </div>
            <div className="text-center px-2">
              <p className="text-xl font-bold font-display text-indigo-300 drop-shadow-[0_0_12px_rgba(129,140,248,0.35)]">
                9+
              </p>
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mt-0.5">
                Projects
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 pt-1">
            <a
              href="mailto:surveersinghguglani@gmail.com"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500/25 to-indigo-500/25 hover:from-cyan-500/40 hover:to-indigo-500/40 border border-cyan-400/40 text-white transition-all duration-300 group/btn shadow-[0_0_20px_rgba(56,189,248,0.18)]"
            >
              <Mail size={16} className="text-cyan-300 group-hover/btn:scale-110 transition-transform" />
              <span className="text-sm font-semibold">Email</span>
            </a>
            <a
              href="https://github.com/Surveerssg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center justify-center p-2.5 rounded-xl bg-white/[0.04] hover:bg-cyan-400/15 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-cyan-200 transition-all duration-300 hover:scale-105"
            >
              <Github size={19} />
            </a>
            <a
              href="https://www.linkedin.com/in/surveer-singh-guglani"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center justify-center p-2.5 rounded-xl bg-white/[0.04] hover:bg-indigo-400/15 border border-white/10 hover:border-indigo-400/40 text-slate-200 hover:text-indigo-200 transition-all duration-300 hover:scale-105"
            >
              <Linkedin size={19} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ModernProfileCard;
