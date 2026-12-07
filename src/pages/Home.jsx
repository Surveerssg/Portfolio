import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "../components/ui/Button";
import { Github, Linkedin, Mail } from "lucide-react";
import ProfileCard from "../components/ProfileCard/ProfileCard";
import ModernProfileCard from "../components/ModernProfileCard";
import LightweightGallery from "../components/LightweightGallery";
import DomeGallery from "../components/DomeGallery";
import Prism from "../components/Prism";
import Silk from "../components/Silk";
import CircularText from "../components/CircularText";
import PillNav from "../components/PillNav";
import GooeyNav from "../components/GooeyNav";
import Threads from "../components/Threads";
import Judy from "../components/judy";
import WaveField from "../components/WaveField";
import { useState, useEffect, useMemo, useCallback, useRef } from "react";

const images = [
  // 🌐 Core Web
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", alt: "HTML5" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain-wordmark.svg", alt: "HTML5 Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", alt: "CSS3" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain-wordmark.svg", alt: "CSS3 Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", alt: "JavaScript" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg", alt: "JavaScript Plain" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", alt: "TypeScript" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg", alt: "TypeScript Plain" },

  // ⚛️ React + Node Ecosystem
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", alt: "React" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original-wordmark.svg", alt: "React Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", alt: "Node.js" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain-wordmark.svg", alt: "Node.js Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", alt: "Express" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original-wordmark.svg", alt: "Express Wordmark" },

  // 🔥 Firebase & Databases
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", alt: "Firebase" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain-wordmark.svg", alt: "Firebase Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", alt: "MongoDB" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original-wordmark.svg", alt: "MongoDB Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", alt: "MySQL" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg", alt: "MySQL Wordmark" },

  // 🎨 Styling
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", alt: "Tailwind CSS" },
  { src: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg", alt: "Tailwind CSS Icon" },

  // ⚙️ Languages
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg", alt: "C++" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-plain.svg", alt: "C++ Plain" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", alt: "Python" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original-wordmark.svg", alt: "Python Wordmark" },

  // 🔧 Tools & DevOps
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", alt: "Git" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain-wordmark.svg", alt: "Git Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", alt: "GitHub" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original-wordmark.svg", alt: "GitHub Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", alt: "Docker" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-plain-wordmark.svg", alt: "Docker Wordmark" },
  
  // 🧪 API Testing
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg", alt: "Postman" },

  // 🤖 AI/ML & Frameworks
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", alt: "FastAPI" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg", alt: "Streamlit" },
];

const projects = [
  {
    name: "FarmSettle",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop&auto=format",
    link: "https://github.com/Surveerssg/FarmSettle",
    github: "https://github.com/Surveerssg/FarmSettle",
    type: "Agentic AI Project",
    tech: ["React", "TypeScript", "FastAPI", "Firebase", "LangGraph", "LightGBM", "MapLibre GL"],
    description: `Built a full-stack claims workflow with four LangGraph agents for storm intelligence, sensor investigation, claims resolution and compliance, with human approval checkpoints. Trained a LightGBM sensor-fault classifier and used trust-weighted Gaussian Process estimation for farm-level rainfall with uncertainty bounds. Runner-up at Vihaan X in the Prune Sponsorship Track.`,
  },
  {
    name: "MindWell",
    image: "/mindwell.png",
    link: "https://github.com/Surveerssg/MindWell",
    github: "https://github.com/Surveerssg/MindWell",
    type: "Full-Stack Project",
    tech: ["React", "Node.js", "Express", "Firebase", "Gemini API", "FastAPI", "Tailwind CSS"],
    description: `Built a full-stack platform with dual-model Gemini chat, AES-GCM-encrypted session history using PBKDF2 key derivation, and GAD-7, PHQ-9 and PSS-10 assessments. Developed crisis detection with a Gemini second-pass classifier and a FastAPI toxic-BERT service for community-forum toxicity screening.`,
  },
  {
    name: "Does Evidence Attribution Travel?",
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&h=600&fit=crop&auto=format",
    link: "https://github.com/Surveerssg/trustworthy-rag-attribution",
    github: "https://github.com/Surveerssg/trustworthy-rag-attribution",
    type: "Research Project",
    tech: ["Python", "Ollama", "sentence-transformers", "NLI"],
    description: `Co-authored a controlled study of evidence attribution, hallucination detection and refusal across 7 QA datasets, 4 domains and 7 open-weight LLMs (1.5B–32B) on a fixed retrieval pipeline. Found weaker attribution on financial text (0.32–0.39 vs. 0.83–0.93 on general text); built a label-free, number-aware scorer that improved FinanceBench from 0.35 to 0.58.`,
  },
  {
    name: "SpeakUp",
    image: "/siemens.png",
    link: "https://github.com/Surveerssg/Siemens-CodeConnect-2025-",
    github: "https://github.com/Surveerssg/Siemens-CodeConnect-2025-",
    type: "Hackathon Project",
    tech: ["React", "Node.js", "Firebase", "AI/ML"],
    description: `AI-powered speech practice platform for hearing-impaired children featuring interactive games, real-time feedback, and role-based dashboards for families and therapists. Achieved Top 5 among 450+ participating teams in Siemens Code Connect 2025.`,
  },
  {
    name: "CampusNest",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&auto=format",
    link: "https://github.com/Surveerssg/CampusNest",
    github: "https://github.com/Surveerssg/CampusNest",
    type: "Full-Stack Project",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    description: `Built a full-stack rental platform for students to find and for property owners to list their accommodations, featuring an admin panel for property approval. Implemented secure authentication, search filters, and real-time availability updates.`,
  },
  {
    name: "Grocery Price Compare",
    image: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=800&h=600&fit=crop&auto=format",
    link: "https://github.com/Surveerssg/Grocery-Price-Compare-CarDekho-AI-Task-",
    github: "https://github.com/Surveerssg/Grocery-Price-Compare-CarDekho-AI-Task-",
    type: "Web Scraping Project",
    tech: ["React", "Node.js", "Playwright"],
    description: `A web app to compare grocery prices between Blinkit and Instamart. Built with a React frontend and a Node.js/Playwright backend, it bypasses bot protections to scrape real-time pricing for a chosen product, displaying results side-by-side with delivery time estimates.`,
  },
  {
    name: "Satellite Change Detection",
    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=600&fit=crop&auto=format",
    link: "https://github.com/Surveerssg/Satellite-Change-Detection",
    github: "https://github.com/Surveerssg/Satellite-Change-Detection",
    type: "AI/ML Project",
    tech: ["Python", "Streamlit", "Computer Vision"],
    description: `Streamlit Dashboard for a Satellite Change Detection project made as a part of Hardware and Software Tools Workshop Course. Implements computer vision techniques to detect and visualize changes in satellite imagery over time.`,
  },
  {
    name: "URL Shortener",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop&auto=format",
    link: "https://github.com/Surveerssg/URL-Shortener",
    github: "https://github.com/Surveerssg/URL-Shortener",
    type: "Backend Project",
    tech: ["Node.js", "MongoDB", "JWT", "EJS"],
    description: `A Node.js URL shortener with JWT authentication, MongoDB integration, and analytics tracking - showcasing modern backend development practices and secure API design. Features click tracking, custom aliases, and expiration dates.`,
  },
];

const sections = ["home", "about", "projects", "skills", "contact"];

// Shuffle images once and memoize
const shuffledImages = [...images].sort(() => Math.random() - 0.5);

export default function HomePage() {
  const { scrollY } = useScroll();
  const judyScale = useTransform(scrollY, [0, 800], [1, 1.5]);
  const judyOpacity = useTransform(scrollY, [0, 800], [1, 0]);

  const [selected, setSelected] = useState(null);
  const [activeSection, setActiveSection] = useState(sections[0]);
  const [projectsInView, setProjectsInView] = useState(false);
  const [skillsInView, setSkillsInView] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [galleryKey, setGalleryKey] = useState(0); // Force re-render
  
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);


  // Preload project images with better error handling
  useEffect(() => {
    let cancelled = false;
  
    const loadAndDecode = (url, name) =>
      new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = url;
        img.onload = async () => {
          try {
            // wait for browser decode
            await img.decode();
            console.log(`✅ Decoded ${name}`);
          } catch {
            console.warn(`⚠️ Decode skipped for ${name}`);
          }
          resolve();
        };
        img.onerror = () => {
          console.error(`❌ Failed to load ${name}`);
          resolve();
        };
      });
  
    async function preload() {
      console.log("🚀 Starting guaranteed image preload...");
      const start = performance.now();
  
      await Promise.all(projects.map((p) => loadAndDecode(p.image, p.name)));
  
      // Force a full browser paint + GPU sync before render
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 100)));
  
      if (!cancelled) {
        console.log(`✨ All project images ready in ${(performance.now() - start).toFixed(0)}ms`);
        setImagesLoaded(true);
        setGalleryKey((k) => k + 1);
      }
    }
  
    preload();
  
    return () => {
      cancelled = true;
    };
  }, []);
  
  
  

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  // Track active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.3, rootMargin: "-100px 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Lazy load heavy components
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target.id === "projects" && entry.isIntersecting) {
            console.log("🎯 Projects section in view");
            setProjectsInView(true);
          }
          if (entry.target.id === "skills" && entry.isIntersecting) {
            console.log("🎯 Skills section in view");
            setSkillsInView(true);
          }
        });
      },
      { threshold: 0.1, rootMargin: "200px" }
    );

    if (projectsRef.current) observer.observe(projectsRef.current);
    if (skillsRef.current) observer.observe(skillsRef.current);

    return () => observer.disconnect();
  }, []);

  // Memoize project items for CircularGallery
  const projectItems = useMemo(
    () => {
      const items = projects.map((p) => ({ image: p.image, text: p.name }));
      console.log("🔄 Project items memoized:");
      items.forEach((item, i) => {
        console.log(`  ${i + 1}. text: "${item.text}", image: "${item.image}"`);
      });
      return items;
    },
    []
  );

  const handleProjectSelect = useCallback((item) => {
    console.log("🖱️ Project selected:", item);
    const found = projects.find((p) => p.name === (item.name || item.text));
    console.log("📦 Found project data:", found);
    setSelected(found);
  }, []);

  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <div className="bg-gradient-to-b from-[#2a2d3a] via-[#1a1d2e] to-black relative min-h-screen font-sans text-white w-full overflow-x-hidden">
      {/* 🧭 Transparent Floating Header */}
      <header className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[9999] bg-[#4e5166]/40 backdrop-blur-md border-2 border-[#7c90a0]/50 px-8 py-3 rounded-full shadow-xl shadow-[#7c90a0]/20 flex items-center space-x-10">
        {sections.map((id) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={`transition font-medium ${
              activeSection === id
                ? "text-[#7c90a0] scale-105"
                : "text-gray-300 hover:text-[#b5aa9d]"
            }`}
          >
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </button>
        ))}
      </header>

      {/* 🌟 Hero Section */}
      <section 
        id="home"
        className="relative min-h-screen flex flex-col justify-center items-center text-center space-y-6 px-6 bg-gradient-to-b from-[#4e5166]/20 via-[#7c90a0]/10 to-transparent backdrop-blur-sm overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 -z-10 origin-center"
        >
          <motion.div style={{ scale: judyScale, opacity: judyOpacity, width: "100%", height: "100%" }}>
            <WaveField />
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-bold text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] [text-shadow:_2px_2px_8px_rgb(0_0_0_/_80%),_0_0_25px_rgb(124_144_160_/_50%)]"
          style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 25px rgba(124,144,160,0.5), 0 0 40px rgba(0,0,0,0.6)' }}
        >
          Hi, I'm Surveer Singh Guglani
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-xl text-white max-w-2xl leading-relaxed font-medium"
          style={{ textShadow: '2px 2px 10px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.7)' }}
        >
          Computer Science Student & Full-Stack Developer at NSUT, passionate about AI, agentic systems, and building scalable digital solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <Button 
            onClick={() => {
              const projectsSection = document.getElementById('projects');
              if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-[#7c90a0] text-white hover:bg-[#4e5166] font-semibold px-8 py-3 rounded-full mt-6 shadow-[0_0_15px_#7c90a0] cursor-pointer"
          >
            View My Work
          </Button>
        </motion.div>
      </section>

      {/* 👤 About Section */}
      <section
        id="about"
        className="relative py-24 px-6 md:px-20 bg-gradient-to-br from-[#4e5166]/30 via-[#7c90a0]/15 to-[#4e5166]/30 backdrop-blur-sm flex justify-center items-center overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 opacity-60">
          <Silk
            speed={5}
            scale={1}
            color="#7c90a0"
            noiseIntensity={1.5}
            rotation={0}
          />
        </div>
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between w-full max-w-6xl gap-12">
          <div className="flex-shrink-0 w-full md:w-1/2 flex justify-center md:justify-start">
            <ModernProfileCard />
          </div>

          <div className="w-full md:w-1/2 text-center md:text-left space-y-4">
            <h2 className="text-3xl font-bold text-white">About Me</h2>
            <p className="text-gray-300 leading-relaxed">
              Hi, I'm <span className="text-white font-semibold">Surveer Singh Guglani</span>,
              a Computer Science student at Netaji Subhas University of Technology (CGPA: 8.38/10).
              I'm currently a Software Engineering Intern at NatWest Group, where I engineer context-management
              solutions for Amazon Kiro IDE and build automated testing frameworks.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I specialize in full-stack development, agentic AI systems, and RAG-based applications.
              My work spans from building parametric crop-insurance platforms with LangGraph agents
              to researching cross-domain evidence attribution in LLMs. I've solved 700+ DSA problems
              and secured top positions in multiple hackathons including Vihaan X and Siemens Code Connect 2025.
            </p>
          </div>
        </div>
      </section>

      {/* 💻 Projects Section */}
      <section
        ref={projectsRef}
        id="projects"
        className="relative py-24 bg-gradient-to-b from-[#7c90a0]/15 via-[#4e5166]/20 to-[#7c90a0]/15 backdrop-blur-sm flex flex-col items-center justify-center overflow-x-hidden min-h-screen"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#7c90a0] mb-12 text-center drop-shadow-[0_0_10px_#7c90a0]">
          Featured Projects
        </h2>

        <div className="relative w-full flex justify-center items-center px-6 md:px-20 py-12">
          <div className="relative w-full max-w-[1200px] min-h-[600px] md:min-h-[70vh] flex justify-center items-center">
            {(() => {
              if (!projectsInView) {
                return <div className="text-gray-400">Scroll to load projects...</div>;
              }
              
              if (!imagesLoaded) {
                return (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center"
                  >
                    <div className="h-12 w-12 border-b-2 border-[#7c90a0] rounded-full animate-spin" />
                  </motion.div>
                );
              }
              
              return (
                <motion.div
                  key={galleryKey}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1 }}
                  className="w-full h-full flex justify-center items-center"
                >
                  <LightweightGallery 
                    items={projects}
                    onItemClick={handleProjectSelect}
                  />
                </motion.div>
              );
            })()}
          </div>
        </div>

        {/* 🪟 Modal */}
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 transition-all duration-300 p-4"
            onClick={closeModal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="bg-black/60 border border-[#4e5166]/40 rounded-2xl shadow-lg p-8 max-w-5xl w-[90%] flex flex-col md:flex-row gap-8 relative"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <motion.img
                src={selected.image}
                alt={selected.name}
                className="w-full md:w-1/2 rounded-lg object-cover"
                loading="lazy"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              />
              <motion.div 
                className="flex-1 text-gray-200 space-y-4"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h3 className="text-2xl font-semibold text-[#7c90a0]">
                  {selected.name}
                </h3>
                <p className="text-gray-300">{selected.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {selected.tech.map((t, i) => (
                    <motion.span
                      key={t}
                      className="px-3 py-1 bg-[#4e5166]/30 border border-[#7c90a0]/40 text-[#b5aa9d] rounded-full text-sm"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
                <motion.a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-6 text-[#7c90a0] underline hover:text-[#b5aa9d]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  Visit Project →
                </motion.a>
              </motion.div>
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-[#7c90a0] text-2xl"
                onClick={closeModal}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </section>

      {/* ⚙️ Skills Section */}
      <section
        ref={skillsRef}
        id="skills"
        className="relative py-24 bg-gradient-to-b from-[#4e5166]/25 via-[#7c90a0]/15 to-[#4e5166]/25 backdrop-blur-sm flex flex-col items-center justify-center overflow-hidden min-h-screen"
      >
        <div className="absolute top-0 left-0 w-full flex justify-center items-center pointer-events-none py-12">
          <h2 className="relative text-3xl md:text-4xl font-bold text-[#7c90a0] text-center drop-shadow-[0_0_10px_#7c90a0] mb-12">
            Skills & Tools
          </h2>
        </div>

        <div className="relative w-full h-[70vh] sm:h-[80vh] md:h-[100vh] flex justify-center items-center px-4 md:px-10 z-0">
          {skillsInView ? (
            <DomeGallery
              images={shuffledImages}
              fit={0.5}
              padFactor={0.2}
              grayscale={false}
              imageBorderRadius="30px"
              overlayBlurColor="#000000"
            />
          ) : (
            <div className="text-gray-400">Loading skills...</div>
          )}
        </div>
      </section>

      {/* 📬 Contact Section */}
      <section 
        id="contact"
        className="py-24 px-6 md:px-20 text-center bg-gradient-to-t from-[#4e5166]/30 via-[#7c90a0]/20 to-[#4e5166]/30 backdrop-blur-sm"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#7c90a0] mb-8 drop-shadow-[0_0_10px_#7c90a0]">
          Get in Touch
        </h2>
        <p className="text-gray-300 mb-10 max-w-xl mx-auto text-lg">
          Let's collaborate or just have a friendly chat! I'm always open to new opportunities and ideas.
        </p>
        <div className="flex justify-center space-x-10 text-[#7c90a0]">
          <a 
            href="mailto:surveersinghguglani@gmail.com" 
            className="hover:text-[#b5aa9d] transition hover:scale-110"
          >
            <Mail size={30} />
          </a>
          <a 
            href="https://github.com/Surveerssg" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-[#b5aa9d] transition hover:scale-110"
          >
            <Github size={30} />
          </a>
          <a 
            href="https://www.linkedin.com/in/surveer-singh-guglani" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-[#b5aa9d] transition hover:scale-110"
          >
            <Linkedin size={30} />
          </a>
        </div>
      </section>

      {/* 🦋 Footer */}
      <footer className="py-6 text-center border-t-2 border-[#7c90a0]/40 text-gray-300 text-sm md:text-base bg-gradient-to-b from-[#4e5166]/20 to-[#4e5166]/30 backdrop-blur-sm">
        © {new Date().getFullYear()} Surveer Singh Guglani — Built with 💙 using React & Tailwind.
      </footer>
      
      {/* 🌀 Floating Circular Text */}
      <div className="fixed bottom-6 right-6 z-[9999] w-[120px] h-[120px] opacity-80 hover:opacity-100 transition-all duration-300">
        <CircularText
          text="SURVEER • SINGH • GUGLANI • "
          spinDuration={20}
          className="w-full h-full text-[3px]"
          onHover="goBonkers"
        />
      </div>

      <style>
        {`
          html, body {
            overflow-x: hidden;
          }
          canvas {
            display: block;
            width: 100% !important;
            height: 100% !important;
            object-fit: cover;
            margin: 0 auto;
          }

          @media (max-width: 1024px) {
            h1 { font-size: 3rem; }
            h2 { font-size: 2rem; }
          }

          @media (max-width: 768px) {
            section { padding: 4rem 1rem; }
            h1, h2 { font-size: 1.8rem !important; }
            p { font-size: 1rem !important; }
            button { padding: 0.6rem 1.4rem !important; font-size: 0.9rem !important; }
          }

          @media (max-width: 480px) {
            h1, h2 { font-size: 1.5rem !important; }
            section { padding: 3rem 0.5rem; }
            .text-lg { font-size: 0.9rem !important; }
            .text-xl { font-size: 1rem !important; }
            #projects .h-[600px] { height: 400px !important; }
            #skills div[style] { height: 70vh !important; }
          }
        `}
      </style>
    </div>
  );
}