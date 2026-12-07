import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Briefcase } from 'lucide-react';

const ModernProfileCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative w-full max-w-md"
    >
      {/* Card Container */}
      <div className="relative bg-gradient-to-br from-[#2a2d3a] via-[#1f2432] to-[#1a1d2e] backdrop-blur-xl rounded-3xl border-2 border-[#7c90a0]/50 overflow-hidden shadow-2xl">
        
        {/* Decorative gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#7c90a0]/5 via-transparent to-[#b5aa9d]/5 pointer-events-none" />
        
        {/* Profile Image Section */}
        <div className="relative h-72 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1a1d2e] z-10" />
          <img
            src="/profile.jpeg"
            alt="Surveer Singh Guglani"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Content Section */}
        <div className="relative p-6 space-y-4 bg-gradient-to-b from-[#1a1d2e] to-[#252937]">
          {/* Name and Title */}
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white drop-shadow-lg">
              Surveer Singh Guglani
            </h3>
            <div className="flex items-center gap-2 text-[#b5aa9d]">
              <Briefcase size={16} className="text-[#7c90a0]" />
              <p className="text-sm font-medium">Software Engineering Intern @ NatWest Group</p>
            </div>
            <div className="flex items-center gap-2 text-[#b5aa9d]">
              <MapPin size={16} className="text-[#7c90a0]" />
              <p className="text-sm font-medium">New Delhi, India</p>
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex justify-around py-4 border-y border-[#7c90a0]/40 bg-[#4e5166]/10 rounded-lg">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#7c90a0] drop-shadow-lg">700+</p>
              <p className="text-xs text-gray-300 font-medium">DSA Problems</p>
            </div>
            <div className="text-center border-x border-[#7c90a0]/30 px-4">
              <p className="text-2xl font-bold text-[#7c90a0] drop-shadow-lg">8.38</p>
              <p className="text-xs text-gray-300 font-medium">CGPA</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#7c90a0] drop-shadow-lg">8+</p>
              <p className="text-xs text-gray-300 font-medium">Projects</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 pt-2">
            <a
              href="mailto:surveersinghguglani@gmail.com"
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-[#7c90a0]/30 hover:bg-[#7c90a0]/50 border-2 border-[#7c90a0]/60 rounded-xl transition-all duration-300 group shadow-lg"
            >
              <Mail size={18} className="text-white group-hover:scale-110 transition-transform" />
              <span className="text-sm text-white font-semibold">Email</span>
            </a>
            <a
              href="https://github.com/Surveerssg"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-3 bg-[#4e5166]/50 hover:bg-[#4e5166]/70 border-2 border-[#7c90a0]/60 rounded-xl transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <Github size={20} className="text-white" />
            </a>
            <a
              href="https://www.linkedin.com/in/surveer-singh-guglani"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-3 bg-[#4e5166]/50 hover:bg-[#4e5166]/70 border-2 border-[#7c90a0]/60 rounded-xl transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <Linkedin size={20} className="text-white" />
            </a>
          </div>

          {/* Status Badge */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50" />
            <span className="text-sm text-gray-200 font-medium">Available for opportunities</span>
          </div>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#7c90a0]/30 via-[#b5aa9d]/30 to-[#7c90a0]/30 rounded-3xl blur-2xl -z-10" />
    </motion.div>
  );
};

export default ModernProfileCard;
