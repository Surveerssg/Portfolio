import { motion, useScroll, useTransform } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Sparkles,
  Award,
  Code2,
  GraduationCap,
  MapPin,
  Calendar,
  ExternalLink,
  Copy,
  Check,
  X,
} from "lucide-react";
import ModernProfileCard from "../components/ModernProfileCard";
import LightweightGallery from "../components/LightweightGallery";
import DomeGallery from "../components/DomeGallery";
import Silk from "../components/Silk";
import CircularText from "../components/CircularText";
import WaveField from "../components/WaveField";
import SceneBackground from "../components/SceneBackground";
import { useState, useEffect, useCallback, useRef } from "react";

const images = [
  // Core Web
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", alt: "HTML5" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain-wordmark.svg", alt: "HTML5 Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", alt: "CSS3" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain-wordmark.svg", alt: "CSS3 Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", alt: "JavaScript" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg", alt: "JavaScript Plain" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", alt: "TypeScript" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg", alt: "TypeScript Plain" },

  // React + Node Ecosystem
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", alt: "React" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original-wordmark.svg", alt: "React Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", alt: "Node.js" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain-wordmark.svg", alt: "Node.js Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", alt: "Express" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original-wordmark.svg", alt: "Express Wordmark" },

  // Firebase & Databases
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", alt: "Firebase" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain-wordmark.svg", alt: "Firebase Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", alt: "MongoDB" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original-wordmark.svg", alt: "MongoDB Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", alt: "MySQL" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg", alt: "MySQL Wordmark" },

  // Styling
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", alt: "Tailwind CSS" },
  { src: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg", alt: "Tailwind CSS Icon" },

  // Languages
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg", alt: "C++" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-plain.svg", alt: "C++ Plain" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", alt: "Python" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original-wordmark.svg", alt: "Python Wordmark" },

  // Tools & DevOps
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", alt: "Git" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain-wordmark.svg", alt: "Git Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", alt: "GitHub" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original-wordmark.svg", alt: "GitHub Wordmark" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", alt: "Docker" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-plain-wordmark.svg", alt: "Docker Wordmark" },

  // API Testing
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg", alt: "Postman" },

  // AI/ML & Frameworks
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
    name: "Dr. Guglani's Dental Centre",
    image: "/dental.webp",
    github: "https://github.com/Surveerssg/Dental-Website",
    demo: "https://www.dentistguglani.com",
    demoLabel: "Live Website",
    type: "Full-Stack Project",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT", "Framer Motion"],
    description: `Production full-stack dental clinic platform built for Dr. Guglani's Multispecialty Dental Centre, showcasing dental treatments and enabling patients to book appointments online with WhatsApp notifications and a JWT-protected admin dashboard.`,
    details: [
      {
        heading: "What it does",
        points: [
          "Patients explore specialized dental services (implants, root canal, orthodontics, cosmetic dentistry, crowns & bridges) with detailed treatment modals.",
          "Multi-step online appointment booking form with service selection and instant WhatsApp integration for direct doctor notifications.",
          "Clinic showcase featuring a lightbox gallery, patient testimonials, FAQs, Google Maps integration, and SEO metadata with sitemap and robots.txt.",
          "Dedicated legal and informational pages including About, Contact, Privacy Policy, and Terms of Service.",
        ],
      },
      {
        heading: "Admin & booking workflow",
        points: [
          "Protected admin panel secured with JWT authentication and bcryptjs password hashing.",
          "Real-time appointment statistics and centralized appointment management interface.",
          "Contact status tracking for each incoming patient appointment request stored in MongoDB Atlas.",
        ],
      },
      {
        heading: "Technical design",
        points: [
          "Frontend built with React 19, Tailwind CSS, React Router v7, Axios, Framer Motion, and Swiper.",
          "RESTful Express.js backend with Mongoose schemas, async error handling, and CORS configuration.",
          "Production deployment split across Vercel (frontend) and Render (backend) with a custom clinic domain.",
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

const experiences = [
  {
    role: "Software Engineer Intern",
    company: "NatWest Group",
    period: "May 2026 – Jul 2026 · 3 mos",
    location: "Gurugram, India · On-site",
    accent: "cyan",
    highlights: [
      "Built a context management framework for Amazon Kiro IDE, packaged as a Kiro Power, using a keyword + RAG hybrid approach (40:60) for selective steering file loading — reducing AI drift and irrelevant context in long coding sessions.",
      "Implemented a hook-based subagent delegation system with context routing, ensuring isolated subagents receive only task-relevant context and inject only summaries back into the main context — cutting token bloat across multi-domain tasks.",
      "Developed a RAG-based persistent memory layer using MiniLM and LanceDB, enabling relevant context injection across sessions and replicating the /clear functionality natively absent in Kiro.",
      "Built a JS/TS static code analysis CLI tool with 25 automated checks across security, testing, documentation, and architecture using spec-driven development in an Agile environment.",
    ],
    tags: ["Python", "TypeScript", "RAG", "LanceDB", "MiniLM", "LLMs", "AI Agents", "Prompt Engineering", "Jira", "Confluence"],
  },
  {
    role: "IT Intern",
    company: "Honda Motorcycle & Scooter India Pvt. Ltd.",
    period: "Jun 2025 – Jul 2025 · 2 mos",
    location: "Manesar, India · On-site",
    accent: "indigo",
    highlights: [
      "Documented the end-to-end setup of an IoT-based KPI monitoring system, covering server provisioning, PLC network integration, ICONICS dashboard deployment, and validation testing.",
      "Co-developed an internal Inventory Management Dashboard for real-time device tracking, firmware update alerts, and PO-based aging insights with dynamic filters and department-level analytics.",
    ],
    tags: ["Streamlit", "Python", "Pandas", "NumPy", "IoT", "ICONICS"],
  },
];

// Deterministic shuffle outside render so React renders stay pure
const shuffledImages = [...images].sort(() => Math.random() - 0.5);

function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55 }}
      className="text-center mb-10 px-4"
    >
      <h2 className="text-3xl sm:text-4xl md:text-[2.65rem] font-bold tracking-tight cyber-text-gradient">
        {title}
      </h2>
      <div className="mx-auto mt-3 h-[2px] w-14 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 shadow-[0_0_12px_rgba(56,189,248,0.45)]" />
      {subtitle && (
        <p className="mt-3 text-slate-400 text-sm md:text-base max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default function HomePage() {
  const { scrollY } = useScroll();
  const waveScale = useTransform(scrollY, [0, 800], [1, 1.45]);
  const waveOpacity = useTransform(scrollY, [0, 800], [1, 0]);

  const [selected, setSelected] = useState(null);
  const [activeSection, setActiveSection] = useState(sections[0]);
  const [projectsInView, setProjectsInView] = useState(false);
  const [skillsInView, setSkillsInView] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [galleryKey, setGalleryKey] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const projectsRef = useRef(null);
  const skillsRef = useRef(null);

  // Preload project images
  useEffect(() => {
    let cancelled = false;

    const loadAndDecode = (url) =>
      new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = url;
        img.onload = async () => {
          try {
            await img.decode();
          } catch {
            // Decode fallback
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    async function preload() {
      await Promise.all(projects.map((p) => loadAndDecode(p.image)));
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 80)));

      if (!cancelled) {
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
      { threshold: 0.25, rootMargin: "-100px 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Lazy load heavy sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target.id === "projects" && entry.isIntersecting) {
            setProjectsInView(true);
          }
          if (entry.target.id === "skills" && entry.isIntersecting) {
            setSkillsInView(true);
          }
        });
      },
      { threshold: 0.05, rootMargin: "250px" }
    );

    if (projectsRef.current) observer.observe(projectsRef.current);
    if (skillsRef.current) observer.observe(skillsRef.current);

    return () => observer.disconnect();
  }, []);

  // Escape key closes modal
  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const handleProjectSelect = useCallback((item) => {
    const found = projects.find((p) => p.name === (item.name || item.text));
    if (found) setSelected(found);
  }, []);

  const closeModal = useCallback(() => setSelected(null), []);

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText("surveersinghguglani@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  }, []);

  return (
    <div
      className="relative min-h-screen font-sans text-slate-100 w-full overflow-x-hidden bg-[#04060e]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(56,189,248,0.14), transparent), radial-gradient(ellipse 60% 40% at 85% 35%, rgba(129,140,248,0.09), transparent), radial-gradient(ellipse 60% 45% at 15% 75%, rgba(34,211,238,0.07), transparent)",
      }}
    >
      {/* Subtle architectural cyber grid */}
      <div className="fixed inset-0 futuristic-grid opacity-60 pointer-events-none z-0" />

      {/* Persistent 3D background scene */}
      <SceneBackground />

      {/* Floating Magnetic Glass Dock Navigation */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-[150] max-w-[95vw]">
        <nav className="flex items-center gap-1 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-full bg-[#070b18]/75 backdrop-blur-2xl border border-cyan-400/20 shadow-[0_12px_40px_rgba(2,6,23,0.85),0_0_25px_rgba(56,189,248,0.12)] overflow-x-auto no-scrollbar">
          {sections.map((id) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`relative px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                  isActive ? "text-white" : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/30 to-indigo-500/30 border border-cyan-400/50 shadow-[0_0_18px_rgba(56,189,248,0.3)] -z-10"
                  />
                )}
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 pb-16 overflow-hidden"
      >
        {/* 3D Particle Wave */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="absolute inset-0 -z-10 origin-center"
          style={{
            maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
          }}
        >
          <motion.div style={{ scale: waveScale, opacity: waveOpacity, width: "100%", height: "100%" }}>
            <WaveField />
          </motion.div>
        </motion.div>

        {/* Live Telemetry Badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#070b18]/80 backdrop-blur-xl border border-cyan-400/30 shadow-[0_0_25px_rgba(56,189,248,0.18)] mb-7"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]" />
          <span className="font-mono text-[11px] sm:text-xs tracking-[0.12em] text-cyan-200">
            NSUT Computer Science · SWE Intern @ NatWest
          </span>
        </motion.div>

        {/* Hero Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight max-w-5xl leading-[1.08]"
        >
          <span className="text-white/95">Hi, I&apos;m </span>
          <span className="cyber-text-gradient drop-shadow-[0_0_32px_rgba(56,189,248,0.35)]">
            Surveer Singh Guglani
          </span>
        </motion.h1>

        {/* Role & Domain Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.85 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-slate-300/95 max-w-2xl leading-relaxed font-normal bg-[#04060e]/45 backdrop-blur-sm px-5 py-2.5 rounded-2xl border border-white/[0.06]"
        >
          Computer Science Engineer &amp; Full-Stack Architect at NSUT — engineering{" "}
          <span className="text-cyan-300 font-medium">Agentic AI systems</span>,{" "}
          <span className="text-indigo-300 font-medium">RAG pipelines</span>, and scalable web products.
        </motion.p>

        {/* Hero Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollToSection("projects")}
            className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 text-slate-950 font-semibold text-sm sm:text-base shadow-[0_0_30px_rgba(56,189,248,0.45)] hover:shadow-[0_0_45px_rgba(56,189,248,0.7)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            <span>Explore Projects</span>
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#070b18]/80 backdrop-blur-xl border border-cyan-400/35 text-slate-100 hover:bg-cyan-400/15 hover:border-cyan-300/60 font-medium text-sm sm:text-base transition-all duration-300 cursor-pointer"
          >
            <Sparkles size={16} className="text-cyan-300" />
            <span>Get in Touch</span>
          </button>
        </motion.div>

        {/* Quick Social Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          className="mt-8 flex items-center gap-3"
        >
          {[
            { href: "https://github.com/Surveerssg", icon: Github, label: "GitHub" },
            { href: "https://www.linkedin.com/in/surveer-singh-guglani", icon: Linkedin, label: "LinkedIn" },
            { href: "mailto:surveersinghguglani@gmail.com", icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={label === "Email" ? undefined : "_blank"}
              rel={label === "Email" ? undefined : "noopener noreferrer"}
              aria-label={label}
              className="p-2.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 hover:bg-cyan-400/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="font-mono text-[10px] tracking-[0.28em] text-slate-400 uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-7 bg-gradient-to-b from-cyan-400 to-transparent"
          />
        </motion.div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="relative z-10 scroll-mt-20 py-14 sm:py-16 px-4 sm:px-8 md:px-16 lg:px-20 flex flex-col justify-center items-center overflow-hidden"
      >
        <div
          className="absolute inset-0 -z-10 opacity-20"
          style={{
            maskImage: "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
          }}
        >
          <Silk speed={4.5} scale={1} color="#38bdf8" noiseIntensity={1.3} rotation={0} />
        </div>

        <SectionHeading
          title="About Me"
          subtitle="Bridging research-grade AI systems and production full-stack engineering."
        />

        <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-6xl gap-10 lg:gap-12">
          <div className="flex-shrink-0 w-full lg:w-[44%] flex justify-center">
            <ModernProfileCard />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="w-full lg:w-[56%] flex flex-col justify-center gap-6"
          >
            <div className="glass-panel rounded-3xl p-7 sm:p-9 space-y-5">
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Hi, I&apos;m <span className="text-cyan-300 font-semibold">Surveer Singh Guglani</span>,
                a Computer Science student at Netaji Subhas University of Technology (CGPA:{" "}
                <span className="font-mono text-white">8.38/10</span>). I&apos;m a Software Engineering
                Intern at <span className="text-white font-semibold">NatWest Group</span>, where I engineer
                context-management solutions for Amazon Kiro IDE and build automated static analysis tooling.
              </p>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                I specialize in full-stack development, agentic AI systems, and RAG-based applications.
                My work spans from building parametric crop-insurance platforms with LangGraph agents and
                production healthcare/clinic platforms to researching cross-domain evidence attribution in LLMs.
              </p>
            </div>

            {/* Highlight Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-panel rounded-2xl p-4 hover:border-cyan-400/40 transition-colors">
                <GraduationCap size={18} className="text-cyan-400 mb-2.5" />
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">Education</p>
                <p className="text-sm font-semibold text-white mt-1">B.Tech CS @ NSUT</p>
                <p className="text-xs text-cyan-300/80 font-mono mt-0.5">8.38 / 10 CGPA</p>
              </div>

              <div className="glass-panel rounded-2xl p-4 hover:border-indigo-400/40 transition-colors">
                <Code2 size={18} className="text-indigo-400 mb-2.5" />
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">Algorithms</p>
                <p className="text-sm font-semibold text-white mt-1">700+ DSA Solved</p>
                <p className="text-xs text-indigo-300/80 font-mono mt-0.5">Systems &amp; CP</p>
              </div>

              <div className="glass-panel rounded-2xl p-4 hover:border-violet-400/40 transition-colors">
                <Award size={18} className="text-violet-400 mb-2.5" />
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">Hackathons</p>
                <p className="text-sm font-semibold text-white mt-1">Vihaan X Runner-Up</p>
                <p className="text-xs text-violet-300/80 font-mono mt-0.5">Siemens Top 5 / 450+</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="relative z-10 scroll-mt-20 py-14 sm:py-16 px-4 sm:px-8 md:px-16 lg:px-20 flex flex-col items-center overflow-hidden"
      >
        <SectionHeading
          title="Experience"
          subtitle="Engineering agentic developer tools, enterprise IoT systems, and internal platforms."
        />

        <div className="relative w-full max-w-4xl">
          {/* Glowing vertical timeline rail */}
          <div className="hidden md:block absolute left-6 top-4 bottom-4 w-[1px] bg-gradient-to-b from-cyan-400/60 via-indigo-400/40 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative md:pl-16"
              >
                {/* Orbital timeline node */}
                <div className="hidden md:flex absolute left-[17px] top-8 w-4 h-4 rounded-full bg-[#04060e] border-2 border-cyan-400 items-center justify-center shadow-[0_0_15px_#38bdf8]">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
                </div>

                <div className="glass-panel rounded-3xl p-6 sm:p-8 hover:border-cyan-400/35 transition-all duration-300 group relative overflow-hidden">
                  {/* Top subtle sheen */}
                  <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-6">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {exp.role}
                      </h3>
                      <p className="text-cyan-300 font-semibold mt-1">{exp.company}</p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/25 font-mono text-xs text-cyan-200 w-fit">
                        <Calendar size={12} /> {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <MapPin size={12} className="text-indigo-400" /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-3 text-slate-300 text-sm leading-relaxed">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="text-cyan-400 mt-0.5 shrink-0 font-mono text-xs">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-white/[0.06]">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-white/[0.04] border border-cyan-400/20 text-cyan-100/85 font-mono rounded-full text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        ref={projectsRef}
        id="projects"
        className="relative z-10 scroll-mt-20 py-14 sm:py-16 flex flex-col items-center justify-center overflow-x-hidden"
      >
        <SectionHeading
          title="Featured Projects"
          subtitle="Agentic AI systems, RAG research, and full-stack applications shipped to production."
        />

        <div className="relative w-full flex justify-center items-center px-3 sm:px-6 md:px-12 py-2">
          <div className="relative w-full max-w-[1220px] flex justify-center items-center min-h-[420px]">
            {(() => {
              if (!projectsInView) {
                return (
                  <div className="font-mono text-xs tracking-widest text-cyan-300/70 uppercase">
                    Initializing project showcase...
                  </div>
                );
              }

              if (!imagesLoaded) {
                return (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center gap-3"
                  >
                    <div className="h-10 w-10 border-2 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin" />
                    <span className="font-mono text-xs text-slate-400 tracking-wider">
                      LOADING VISUALS...
                    </span>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={galleryKey}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="w-full flex justify-center items-center"
                >
                  <LightweightGallery items={projects} onItemClick={handleProjectSelect} />
                </motion.div>
              );
            })()}
          </div>
        </div>

        {/* Futuristic Project Quick-View Modal */}
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex justify-center items-center z-[200] p-4"
            onClick={closeModal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="glass-panel rounded-3xl p-6 sm:p-8 max-w-4xl w-full flex flex-col md:flex-row gap-7 relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.92, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 24 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <img
                src={selected.image}
                alt={selected.name}
                className="w-full md:w-1/2 aspect-video md:aspect-auto rounded-2xl object-cover border border-cyan-400/25"
                loading="lazy"
              />
              <div className="flex-1 text-slate-200 space-y-4 flex flex-col justify-center">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-cyan-300">
                    {selected.type}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">{selected.name}</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{selected.description}</p>
                <div className="flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-white/[0.04] border border-cyan-400/25 text-cyan-100 font-mono rounded-full text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  {selected.github && (
                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.05] border border-white/15 text-slate-200 rounded-full hover:bg-white/10 hover:text-white transition text-sm font-medium"
                    >
                      <Github size={15} /> GitHub
                    </a>
                  )}
                  {selected.demo && (
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500/25 to-indigo-500/25 border border-cyan-400/50 text-white rounded-full hover:from-cyan-500/45 hover:to-indigo-500/45 transition text-sm font-medium"
                    >
                      <ExternalLink size={15} className="text-cyan-300" /> {selected.demoLabel || "Live Demo"}
                    </a>
                  )}
                </div>
              </div>
              <button
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                onClick={closeModal}
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </section>

      {/* Skills Section */}
      <section
        ref={skillsRef}
        id="skills"
        className="relative z-10 scroll-mt-20 py-14 sm:py-16 flex flex-col items-center justify-center overflow-hidden"
      >
        <SectionHeading
          title="Skills & Tools"
          subtitle="Drag the orbital sphere to explore languages, frameworks, databases, and AI tooling."
        />

        {/* Ambient orbital glow behind DomeGallery */}
        <div
          className="relative w-full h-[460px] sm:h-[540px] md:h-[600px] flex justify-center items-center px-4 md:px-10 z-0"
          style={{
            maskImage: "radial-gradient(ellipse 80% 78% at 50% 50%, black 55%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 78% at 50% 50%, black 55%, transparent 100%)",
          }}
        >
          <div
            className="absolute w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] rounded-full blur-[120px] opacity-25 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(56,189,248,0.5) 0%, rgba(129,140,248,0.3) 50%, transparent 75%)",
            }}
          />
          {skillsInView ? (
            <DomeGallery
              images={shuffledImages}
              fit={0.5}
              padFactor={0.2}
              grayscale={false}
              imageBorderRadius="30px"
              overlayBlurColor="transparent"
            />
          ) : (
            <div className="font-mono text-xs tracking-widest text-cyan-300/70 uppercase">
              Loading orbital matrix...
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 scroll-mt-20 py-14 sm:py-16 pb-20 px-4 sm:px-8 md:px-16">
        <SectionHeading
          title="Get in Touch"
          subtitle="Open to impactful engineering roles, AI research collaborations, and ambitious builds."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="max-w-4xl mx-auto glass-panel rounded-3xl p-6 sm:p-10 relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-cyan-500/15 blur-[90px] pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-indigo-500/15 blur-[90px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Email Card */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 p-5 flex flex-col justify-between gap-4 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-cyan-400/15 text-cyan-300">
                  <Mail size={20} />
                </div>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 hover:bg-cyan-400/20 text-[11px] font-mono text-slate-300 hover:text-cyan-200 transition cursor-pointer"
                >
                  {copiedEmail ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  {copiedEmail ? "COPIED" : "COPY"}
                </button>
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400 uppercase tracking-wider">Email</p>
                <a
                  href="mailto:surveersinghguglani@gmail.com"
                  className="text-sm font-semibold text-white hover:text-cyan-300 transition break-all mt-1 block"
                >
                  surveersinghguglani@gmail.com
                </a>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href="https://github.com/Surveerssg"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 p-5 flex flex-col justify-between gap-4 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-white/10 text-white group-hover:text-cyan-300 transition-colors">
                  <Github size={20} />
                </div>
                <ExternalLink size={15} className="text-slate-500 group-hover:text-cyan-300 transition-colors" />
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400 uppercase tracking-wider">GitHub</p>
                <p className="text-sm font-semibold text-white group-hover:text-cyan-300 transition mt-1">
                  @Surveerssg
                </p>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/surveer-singh-guglani"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-indigo-400/40 p-5 flex flex-col justify-between gap-4 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-indigo-400/15 text-indigo-300">
                  <Linkedin size={20} />
                </div>
                <ExternalLink size={15} className="text-slate-500 group-hover:text-indigo-300 transition-colors" />
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400 uppercase tracking-wider">LinkedIn</p>
                <p className="text-sm font-semibold text-white group-hover:text-indigo-300 transition mt-1">
                  surveer-singh-guglani
                </p>
              </div>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-6 text-center border-t border-cyan-400/15 bg-[#04060e]/80 backdrop-blur-md">
        <p className="font-mono text-xs sm:text-sm text-slate-400 tracking-wide">
          © {new Date().getFullYear()} <span className="text-cyan-300">Surveer Singh Guglani</span> · Crafted with React, Three.js &amp; Tailwind
        </p>
      </footer>

      {/* Floating Circular Text (desktop & tablet) */}
      <div className="hidden sm:block fixed bottom-6 right-6 z-[120] w-[112px] h-[112px] opacity-75 hover:opacity-100 transition-all duration-300">
        <CircularText
          text="SURVEER • SINGH • GUGLANI • "
          spinDuration={20}
          className="w-full h-full text-cyan-200/80"
          onHover="goBonkers"
        />
      </div>

      <style>
        {`
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          canvas {
            display: block;
            width: 100% !important;
            height: 100% !important;
            object-fit: cover;
            margin: 0 auto;
          }
        `}
      </style>
    </div>
  );
}
