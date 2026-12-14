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
import SceneBackground from "../components/SceneBackground";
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
    github: "https://github.com/AryanNegi05/FarmSettle",
    demo: "https://farm-settle-deploy.vercel.app",
    type: "Agentic AI Project",
    tech: ["React", "TypeScript", "FastAPI", "Firebase", "LangGraph", "LightGBM", "MapLibre GL"],
    description: `Parametric crop-insurance platform with four LangGraph AI agents that investigate storm events, classify sensor faults, calculate payouts deterministically, and enforce compliance — all with human approval checkpoints. Runner-up at Vihaan X, Prune Sponsorship Track.`,
    details: [
      {
        heading: "What it does",
        points: [
          "Farmers trace their own farm boundary on a live satellite map; area is auto-calculated from the polygon.",
          "Insurers issue parametric policies with per-farm rainfall trigger and full-payout thresholds.",
          "Six weather scenario presets drive a moving storm engine and 18 simulated sensors.",
          "A deterministic payout formula calculates claim amounts — the LLM only explains the result, never decides it.",
          "Simulated payments with idempotency keys prevent duplicate disbursements at the database level.",
        ],
      },
      {
        heading: "AI & ML pipeline",
        points: [
          "LightGBM sensor-fault classifier distinguishes normal, spike, stuck, drift, dead, and genuine localised rainfall readings, assigning each sensor a trust score.",
          "Gaussian Process / Kriging spatial estimation produces per-farm rainfall with uncertainty bounds, weighted by sensor trust.",
          "Four LangGraph agents in sequence: Storm Intelligence → Sensor Investigation → Claims Resolution → Compliance & Audit.",
          "Each agent gets shared state and typed inputs/outputs; human approval is required before any payment is dispatched.",
        ],
      },
      {
        heading: "Key features",
        points: [
          "3D Command Centre: extruded farm polygons on a MapLibre GL map, coloured by risk level, updating in under 100 ms.",
          "Basis Risk Monitor: scatter plot and per-farm badges showing where the rainfall index may diverge from actual crop conditions.",
          "Real-data replay of IMD district rainfall for Maharashtra under India's RWBCIS insurance scheme rules.",
          "Full audit trail with CSV export of every decision, payment, and agent run — including Razorpay order IDs.",
          "In-app farmer notifications derived from claim history with no external service required.",
        ],
      },
      {
        heading: "Roles",
        points: [
          "Farmer: register farms by tracing boundaries, view policies and claim status, manage payout bank account.",
          "Insurer: access Command Centre, run agent investigations, approve or reject claims, dispatch simulated payments.",
          "Auditor: read-only access to full audit trail, decisions tab, payments tab, and agent run history.",
          "Admin: full platform access with live stats dashboard and decision activity chart.",
        ],
      },
    ],
  },
  {
    name: "MindWell",
    image: "/mindwell.png",
    github: "https://github.com/Surveerssg/MindWell",
    demo: "https://mind-well-beta.vercel.app/",
    type: "Full-Stack Project",
    tech: ["React", "Node.js", "Express", "Firebase", "Gemini API", "FastAPI", "Tailwind CSS"],
    description: `A mental wellness platform with an encrypted AI chatbot, clinically validated mood assessments, a moderated community forum, and connections to mental health professionals. Built with a dual-role system for students and therapists.`,
    details: [
      {
        heading: "What it does",
        points: [
          "24/7 AI chatbot powered by dual-model Gemini for empathetic conversational support.",
          "Clinically validated assessments: GAD-7 (anxiety), PHQ-9 (depression), and PSS-10 (stress) with AI-driven score interpretation.",
          "Community forum for anonymous or open sharing, with dual-layer moderation.",
          "Professional connection system: students request psychiatrist consultations, therapists manage assigned patients via their own dashboard.",
        ],
      },
      {
        heading: "Security & moderation",
        points: [
          "Chat sessions encrypted with AES-GCM using PBKDF2 key derivation — sessions are private even from the server.",
          "Crisis detection: a Gemini second-pass classifier scans chat messages for high-risk content and escalates appropriately.",
          "Community posts screened by a FastAPI toxic-BERT service before going live, plus a user reporting system for spam, hate speech, and harassment.",
          "Role-based protected routes for students, psychiatrists, and admins.",
        ],
      },
      {
        heading: "Key features",
        points: [
          "Encrypted session history so users can review past conversations securely.",
          "Resource library of personalised mental health articles and tools, surfaced based on mood assessment results.",
          "Psychiatrist dashboard for managing patient lists, session notes, and consultation requests.",
          "Admin panel for reviewing community reports and managing flagged content.",
        ],
      },
    ],
  },
  {
    name: "Does Evidence Attribution Travel?",
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&h=600&fit=crop&auto=format",
    github: "https://github.com/Surveerssg/trustworthy-rag-attribution",
    demo: null,
    type: "Research Project",
    tech: ["Python", "Ollama", "sentence-transformers", "NLI"],
    description: `A controlled cross-domain study of RAG attribution, hallucination detection, and refusal across 7 QA datasets, 4 domains, and 7 open-weight LLMs run on Kaggle's free GPU tier. Co-authored at NSUT.`,
    details: [
      {
        heading: "What it studies",
        points: [
          "One fixed RAG pipeline applied across General (HotpotQA, SQuAD 2.0), Medical (PubMedQA, BioASQ), Legal (CUAD), and Financial (FinanceBench, TAT-QA) domains.",
          "Seven open-weight models from 1.5B to 32B parameters: Qwen2.5, Llama-3.1-8B, Phi-4, Mistral-Small-24B, Gemma-3-27B — all run in 4-bit via Ollama.",
          "Every question asked with the gold passage guaranteed (oracle) and with it removed — separating retrieval errors from generation errors.",
          "Pre-registered hypotheses written before each run, with every verdict including negative results recorded.",
        ],
      },
      {
        heading: "Main findings",
        points: [
          "Sentence-to-passage attribution collapses on financial documents: scores of 0.32–0.39 on FinanceBench vs 0.83–0.93 on general text across all seven models.",
          "Root cause: PDF tables produce one-cell fragments that break similarity scoring, and NLI cannot verify computed figures.",
          "A label-free, number-aware scorer built to fix this raised FinanceBench attribution from 0.35 to 0.58, confirmed on held-out TAT-QA (0.51 → 0.75) with no regression on other domains.",
          "Refusal improves with model size (balanced accuracy 0.54 at 1.5B, 0.77–0.83 at 14–32B) but over-refusal does not scale.",
          "LLM judges (8B and 32B) are the most accurate attributors at 0.69–0.79 on finance; the 32B judge is no better than the 8B.",
        ],
      },
      {
        heading: "Engineering decisions",
        points: [
          "No LangChain or LlamaIndex — every step of the pipeline is visible and controlled to avoid hidden prompts confounding results.",
          "Retrieval precomputed once so all models see identical passages; differences come purely from the generator.",
          "Chunks of 180 words with one-sentence overlap, matched to all-MiniLM-L6-v2's 256 word-piece limit.",
          "Full result tables in CSV available in the repo; raw model answers (~0.8 GB) available from the authors on request.",
        ],
      },
    ],
  },
  {
    name: "SpeakUp",
    image: "/siemens.png",
    github: "https://github.com/Surveerssg/Siemens-CodeConnect-2025-",
    demo: "https://rococo-cobbler-2ce0a4.netlify.app",
    type: "Hackathon Project",
    tech: ["React", "Firebase", "Framer Motion", "Recharts"],
    description: `AI-powered speech practice platform for hearing-impaired children, with interactive games, real-time feedback, and role-based dashboards for children, parents, and therapists. Top 5 among 450+ teams at Siemens Code Connect 2025.`,
    details: [
      {
        heading: "For children",
        points: [
          "Three interactive speech practice games: Word Match (match words to pictures), Balloon Pop (pop balloons by saying words correctly), and Treasure Hunt (complete word challenges to find treasures).",
          "XP, badges, and daily streaks to keep practice engaging.",
          "Animated avatars that react to performance in real time.",
          "Visual progress charts showing improvement over time.",
          "Customisable difficulty levels and achievable speech goals.",
        ],
      },
      {
        heading: "For parents & therapists",
        points: [
          "Parent dashboard for real-time progress monitoring, goal assignment, and milestone notes.",
          "Therapist professional dashboard for managing multiple patients, documenting session notes, and reviewing detailed speech analytics.",
          "AI-powered therapy recommendations based on a child's practice history.",
          "Exportable progress reports for sharing between families and professionals.",
        ],
      },
      {
        heading: "Technical design",
        points: [
          "Firebase Authentication and Firestore for real-time data sync across child, parent, and therapist accounts.",
          "Recharts for progress visualisation dashboards.",
          "Framer Motion for fluid, child-friendly animations.",
          "Speech-to-text pipeline designed for Whisper API integration; MFCC/DTW scoring planned for pronunciation assessment.",
        ],
      },
    ],
  },
  {
    name: "CampusNest",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&auto=format",
    github: "https://github.com/Surveerssg/CampusNest",
    demo: "https://campus-nest-sepia.vercel.app",
    type: "Full-Stack Project",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    description: `A full-stack student accommodation platform where students find PGs and flats, landlords manage listings, and admins approve properties — with Google OAuth, rich filtering, and a complete booking workflow.`,
    details: [
      {
        heading: "What it does",
        points: [
          "Students browse, filter, and book accommodations near campus with search by price, location, amenities, room type, occupancy, and rating.",
          "Landlords list and manage properties, upload photos via file or link, and approve or reject student booking requests.",
          "Admins review pending listings, approve or reject them, and access a live analytics dashboard covering users, listings, bookings, most-booked areas, and top-rated PGs.",
          "Complete booking lifecycle: students book, modify, or cancel; landlords respond; both sides see real-time status.",
        ],
      },
      {
        heading: "Key features",
        points: [
          "Three distinct dashboards — student, landlord, and admin — each with tailored permissions and views.",
          "Google OAuth login for both students and landlords alongside standard JWT authentication.",
          "Property approval workflow: listings are pending until an admin explicitly approves them.",
          "Rich property cards with photos, amenities checklist, lease terms, room types, occupancy limits, and user ratings.",
          "Admin analytics: real-time stats on user growth, booking volume, top areas, and highest-rated properties.",
        ],
      },
      {
        heading: "Technical design",
        points: [
          "RESTful Express API with centralised error handling, JWT auth middleware, and bcrypt password storage.",
          "MongoDB with Mongoose for schema design; AWS S3 SDK used for image upload storage.",
          "Nodemailer integration for booking confirmation emails.",
          "Mock property data seeded from a real NSUT-area dataset for demo purposes.",
        ],
      },
    ],
  },
  {
    name: "Grocery Price Compare",
    image: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=800&h=600&fit=crop&auto=format",
    github: "https://github.com/Surveerssg/Grocery-Price-Compare-CarDekho-AI-Task-",
    demo: null,
    type: "Web Scraping Project",
    tech: ["React", "Node.js", "Playwright"],
    description: `Search a grocery item once and see matching listings from both Blinkit and Instamart side by side. Uses Playwright to drive a real headless browser, bypassing Cloudflare bot protection on Blinkit.`,
    details: [
      {
        heading: "What it does",
        points: [
          "Single search bar: type a product and a delivery location, get a side-by-side price comparison from Blinkit and Instamart.",
          "Both scrapers run concurrently with Promise.allSettled — one platform being slow or blocked doesn't hold up the other.",
          "Results show product name, quantity, price, and delivery time estimate from each platform.",
          "2-minute in-memory cache so repeat demo searches are instant and neither site is hammered on every keystroke.",
        ],
      },
      {
        heading: "Technical design",
        points: [
          "Playwright drives a real headless Chromium browser to bypass Cloudflare on Blinkit — the location-set flow and product extraction are grounded in a real playwright codegen trace.",
          "A generic JSON miner walks whatever JSON payload the site's frontend receives and extracts anything shaped like a product, rather than hard-coding a response path that breaks when the site changes.",
          "Falls back to scraping rendered text for a ₹<number> pattern if no structured JSON is captured.",
          "A matcher service decides whether a Blinkit and Instamart listing are the same product before pairing them.",
        ],
      },
    ],
  },
  {
    name: "Satellite Change Detection",
    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=600&fit=crop&auto=format",
    github: "https://github.com/Surveerssg/Satellite-Change-Detection",
    demo: null,
    type: "AI/ML Project",
    tech: ["Python", "Streamlit", "Computer Vision", "OpenCV"],
    description: `Streamlit dashboard for detecting and visualising changes between pairs of satellite images. Built for a Hardware and Software Tools Workshop course using classical computer vision techniques.`,
    details: [
      {
        heading: "What it does",
        points: [
          "Upload two satellite images of the same location taken at different times and detect pixel-level changes between them.",
          "Visualises change maps with colour-coded overlays showing areas of significant difference.",
          "Supports preprocessing steps including image alignment, normalisation, and noise filtering before comparison.",
          "Built as an interactive Streamlit dashboard with sliders for tuning detection thresholds in real time.",
        ],
      },
      {
        heading: "Technical approach",
        points: [
          "Classical computer vision pipeline: image registration to align the two inputs, then per-pixel difference computation.",
          "Thresholding and morphological operations to filter noise and isolate meaningful change regions.",
          "Change masks rendered as colour overlays on the original imagery for intuitive visual interpretation.",
        ],
      },
    ],
  },
  {
    name: "URL Shortener",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop&auto=format",
    github: "https://github.com/Surveerssg/URL-Shortener",
    demo: "https://url-shortener-n95u.onrender.com",
    type: "Backend Project",
    tech: ["Node.js", "MongoDB", "JWT", "EJS"],
    description: `A backend-focused URL shortening service with JWT authentication, click analytics, and dual browser/API client support — built to demonstrate RESTful API design, MVC architecture, and security best practices.`,
    details: [
      {
        heading: "What it does",
        points: [
          "Shorten any URL to a collision-resistant short ID generated with nano-id.",
          "Every redirect is tracked: visit history with timestamps stored per short URL.",
          "Click analytics dashboard shows total visits and access patterns per link.",
          "Users can create and manage their own links after signing up.",
        ],
      },
      {
        heading: "Authentication",
        points: [
          "JWT-based authentication supporting both browser clients (HTTP-only cookies) and API clients (Bearer token header) through a single flexible middleware.",
          "Passwords hashed with bcrypt; sessions managed securely with proper token validation and expiry.",
          "Protected routes ensure users can only access and manage their own links.",
        ],
      },
      {
        heading: "Technical design",
        points: [
          "MVC architecture: separate controllers, models, routes, middleware, and service layers.",
          "MongoDB schema stores short ID, redirect URL, visit history array, and the creating user's reference.",
          "Collision checking on ID generation; configurable ID length and character set.",
          "Security headers, XSS and CSRF protection, and rate limiting implemented.",
        ],
      },
    ],
  },
];

const sections = ["home", "about", "experience", "projects", "skills", "contact"];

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
    <div className="relative min-h-screen font-sans text-white w-full overflow-x-hidden" style={{ background: "linear-gradient(180deg, #2a2d3a 0%, #1e2130 15%, #191c2a 30%, #161926 50%, #111420 70%, #0c0e18 85%, #080a12 100%)" }}>

      {/* 🌌 Persistent 3D background scene */}
      <SceneBackground />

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
        className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center space-y-6 px-6 overflow-hidden">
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
        className="relative z-10 py-24 px-6 md:px-20 flex justify-center items-center overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 opacity-30" style={{ maskImage: "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)" }}>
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

      {/* 💼 Experience Section */}
      <section
        id="experience"
        className="relative z-10 py-24 px-6 md:px-20 flex flex-col items-center overflow-hidden"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#7c90a0] mb-16 text-center drop-shadow-[0_0_10px_#7c90a0]">
          Experience
        </h2>

        <div className="w-full max-w-4xl space-y-8">

          {/* NatWest */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl border border-[#7c90a0]/20 bg-white/[0.03] p-8 backdrop-blur-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
              <div>
                <h3 className="text-xl font-semibold text-white">Software Engineer Intern</h3>
                <p className="text-[#7c90a0] font-medium mt-0.5">NatWest Group</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-gray-400 text-sm">May 2026 – Jul 2026 · 3 mos</p>
                <p className="text-gray-500 text-sm">Gurugram, India · On-site</p>
              </div>
            </div>

            <ul className="space-y-3 text-gray-300 text-sm leading-relaxed">
              <li className="flex gap-2">
                <span className="text-[#7c90a0] mt-0.5 shrink-0">▸</span>
                <span>Built a context management framework for Amazon Kiro IDE, packaged as a Kiro Power, using a keyword + RAG hybrid approach (40:60) for selective steering file loading — reducing AI drift and irrelevant context in long coding sessions.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#7c90a0] mt-0.5 shrink-0">▸</span>
                <span>Implemented a hook-based subagent delegation system with context routing, ensuring isolated subagents receive only task-relevant context and inject only summaries back into the main context — cutting token bloat across multi-domain tasks.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#7c90a0] mt-0.5 shrink-0">▸</span>
                <span>Developed a RAG-based persistent memory layer using MiniLM and LanceDB, enabling relevant context injection across sessions and replicating the <code className="text-[#b5aa9d] bg-white/5 px-1 rounded">/clear</code> functionality natively absent in Kiro.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#7c90a0] mt-0.5 shrink-0">▸</span>
                <span>Built a JS/TS static code analysis CLI tool with 25 automated checks across security, testing, documentation, and architecture using spec-driven development in an Agile environment.</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-2 mt-6">
              {["Python", "TypeScript", "RAG", "LanceDB", "MiniLM", "LLMs", "AI Agents", "Prompt Engineering", "Jira", "Confluence"].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-[#4e5166]/30 border border-[#7c90a0]/30 text-[#b5aa9d] rounded-full text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Honda */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative rounded-2xl border border-[#7c90a0]/20 bg-white/[0.03] p-8 backdrop-blur-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
              <div>
                <h3 className="text-xl font-semibold text-white">IT Intern</h3>
                <p className="text-[#7c90a0] font-medium mt-0.5">Honda Motorcycle & Scooter India Pvt. Ltd.</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-gray-400 text-sm">Jun 2025 – Jul 2025 · 2 mos</p>
                <p className="text-gray-500 text-sm">Manesar, India · On-site</p>
              </div>
            </div>

            <ul className="space-y-3 text-gray-300 text-sm leading-relaxed">
              <li className="flex gap-2">
                <span className="text-[#7c90a0] mt-0.5 shrink-0">▸</span>
                <span>Documented the end-to-end setup of an IoT-based KPI monitoring system, covering server provisioning, PLC network integration, ICONICS dashboard deployment, and validation testing.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#7c90a0] mt-0.5 shrink-0">▸</span>
                <span>Co-developed an internal Inventory Management Dashboard for real-time device tracking, firmware update alerts, and PO-based aging insights with dynamic filters and department-level analytics.</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-2 mt-6">
              {["Streamlit", "Python", "Pandas", "NumPy", "IoT", "ICONICS"].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-[#4e5166]/30 border border-[#7c90a0]/30 text-[#b5aa9d] rounded-full text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* 💻 Projects Section */}
      <section
        ref={projectsRef}
        id="projects"
        className="relative z-10 py-24 flex flex-col items-center justify-center overflow-x-hidden min-h-screen"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#7c90a0] mb-12 text-center drop-shadow-[0_0_10px_#7c90a0]">
          Featured Projects
        </h2>

        <div className="relative w-full flex justify-center items-center px-6 md:px-20 py-4">
          <div className="relative w-full max-w-[1200px] flex justify-center items-center">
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
                <motion.div
                  className="flex flex-wrap gap-4 mt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#4e5166]/40 border border-[#7c90a0]/50 text-[#7c90a0] rounded-full hover:bg-[#4e5166]/70 hover:text-[#b5aa9d] transition text-sm font-medium"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg>
                    GitHub
                  </a>
                  {selected.demo && (
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#7c90a0]/20 border border-[#7c90a0]/60 text-[#7c90a0] rounded-full hover:bg-[#7c90a0]/40 hover:text-white transition text-sm font-medium"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                      Live Demo
                    </a>
                  )}
                </motion.div>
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
        className="relative z-10 py-24 flex flex-col items-center justify-center overflow-hidden min-h-screen"
      >
        <h2 className="relative text-3xl md:text-4xl font-bold text-[#7c90a0] text-center drop-shadow-[0_0_10px_#7c90a0] mb-16 z-10">
          Skills & Tools
        </h2>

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
        className="relative z-10 py-24 px-6 md:px-20 text-center"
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
      <footer className="relative z-10 py-6 text-center border-t border-[#7c90a0]/20 text-gray-400 text-sm md:text-base">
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