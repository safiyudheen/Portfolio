import image_ChatGPT_Image_Aug_16__2026__11_29_52_PM_1 from '@/imports/ChatGPT_Image_Aug_16__2026__11_29_52_PM_1.png'
import image_ChatGPT_Image_Aug_16__2026__08_32_29_PM_1__1_ from '@/imports/ChatGPT_Image_Aug_16__2026__08_32_29_PM_1__1_.png'
import { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useParams } from "react-router";
import grabgoImg from "@/imports/grabgo.jpg";
import grubgoThumbnail from "@/imports/ChatGPT_Image_Aug_16__2026__08_32_29_PM_1.png";
const resumePdf = `${import.meta.env.BASE_URL}Resume_Safiyudheen.pdf`;
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Download,
  Menu,
  X,
  ChevronDown,
  Send,
  Mail,
  ArrowUpRight,
  ArrowLeft,
  Sun,
  Moon,
} from "lucide-react";
import { createContext, useContext, type ReactNode } from "react";
import { GrubGoCaseStudyContent } from "./GrubGoCaseStudy";
import { NxtBankCaseStudyContent } from "./NxtBankCaseStudy";
import { RubBankCaseStudyContent } from "./RubBankCaseStudy";
import imgRubBankCover from "@/imports/Frame_20528__1_.png";
import imgRubBankCoverMobile from "@/imports/Frame_20559.png";
import imgGrubGoDesktopCover from "@/imports/ChatGPT_Image_Aug_16__2026__11_29_52_PM_1__1_.png";

// ─── Theme ────────────────────────────────────────────────────────────────────

const ThemeContext = createContext<{ dark: boolean; toggle: () => void }>({
  dark: false,
  toggle: () => {},
});

function useTheme() {
  return useContext(ThemeContext);
}

function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return true;
    const stored = localStorage.getItem("theme");
    if (stored) return stored === "dark";
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const toggle = () => setDark((v) => !v);

  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ─── Types & Data ──────────────────────────────────────────────────────────────

const DISC_CATEGORIES = ["Product Design", "Marketing & Branding", "Motion Graphics", "Architecture"] as const;
const TABS = ["Featured Projects", ...DISC_CATEGORIES] as const;
type DisciplineCategory = typeof DISC_CATEGORIES[number];
type Tab = typeof TABS[number];

interface Project {
  id: number;
  title: string;
  subtitle: string;
  industry: string;
  discipline: string;
  role: string;
  year: string;
  outcome: string;
  category: DisciplineCategory;
  featured: boolean;
  featuredSpan: "large" | "medium";
  image: string;
  imagePosition?: string;
  tags: string[];
  tools: string[];
  behanceUrl?: string;
}

// ─── Real projects from Behance (behance.net/safiyudheen) ────────────────────

const PROJECTS: Project[] = [
  // ── Product Design (6) ──────────────────────────────────────────────────────
  {
    id: 1,
    title: "GrubGo — Food Truck App",
    subtitle: "End-to-end UX case study for a food truck discovery and ordering experience.",
    industry: "Food & Beverage",
    discipline: "UX / Product Design",
    role: "UX Designer",
    year: "2023",
    outcome: "Full case study — research, wireframes, high-fidelity prototype and usability testing",
    category: "Product Design",
    featured: true,
    featuredSpan: "large",
    image: grubgoThumbnail,
    imagePosition: "right center",
    tags: ["Case Study", "UX Research", "Prototyping", "Figma"],
    tools: ["Figma", "FigJam", "Maze"],
    behanceUrl: "https://www.behance.net/gallery/167162795/UI-UX-Case-Study-FoodTruck-App",
  },
  {
    id: 3,
    title: "RUB Bank",
    subtitle: "Mobile banking app — account management, transfers and transaction history.",
    industry: "Financial Technology",
    discipline: "UX / Product Design",
    role: "UX Designer",
    year: "2023",
    outcome: "Complete app design with design system and component library",
    category: "Product Design",
    featured: true,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=560&fit=crop&auto=format",
    tags: ["FinTech", "Mobile App", "Design System"],
    tools: ["Figma", "Adobe Illustrator"],
    behanceUrl: "https://www.behance.net/gallery/175593659/RUB-Mobile-Banking-App",
  },
  {
    id: 4,
    title: "EGfin — Predict-a-Day",
    subtitle: "Gamified stock-prediction feature prototype for a fintech trading app.",
    industry: "Financial Technology",
    discipline: "UX / Product Design",
    role: "UX Designer",
    year: "2023",
    outcome: "Interactive Figma prototype demonstrating the gamified prediction flow",
    category: "Product Design",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=560&fit=crop&auto=format",
    tags: ["Gamification", "FinTech", "Prototype"],
    tools: ["Figma", "Protopie"],
    behanceUrl: "https://www.behance.net/gallery/172786419/EG-Fin-Predict-a-Day-Prediction-Contest-UI",
  },
  {
    id: 5,
    title: "NxtBank Dashboard",
    subtitle: "Responsive online banking dashboard for a digital-first neobank.",
    industry: "Financial Technology",
    discipline: "UX / Product Design",
    role: "UX Designer",
    year: "2022",
    outcome: "Responsive desktop and mobile dashboard with multi-account overview",
    category: "Product Design",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=560&fit=crop&auto=format",
    tags: ["Dashboard", "Responsive Design", "FinTech"],
    tools: ["Figma", "FigJam"],
    behanceUrl: "https://www.behance.net/gallery/172152437/NxtBank-Online-Banking-Portal",
  },
  {
    id: 6,
    title: "Puffy Website Redesign",
    subtitle: "UI redesign for a premium sleep brand's e-commerce website.",
    industry: "E-Commerce / Retail",
    discipline: "UI / Product Design",
    role: "UI Designer",
    year: "2022",
    outcome: "Full UI overhaul with improved hierarchy, typography and conversion flow",
    category: "Product Design",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=560&fit=crop&auto=format",
    tags: ["UI Redesign", "E-Commerce", "Web Design"],
    tools: ["Figma", "Adobe Photoshop"],
    behanceUrl: "https://www.behance.net/gallery/170237151/Puffy-Website-Redesign",
  },
  {
    id: 17,
    title: "Willow — EdTech Learning Suite",
    subtitle: "Three interconnected learning experience prototypes: gamified testing, micro-learning flashcards, and AI-powered tutoring.",
    industry: "Education Technology",
    discipline: "Learning Experience Design",
    role: "UX / LX Designer",
    year: "2023",
    outcome: "Three fully interactive Figma prototypes covering quiz, flashcard and AI tutor flows",
    category: "Product Design",
    featured: true,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=560&fit=crop&auto=format",
    tags: ["EdTech", "Gamification", "AI Interface", "Micro-Learning", "UX Prototype"],
    tools: ["Figma", "FigJam", "Protopie"],
    behanceUrl: "https://www.behance.net/gallery/172803993/Willow-Know-Challenge-Online-Test-Platform",
  },

  // ── Marketing & Branding ──────────────────────────────────────────────────────
  {
    id: 7,
    title: "Craft Peedika",
    subtitle: "Logo and brand identity for a handmade crafts and gifting business.",
    industry: "Retail / Handmade",
    discipline: "Brand Identity",
    role: "Brand Designer",
    year: "2021",
    outcome: "Full logo system, colour palette and brand collateral package",
    category: "Marketing & Branding",
    featured: true,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&h=560&fit=crop&auto=format",
    tags: ["Logo Design", "Brand Identity", "Collateral"],
    tools: ["Adobe Illustrator", "Adobe InDesign"],
    behanceUrl: "https://www.behance.net/gallery/170096499/CraftPeedika-Brand-Guideline-Logo-Design",
  },
  {
    id: 8,
    title: "Fresh Now — Dubai Expo",
    subtitle: "Promotional video for Fresh Now's presence at Dubai Expo 2022.",
    industry: "Food & Beverage",
    discipline: "Video Production",
    role: "Motion Designer",
    year: "2022",
    outcome: "Promo video produced for international exhibition audience",
    category: "Marketing & Branding",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=560&fit=crop&auto=format",
    tags: ["Promo Video", "Motion", "Brand Campaign"],
    tools: ["After Effects", "Premiere Pro"],
    behanceUrl: "https://www.behance.net/gallery/164547755/FRESHNOW-DUBAI-EXPO-PROMO-VIDEO",
  },
  {
    id: 9,
    title: "Fresh Now — Celebrate",
    subtitle: "#CelebrateWithFreshNow brand promo video campaign.",
    industry: "Food & Beverage",
    discipline: "Video Production",
    role: "Motion Designer",
    year: "2022",
    outcome: "Social-first promo video for festive brand campaign",
    category: "Marketing & Branding",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&h=560&fit=crop&auto=format",
    tags: ["Brand Film", "Social Campaign", "After Effects"],
    tools: ["After Effects", "Premiere Pro", "Photoshop"],
    behanceUrl: "https://www.behance.net/gallery/164555245/CelebrateWithFreshnow-PROMO-VIDEO",
  },
  {
    id: 10,
    title: "Fresh Now — Happy Times",
    subtitle: "Feel-good brand film capturing Fresh Now's summer campaign.",
    industry: "Food & Beverage",
    discipline: "Video Production",
    role: "Motion Designer",
    year: "2022",
    outcome: "Lifestyle brand video for digital and social distribution",
    category: "Marketing & Branding",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=560&fit=crop&auto=format",
    tags: ["Brand Film", "Lifestyle", "Video Production"],
    tools: ["After Effects", "Premiere Pro"],
    behanceUrl: "https://www.behance.net/gallery/164558291/HAPPY-TIMES-FRESHNOW-PROMO-VIDEO",
  },
  {
    id: 11,
    title: "NSS NIT Calicut",
    subtitle: "Website design for the National Service Scheme chapter at NIT Calicut.",
    industry: "Education / Non-profit",
    discipline: "Web Design",
    role: "UI Designer",
    year: "2021",
    outcome: "Full website UI designed and handed off to the development team",
    category: "Marketing & Branding",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=560&fit=crop&auto=format",
    tags: ["Web Design", "Non-profit", "UI Design"],
    tools: ["Figma", "Adobe XD"],
    behanceUrl: "https://www.behance.net/gallery/164630575/NSS-NIT-CALICUT-Official-Website",
  },
  {
    id: 12,
    title: "NITC — Dept. of Architecture",
    subtitle: "Brand materials and print collateral for NIT Calicut's Architecture department.",
    industry: "Education",
    discipline: "Graphic Design",
    role: "Graphic Designer",
    year: "2021",
    outcome: "Department identity materials including print and digital assets",
    category: "Marketing & Branding",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=560&fit=crop&auto=format",
    tags: ["Print Design", "Brand Collateral", "Graphic Design"],
    tools: ["Adobe InDesign", "Adobe Illustrator", "Photoshop"],
    behanceUrl: "https://www.behance.net/gallery/168391995/BROCHURE-DAP-NIT-Calicut",
  },

  // ── Motion Graphics ───────────────────────────────────────────────────────────
  {
    id: 13,
    title: "Tynker Explainer Video",
    subtitle: "2D motion explainer introducing Tynker's K–5 coding platform to young learners.",
    industry: "Education Technology",
    discipline: "Motion Graphics",
    role: "Motion Designer at BYJU'S",
    year: "2022",
    outcome: "Produced end-to-end — storyboard, animation, sound coordination and QC",
    category: "Motion Graphics",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1741894785509-d87c84bdc275?w=800&h=560&fit=crop&auto=format",
    tags: ["2D Animation", "After Effects", "EdTech"],
    tools: ["After Effects", "Illustrator", "Premiere Pro"],
    behanceUrl: "https://www.behance.net/gallery/170741263/TYNKER-Explainer-Video",
  },
  {
    id: 25,
    title: "Motion Design Showreel",
    subtitle: "A curated showreel of motion graphics and visual explainers across BYJU's (Aakash & Tynker) and HighRadius.",
    industry: "Education Technology / B2B SaaS",
    discipline: "Motion Graphics",
    role: "Creative Associate & Senior Graphic Designer",
    year: "2021–2024",
    outcome: "End-to-end motion work — 2D animation, explainer videos, LMS content and brand motion across two companies",
    category: "Motion Graphics",
    featured: true,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800&h=560&fit=crop&auto=format",
    tags: ["Showreel", "Motion Graphics", "After Effects", "EdTech"],
    tools: ["After Effects", "Premiere Pro", "Illustrator", "Articulate Storyline"],
    behanceUrl: "https://drive.google.com/file/d/1SiDgTjUyns-y7mXx2kpL7XRDw8KlT6Pj/view?usp=sharing",
  },

  // ── Architecture (6) — NIT Calicut thesis & studio work ──────────────────────
  {
    id: 19,
    title: "Angel Lini Memorial Hospital",
    subtitle: "Multi-specialty hospital design integrating healing environments and efficient clinical flow.",
    industry: "Healthcare / Architecture",
    discipline: "Architecture",
    role: "Architectural Designer",
    year: "2020",
    outcome: "Comprehensive design proposal with site plan, floor plans and 3D renders",
    category: "Architecture",
    featured: true,
    featuredSpan: "large",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&h=560&fit=crop&auto=format",
    tags: ["Healthcare Design", "3D Rendering", "Revit"],
    tools: ["AutoCAD", "Autodesk Revit", "Lumion"],
    behanceUrl: "https://www.behance.net/gallery/164481273/ANGEL-LINI-MEMORIAL-MULTI-SPECIALTY-HOSPITAL",
  },
  {
    id: 20,
    title: "Tale of Three Cities",
    subtitle: "Urban design study comparing spatial, social and cultural patterns across three Indian cities.",
    industry: "Urban Design",
    discipline: "Architecture",
    role: "Architectural Designer",
    year: "2019",
    outcome: "Research-led urban design proposal with analysis, mapping and intervention strategies",
    category: "Architecture",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=560&fit=crop&auto=format",
    tags: ["Urban Design", "Research", "Spatial Analysis"],
    tools: ["AutoCAD", "SketchUp", "Adobe InDesign"],
    behanceUrl: "https://www.behance.net/gallery/164478693/TALE-OF-THREE-CITIES",
  },
  {
    id: 21,
    title: "Aashrayam — Low Cost Residence",
    subtitle: "Affordable residential design balancing cost efficiency with dignified living quality.",
    industry: "Residential / Social Housing",
    discipline: "Architecture",
    role: "Architectural Designer",
    year: "2020",
    outcome: "Design proposal with material strategy, construction drawings and renders",
    category: "Architecture",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800&h=560&fit=crop&auto=format",
    tags: ["Affordable Housing", "AutoCAD", "Sustainable Design"],
    tools: ["AutoCAD", "SketchUp", "Lumion"],
    behanceUrl: "https://www.behance.net/gallery/164486483/AASHRAYAM-LOW-COST-RESIDENCE",
  },
  {
    id: 22,
    title: "Ozolini Tea Makers Guest House",
    subtitle: "Guest house design for a tea estate — nestled in landscape with vernacular references.",
    industry: "Hospitality / Architecture",
    discipline: "Architecture",
    role: "Architectural Designer",
    year: "2020",
    outcome: "Full architectural design with site integration, plans, sections and 3D renders",
    category: "Architecture",
    featured: false,
    featuredSpan: "medium",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=560&fit=crop&auto=format",
    tags: ["Hospitality", "Landscape", "SketchUp"],
    tools: ["SketchUp", "AutoCAD", "Lumion"],
    behanceUrl: "https://www.behance.net/gallery/164484209/OZOLINI-TEA-MAKERS-GUEST-HOUSE",
  },
  {
    id: 23,
    title: "Biodiversity Research Institute",
    subtitle: "Campus design for a research institute focused on Kerala's biodiversity and ecology.",
    industry: "Civic / Research",
    discipline: "Architecture",
    role: "Architectural Designer",
    year: "2021",
    outcome: "Master plan, building design and landscape strategy with environmental response",
    category: "Architecture",
    featured: false,
    featuredSpan: "large",
    image: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&h=560&fit=crop&auto=format",
    tags: ["Campus Design", "Environmental Design", "Lumion"],
    tools: ["AutoCAD", "Revit", "Lumion", "SketchUp"],
    behanceUrl: "https://www.behance.net/gallery/164483285/BIODIVERSITY-RESEARCH-INSTITUTE",
  },
];

const TIMELINE = [
  {
    id: 1,
    era: "Architecture",
    company: "NIT Calicut + Amar Architecture & Designs",
    role: "B.Arch Student → Architectural Intern",
    period: "2016 – 2021",
    description: "Five years studying architecture at one of India's premier design institutions, graduating with a 7.52 CGPA. Applied learning hands-on as an architectural intern — handling client briefs, design concepts, 3D modelling, and technical drawings.",
    contributions: [
      "Bachelor of Architecture, NIT Calicut — CGPA 7.52",
      "Internship at Amar Architecture & Designs Pvt. Ltd — proposals, drawings, 3D rendering",
      "Volunteer architect on the MAJULI Flood Resilient Housing Project (JNVAA), 2019–2020",
      "Designed and built 1 of 3 houses in the MAJULI volunteer programme",
    ],
  },
  {
    id: 2,
    era: "Motion Graphics & Learning Design",
    company: "BYJU'S, The Learning App",
    role: "Creative Associate — Animation & Editing",
    period: "June 2021 – March 2023",
    description: "Joined BYJU's straight out of architecture school, diving deep into motion graphics, instructional design, and visual storytelling for one of the world's largest EdTech platforms. Worked across Tynker (K–5) and Aakash BYJU's verticals.",
    contributions: [
      "Pre- and post-production for Tynker K–5: storyboarding, design systems, 2D motion graphics",
      "Created visual content boards, style guides, and animated explainers for Maths, Physics, and Chemistry",
      "Coordinated sound design, quality checks, and cross-team production workflows",
      "Recognised with the Persevere Award 2021",
    ],
  },
  {
    id: 3,
    era: "Digital Learning & LX Design",
    company: "HighRadius",
    role: "Senior Graphic Designer",
    period: "October 2023 – March 2025",
    description: "Spearheaded the transformation of internal corporate training into immersive, results-driven LMS experiences at HighRadius — a global B2B fintech SaaS leader. Owned the full design pipeline from concept to delivery.",
    contributions: [
      "Designed 15+ in-house courses and provided creative oversight for 25+ vendor-produced courses",
      "Developed interactive learning journeys, instructional videos, and motion graphics",
      "Built and maintained LMS experiences on Cluso and Skilljar platforms",
      "Recognised with the Highflyer Award for H1 2024",
    ],
  },
  {
    id: 4,
    era: "UX & Product Marketing Design",
    company: "HighRadius",
    role: "Senior UX Designer",
    period: "March 2025 – Present",
    description: "Promoted to Senior UX Designer within HighRadius's central Marketing Design team. Now leading UI/UX design for product websites, digital campaigns, and marketing assets — bridging design craft with business strategy at scale.",
    contributions: [
      "Designing user-centred interfaces and interaction flows for product marketing websites",
      "Ensuring seamless, engaging digital experiences aligned with HighRadius brand guidelines",
      "Collaborating across marketing, product, and engineering to deliver impactful digital touchpoints",
    ],
  },
];

const PHILOSOPHY = [
  {
    title: "Space shapes behaviour",
    body: "Architecture taught me that design is never neutral. Every layout, hierarchy, and flow either invites or resists the people inside it.",
  },
  {
    title: "Learning is the product",
    body: "Years in EdTech sharpened my belief that great design doesn't just look good — it transfers understanding and changes behaviour.",
  },
  {
    title: "Motion adds meaning",
    body: "Animation is not decoration. Used with intention, it guides attention, signals relationships, and makes complex ideas feel intuitive.",
  },
  {
    title: "Empathy before pixels",
    body: "I conduct user interviews and contextual research before touching a design tool. The best solutions come from listening, not guessing.",
  },
];

const TOOLS = [
  { category: "Design", items: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign"] },
  { category: "AI", items: ["Claude Design", "Gemini", "Figma Make", "ElevenLabs"] },
  { category: "Motion", items: ["After Effects", "Premiere Pro", "Synthesia", "Lumion"] },
  { category: "LMS & LX", items: ["Cluso", "Skilljar", "Articulate Storyline", "HTML / CSS"] },
  { category: "Architecture", items: ["AutoCAD", "Autodesk Revit", "SketchUp", "Lumion"] },
];

const AWARDS = [
  { title: "Highflyer Award — H1 2024", org: "HighRadius", year: "2024", project: "Digital Learning Design Excellence" },
  { title: "Persevere Award", org: "BYJU'S, The Learning App", year: "2021", project: "Tynker K–5 Motion & Animation" },
  { title: "Google UX Design Professional Certificate", org: "Coursera × Google", year: "2023", project: "7-course programme — Figma, Research, Prototyping" },
  { title: "Google AI Essentials", org: "Coursera × Google", year: "2023", project: "Generative AI, Prompting, Responsible AI" },
  { title: "MAJULI Build — Volunteer Architect", org: "JNVAA Flood Resilient Housing", year: "2020", project: "Designed and built 1 of 3 homes in the pilot programme" },
];

const PROCESS = [
  { label: "Understand", desc: "Define the problem space through stakeholder interviews, context mapping, and constraint analysis." },
  { label: "Research", desc: "Synthesize user behaviours, market signals, and competitive landscape into actionable insight." },
  { label: "Explore", desc: "Generate divergent ideas rapidly through sketching, concepting, and provocative reframes." },
  { label: "Prototype", desc: "Build testable artefacts at the appropriate fidelity — from paper to pixel-perfect." },
  { label: "Validate", desc: "Test with real users, gather signal, and iterate quickly on what the data reveals." },
  { label: "Deliver", desc: "Ship production-quality design with thorough documentation, specs, and handoff support." },
];

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const fn = () => setY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return y;
}

function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const fn = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setP(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return p;
}

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Scroll Progress Bar ──────────────────────────────────────────────────────

function ProgressBar() {
  const p = useScrollProgress();
  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-[2px] bg-surf">
      <div
        className="h-full bg-[#3B6FE8] transition-[width] duration-75"
        style={{ width: `${p * 100}%` }}
      />
    </div>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────

function ThemeToggle({ className = "" }: { className?: string }) {
  const { dark, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative flex items-center gap-1 w-[92px] h-12 rounded-full bg-ink/[0.07] border border-ink/[0.08] shrink-0 ${className}`}
    >
      {/* Sliding blue circle */}
      <motion.span
        className="absolute left-1 w-10 h-10 rounded-full bg-[#3B6FE8] shadow-md z-0"
        animate={{ x: dark ? 44 : 0 }}
        transition={{ type: "spring", stiffness: 480, damping: 34 }}
      />
      {/* Sun — left slot */}
      <span className="relative z-10 w-10 h-10 ml-1 flex items-center justify-center shrink-0">
        <Sun className={`w-[18px] h-[18px] transition-colors duration-250 ${dark ? "text-ink/30" : "text-white"}`} />
      </span>
      {/* Moon — right slot */}
      <span className="relative z-10 w-10 h-10 mr-1 flex items-center justify-center shrink-0">
        <Moon className={`w-[16px] h-[16px] transition-colors duration-250 ${dark ? "text-white" : "text-ink/30"}`} />
      </span>
    </button>
  );
}

function Nav() {
  const scrollY = useScrollY();
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = scrollY > 64;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-[2px] left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-surf/90 backdrop-blur-2xl border-b border-black/[0.07] shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-display text-[1.05rem] font-semibold text-ink tracking-tight hover:opacity-60 transition-opacity"
          >
            Safiyudheen
          </button>

          <div className="hidden md:flex items-center gap-8">
            {[["Works", "expertise"], ["About", "about"], ["Connect", "contact"]].map(([label, id]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="relative text-sm font-medium text-ink/60 hover:text-ink transition-colors group"
              >
                {label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#3B6FE8] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
          </div>

          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              className="p-1.5 text-ink"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[66px] z-40 bg-surf/96 backdrop-blur-2xl border-b border-black/[0.07] px-6 py-6 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {[["Works", "expertise"], ["About", "about"], ["Connect", "contact"]].map(([label, id]) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="text-left py-3.5 text-lg font-medium text-ink border-b border-black/5 last:border-0"
                >
                  {label}
                </button>
              ))}
              <button
                onClick={() => scrollTo("contact")}
                className="mt-4 flex items-center justify-center gap-2 w-full py-3.5 bg-ink text-surf font-semibold rounded-full"
              >
                {"Let's Talk"} <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

// ─── Hero Project Stack ────────────────────────────────────────────────────────

function HeroProjectStack() {
  const navigate = useNavigate();
  const featured = PROJECTS.filter((p) => p.featured);
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const t = setInterval(() => setActive((i) => (i + 1) % featured.length), 3000);
    return () => clearInterval(t);
  }, [isHovered, featured.length]);

  return (
    <div
      className="relative w-full flex items-center justify-center"
      style={{ height: 460 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Ambient glow */}
      <div className="absolute inset-8 rounded-3xl bg-gradient-to-br from-[#3B6FE8]/12 via-indigo-100/30 to-violet-100/20 blur-3xl pointer-events-none" />

      {/* Card stack — render back to front */}
      {[...featured].reverse().map((project, ri) => {
        const i = featured.length - 1 - ri; // original index
        const offset = i - active;
        const isActive = i === active;

        // Cards behind the active one fan out slightly
        const rotate = isActive ? 0 : offset * 3.5;
        const translateX = isActive ? 0 : offset * 14;
        const translateY = isActive ? 0 : Math.abs(offset) * 6;
        const scale = isActive ? 1 : 1 - Math.abs(offset) * 0.055;
        const opacity = Math.abs(offset) > 3 ? 0 : 1 - Math.abs(offset) * 0.18;
        const zIndex = featured.length - Math.abs(offset);

        return (
          <motion.div
            key={project.id}
            animate={{
              rotate,
              x: translateX,
              y: translateY,
              scale,
              opacity,
              zIndex,
            }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={() => {
              if (!isActive) {
                setActive(i);
              } else {
                navigate(`/project/${project.id}`);
              }
            }}
            className="absolute w-[260px] h-[340px] rounded-2xl overflow-hidden shadow-2xl cursor-pointer group"
            style={{ transformOrigin: "bottom center" }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

            {/* Card info */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B6FE8] shrink-0" />
                <span className="text-white text-[0.58rem] font-mono tracking-[0.18em] uppercase leading-none">
                  {project.discipline}
                </span>
              </div>
              <p className="text-white font-display font-semibold text-[1rem] leading-snug">
                {project.title}
              </p>
            </div>

            {/* Active card CTA */}
            {isActive && (
              <div className="absolute top-4 right-4">
                <div className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </div>
              </div>
            )}

            {/* Rim light */}
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none" />
          </motion.div>
        );
      })}

      {/* Dot indicators */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {featured.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`rounded-full transition-all duration-300 ${
              i === active
                ? "bg-ink w-5 h-1.5"
                : "bg-ink/20 w-1.5 h-1.5 hover:bg-ink/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-x-hidden bg-surf">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, var(--ink) 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 pt-28 pb-24 w-full">
        <div className="grid lg:grid-cols-[60%_40%] gap-1 lg:gap-2 items-center">

          {/* ── Left copy — 60% on desktop, centered on mobile ───────────── */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            {/* Discipline label */}
            <div className="flex items-center gap-3 mb-7">
              <div className="w-7 h-[1.5px] bg-[#3B6FE8]" />
              <span className="text-[0.68rem] font-mono tracking-[0.2em] text-[#3B6FE8] uppercase">
                Architect · UX · Motion & Learning
              </span>
            </div>

            {/* Headline — 3 lines */}
            <h1 className="font-display text-[clamp(2.6rem,4.4vw,4.6rem)] leading-[1.06] font-semibold text-ink tracking-[-0.025em] mb-6">
              Designing{" "}
              <em className="not-italic font-light text-[#3B6FE8]">experiences</em>
              <br />
              across products,
              <br />
              brands &amp; learning.
            </h1>

            {/* Sub-copy */}
            <p className="text-[0.93rem] text-ink/50 max-w-[440px] leading-[1.85] mb-9">
              Architect turned UX Designer. Spatial thinking, motion craft, learning design, and AI-augmented workflows — Senior UX Designer at HighRadius, Hyderabad
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <button
                onClick={() => document.getElementById("expertise")?.scrollIntoView({ behavior: "smooth" })}
                className="group flex items-center gap-2.5 px-6 py-3.5 bg-ink text-surf text-sm font-semibold rounded-full hover:bg-[#3B6FE8] transition-colors duration-300"
              >
                View Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href={resumePdf}
                download="Safiyudheen_Resume.pdf"
                className="flex items-center gap-2.5 px-6 py-3.5 border border-ink/[0.18] text-ink text-sm font-semibold rounded-full hover:border-[#3B6FE8] hover:text-[#3B6FE8] transition-colors duration-300"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </div>
          </div>

          {/* ── Right: interactive card stack — 40% ─────────────────────── */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="w-full max-w-[440px]">
              <HeroProjectStack />
              <p className="text-center text-[0.62rem] font-mono text-ink/25 tracking-[0.18em] uppercase mt-6">
                Click a card to explore · auto-cycles every 3s
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll nudge */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-25">
        <div className="w-px h-8 bg-ink animate-pulse" />
        <span className="text-[0.6rem] font-mono tracking-[0.2em] uppercase text-ink">Scroll</span>
      </div>
    </section>
  );
}

// ─── Featured Work ────────────────────────────────────────────────────────────

function FeaturedCard({ project, large, index }: { project: Project; large: boolean; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.13, ease: [0.25, 0.1, 0.25, 1] }}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer bg-[#DEDEDC] ${large ? "lg:col-span-7" : "lg:col-span-5"}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ height: large ? "580px" : "270px" }} className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${hovered ? "scale-[1.04]" : "scale-100"}`}
          loading="lazy"
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-400 ${hovered ? "opacity-100" : "opacity-75"}`} />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-2.5 py-1 bg-white/20 backdrop-blur-md text-white text-[0.68rem] font-medium rounded-full">
              {project.discipline}
            </span>
            <span className="px-2.5 py-1 bg-white/10 backdrop-blur-md text-white/65 text-[0.68rem] rounded-full">
              {project.industry}
            </span>
          </div>
          <h3 className={`font-display font-semibold text-white leading-tight tracking-[-0.02em] ${large ? "text-[2rem]" : "text-xl"}`}>
            {project.title}
          </h3>
          <p className="text-white/65 text-sm mt-2 mb-4 max-w-sm">{project.subtitle}</p>
          <div className={`flex items-center gap-2 text-white text-sm font-medium transition-all duration-300 ${hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}>
            View Case Study
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        {/* Year */}
        <div className="absolute top-5 right-5 px-3 py-1.5 bg-white/15 backdrop-blur-md rounded-full">
          <span className="text-[0.68rem] font-mono text-white">{project.year}</span>
        </div>
      </div>
    </motion.div>
  );
}

function FeaturedWork() {
  const featured = PROJECTS.filter((p) => p.featured);
  return (
    null
  );
}

// ─── Expertise / Filter ───────────────────────────────────────────────────────

// Best 6 projects, one per discipline + a second product design pick
const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

function ExpertiseSection() {
  const navigate = useNavigate();
  const [active, setActive] = useState<Tab>("Featured Projects");

  const FRESH_NOW_IDS = [8, 9, 10];
  const filtered =
    active === "Featured Projects"
      ? FEATURED_PROJECTS
      : active === "Motion Graphics"
      ? PROJECTS.filter((p) => p.category === "Motion Graphics" || FRESH_NOW_IDS.includes(p.id))
      : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="expertise" className="bg-surf" style={{ overflow: "visible" }}>
      {/* ── Sticky section header ─────────────────────────────────────── */}
      <div className="sm:sticky lg:static sm:top-[64px] sm:z-40 bg-surf sm:border-b sm:border-ink/[0.06] sm:shadow-sm lg:border-none lg:shadow-none">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-5">
          <div className="flex flex-col gap-3">
            {/* Title row */}
            <div className="flex flex-col gap-0.5">
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] font-semibold text-ink tracking-[-0.02em] leading-tight whitespace-nowrap">
                {active}
              </h2>
              <p className="text-ink/40 text-xs">
                {filtered.length} project{filtered.length !== 1 ? "s" : ""}
                {active === "Featured Projects" ? " · all disciplines" : ""}
              </p>
            </div>

            {/* Tab chips */}
            <div className="flex flex-wrap items-center gap-2">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActive(tab)}
                  className={`px-3.5 py-1.5 text-[0.78rem] font-medium rounded-full border transition-all duration-200 whitespace-nowrap ${
                    active === tab
                      ? "bg-ink text-surf border-ink"
                      : "bg-transparent text-ink/55 border-ink/15 hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-10 pb-24">

        {/* Mobile: horizontal scroll strip — Desktop: 3-col grid */}
        <div className="sm:hidden overflow-x-auto flex gap-4 pb-4 snap-x snap-mandatory scrollbar-none">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                onClick={() => navigate(`/project/${project.id}`)}
                className="group shrink-0 w-[72vw] max-w-[280px] snap-start overflow-hidden rounded-2xl bg-card-subtle cursor-pointer"
              >
                <div className="relative overflow-hidden" style={{ height: "200px" }}>
                  <img src={project.image} alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 bg-black/30 backdrop-blur-md text-white/80 text-[0.6rem] rounded-full">{project.discipline}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-display font-semibold text-ink text-[0.95rem] leading-snug">{project.title}</h3>
                  <p className="text-ink/45 text-[0.72rem] mt-0.5">{project.industry}</p>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-surf text-ink/50 text-[0.62rem] rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Swipe hint — mobile only */}
        <p className="sm:hidden text-[0.62rem] font-mono text-ink/25 tracking-[0.18em] uppercase text-center mt-2 mb-6">
          Swipe to browse
        </p>

        <motion.div layout className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                onClick={() => navigate(`/project/${project.id}`)}
                className="group overflow-hidden rounded-2xl bg-card-subtle cursor-pointer"
              >
                <div className="relative overflow-hidden" style={{ height: "220px" }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="px-2.5 py-1 bg-white/20 backdrop-blur-md text-white text-[0.68rem] font-mono rounded-full">
                      {project.year}
                    </span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 bg-black/30 backdrop-blur-md text-white/80 text-[0.65rem] rounded-full">
                      {project.discipline}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display font-semibold text-ink text-[1.05rem] leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-ink/45 text-[0.78rem] mt-0.5">
                        {project.industry} · {project.role}
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-ink/10 flex items-center justify-center shrink-0 group-hover:bg-[#3B6FE8] group-hover:border-[#3B6FE8] transition-colors duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5 text-ink/35 group-hover:text-white transition-colors duration-300" />
                    </div>
                  </div>
                  <p className="text-sm text-ink/55 mt-3 leading-relaxed">{project.outcome}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 bg-surf text-ink/55 text-[0.68rem] rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-24 text-center"
          >
            <p className="text-ink/35 text-sm font-mono tracking-wide">No featured projects in this category yet.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function AboutSection() {
  const { ref, inView } = useInView();
  const [open, setOpen] = useState<number | null>(5);

  return (
    <section id="about" ref={ref} className="py-24 bg-surf">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionLabel text="About" />

        <div className="grid lg:grid-cols-12 gap-16 mb-24">
          {/* Intro */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.8rem)] font-semibold text-ink tracking-[-0.02em] leading-tight mb-6">
              An architect who learned to design for screens — and never looked back.
            </h2>
            <p className="text-ink/55 leading-[1.8] mb-5">
              I graduated from NIT Calicut with a degree in Architecture, then made a deliberate shift into digital design — first through motion graphics and educational content at BYJU'S, then into learning experience design, and now into UX and product marketing at HighRadius.
            </p>
            <p className="text-ink/55 leading-[1.8]">
              Every phase of that journey sharpened a different skill: spatial reasoning, visual storytelling, instructional clarity, and interaction design. I bring all of it to every brief I take on.
            </p>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-ink mb-8">Career Journey</h3>
            <div className="relative">
              <div className="absolute left-[15px] top-3 bottom-3 w-[1px] bg-ink/10" />
              {TIMELINE.map((item) => (
                <div key={item.id} className="relative pl-10 mb-0">
                  <div
                    className={`absolute left-[11px] top-5 w-[9px] h-[9px] rounded-full border-[2px] border-surf transition-colors duration-300 ${
                      open === item.id ? "bg-[#3B6FE8] shadow-[0_0_0_3px_rgba(59,111,232,0.2)]" : "bg-ink/25"
                    }`}
                  />
                  <button
                    className="w-full text-left py-4 border-b border-ink/[0.06]"
                    onClick={() => setOpen(open === item.id ? null : item.id)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-display font-semibold text-ink">{item.era}</span>
                          <span className="text-[0.7rem] font-mono text-ink/35 tracking-wide">{item.period}</span>
                        </div>
                        <span className="text-sm text-ink/45">{item.company} · {item.role}</span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-ink/35 transition-transform duration-300 shrink-0 mt-1 ${open === item.id ? "rotate-180" : ""}`}
                      />
                    </div>
                  </button>
                  <AnimatePresence>
                    {open === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="py-4 pb-6">
                          <p className="text-sm text-ink/55 leading-relaxed mb-4">{item.description}</p>
                          <ul className="space-y-2">
                            {item.contributions.map((c) => (
                              <li key={c} className="flex items-start gap-2.5 text-sm text-ink/55">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#3B6FE8] mt-[6px] shrink-0" />
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="mb-24">
          <SectionLabel text="Design Philosophy" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PHILOSOPHY.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="p-6 bg-card-bg rounded-2xl border border-ink/[0.06] hover:border-[#3B6FE8]/25 transition-colors duration-300"
              >
                <div className="w-7 h-7 rounded-full bg-[#3B6FE8]/10 flex items-center justify-center mb-5">
                  <div className="w-2 h-2 rounded-full bg-[#3B6FE8]" />
                </div>
                <h4 className="font-display font-semibold text-ink mb-2.5 leading-snug">{p.title}</h4>
                <p className="text-sm text-ink/50 leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="mb-24">
          <SectionLabel text="Technology Stack" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {TOOLS.map((group) => (
              <div key={group.category}>
                <h4 className="text-[0.65rem] font-mono tracking-[0.22em] text-ink/35 uppercase mb-4">{group.category}</h4>
                <div className="flex flex-col gap-2">
                  {group.items.map((item) => (
                    <div
                      key={item}
                      className="px-3 py-2.5 bg-card-bg border border-ink/[0.07] rounded-xl text-sm text-ink/60 hover:text-[#3B6FE8] hover:border-[#3B6FE8]/25 transition-colors duration-200 cursor-default"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-ink/45 leading-relaxed max-w-2xl">
            Actively integrate Claude, Gemini, and Figma Make into my design workflow — cut early-stage design iteration time by ~40% at HighRadius.
          </p>
        </div>

        {/* Awards */}
        <div>
          <SectionLabel text="Recognition" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AWARDS.map((award) => (
              <div
                key={award.title}
                className="p-6 bg-card-bg rounded-2xl border border-ink/[0.06] hover:border-[#3B6FE8]/25 transition-colors duration-300"
              >
                <div className="text-[0.7rem] font-mono text-[#3B6FE8] tracking-wide mb-3">{award.year}</div>
                <h4 className="font-display font-semibold text-ink mb-1 leading-snug">{award.title}</h4>
                <p className="text-sm text-ink/45">{award.org}</p>
                <p className="text-[0.72rem] text-ink/30 mt-4 font-mono">Project: {award.project}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Process ──────────────────────────────────────────────────────────────────

function ProcessSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 bg-ink overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-[1.5px] bg-[#3B6FE8]" />
          <span className="text-[0.7rem] font-mono tracking-[0.22em] text-[#3B6FE8] uppercase">Process</span>
        </div>
        <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] font-semibold text-white tracking-[-0.02em] mb-16">
          How I think through problems.
        </h2>

        {/* Step tabs */}
        <div className="flex gap-0 border-b border-white/10 overflow-x-auto pb-0 mb-12">
          {PROCESS.map((step, i) => (
            <button
              key={step.label}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2.5 px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all duration-250 -mb-[2px] ${
                active === i
                  ? "border-[#3B6FE8] text-white"
                  : "border-transparent text-white/35 hover:text-white/65"
              }`}
            >
              <span className="font-mono text-[0.65rem] opacity-60">{String(i + 1).padStart(2, "0")}</span>
              {step.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="max-w-2xl"
          >
            <div className="font-display text-[3rem] font-semibold text-white mb-5 tracking-[-0.02em]">
              {PROCESS[active].label}
            </div>
            <p className="text-white/45 text-lg leading-[1.8]">{PROCESS[active].desc}</p>
          </motion.div>
        </AnimatePresence>

        {/* Progress dots */}
        <div className="flex gap-1.5 mt-14">
          {PROCESS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-[3px] rounded-full transition-all duration-400 ${i === active ? "bg-[#3B6FE8] w-8" : "bg-white/15 w-3 hover:bg-white/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-surf">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <SectionLabel text="Connect" />
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold text-ink tracking-[-0.02em] leading-tight mb-6">
              {"Let's create something "}
              <em className="not-italic font-light text-[#3B6FE8]">meaningful</em>
              {" together."}
            </h2>
            <p className="text-ink/55 leading-[1.8] mb-10">
              Whether you're building a new product, rethinking a brand, or designing a better learning experience — I would love to hear about the challenge you're working on.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:safiyudheen@gmail.com"
                className="group inline-flex items-center gap-3 text-ink/60 hover:text-[#3B6FE8] transition-colors"
              >
                <div className="w-9 h-9 rounded-full border border-ink/12 flex items-center justify-center group-hover:border-[#3B6FE8] group-hover:bg-[#3B6FE8]/8 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">safiyudheen@gmail.com</span>
              </a>
              <a
                href="https://www.linkedin.com/in/safiyudheen/"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 text-ink/60 hover:text-[#3B6FE8] transition-colors"
              >
                <div className="w-9 h-9 rounded-full border border-ink/12 flex items-center justify-center group-hover:border-[#3B6FE8] group-hover:bg-[#3B6FE8]/8 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">linkedin.com/in/safiyudheen</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full min-h-[360px] flex flex-col items-center justify-center text-center p-12 bg-card-bg rounded-2xl border border-ink/[0.06]"
              >
                <div className="w-16 h-16 rounded-full bg-[#3B6FE8]/10 flex items-center justify-center mb-6">
                  <Send className="w-6 h-6 text-[#3B6FE8]" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-ink mb-3">Message sent.</h3>
                <p className="text-ink/50 max-w-xs leading-relaxed">
                  {"I'll get back to you within 48 hours. Looking forward to the conversation."}
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const data = new FormData();
                  data.append("access_key", "9e0e2d4b-2f63-4b80-aeda-5d7ef151535d");
                  data.append("subject", "New portfolio enquiry from " + form.name);
                  data.append("from_name", form.name);
                  data.append("name", form.name);
                  data.append("email", form.email);
                  data.append("message", form.message);
                  data.append("botcheck", "");
                  try {
                    const res = await fetch("https://api.web3forms.com/submit", {
                      method: "POST",
                      body: data,
                    });
                    const json = await res.json();
                    if (json.success) {
                      setSubmitted(true);
                      setForm({ name: "", email: "", message: "" });
                    }
                  } catch {
                    /* network error — silently ignore, button re-enables */
                  }
                }}
                className="bg-card-bg p-8 rounded-2xl border border-ink/[0.06] space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { key: "name", label: "Name", type: "text", placeholder: "Your name" },
                    { key: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-[0.65rem] font-mono tracking-[0.22em] text-ink/35 uppercase mb-2">
                        {field.label}
                      </label>
                      <input
                        required
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.key as keyof typeof form]}
                        onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                        className="w-full px-4 py-3 bg-surf border border-ink/[0.08] rounded-xl text-ink text-sm placeholder:text-ink/25 focus:outline-none focus:border-[#3B6FE8] transition-colors"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-[0.65rem] font-mono tracking-[0.22em] text-ink/35 uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="w-full px-4 py-3 bg-surf border border-ink/[0.08] rounded-xl text-ink text-sm placeholder:text-ink/25 focus:outline-none focus:border-[#3B6FE8] transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-2.5 py-4 bg-ink text-surf font-semibold rounded-xl hover:bg-[#3B6FE8] transition-colors duration-300"
                >
                  Send Message
                  <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-[1px] bg-ink/8" />
                  <span className="text-xs text-ink/25 font-mono">or</span>
                  <div className="flex-1 h-[1px] bg-ink/8" />
                </div>
                <a
                  href={resumePdf}
                  download="Safiyudheen_Resume.pdf"
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 border border-ink/15 text-ink font-semibold rounded-xl hover:border-ink/35 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-8 bg-[#0F0F0F]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display text-white/30 text-sm">© 2026 Safiyudheen. All rights reserved.</span>
        <div className="flex gap-6">
          {["Works", "About", "Connect"].map((link) => (
            <button
              key={link}
              onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
              className="text-white/25 hover:text-white/60 text-sm transition-colors"
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── Floating Action Button ───────────────────────────────────────────────────

function FAB() {
  const scrollY = useScrollY();
  const heroHeight = typeof window !== "undefined" ? window.innerHeight : 800;
  const contactTop = typeof window !== "undefined"
    ? (document.getElementById("contact")?.offsetTop ?? Infinity)
    : Infinity;
  const visible = scrollY > heroHeight * 0.6 && scrollY < contactTop - 80;
  const [hovered, setHovered] = useState<"mail" | "download" | null>(null);
  const [nearFAB, setNearFAB] = useState(false);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    setIdle(false);
    const t = setTimeout(() => setIdle(true), 2500);
    return () => clearTimeout(t);
  }, [scrollY]);

  const primaryText = hovered === "download" ? "Download my resume" : "Send me a message";
  const secondaryText = hovered === "download" ? "or send me a message" : "or download my resume";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: idle && !hovered && !nearFAB ? 0 : 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.94 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          onMouseEnter={() => setNearFAB(true)}
          onMouseLeave={() => setNearFAB(false)}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 pl-5 pr-2 py-2 rounded-full bg-surf/90 backdrop-blur-xl border border-ink/[0.08]"
          style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.18), 0 1px 2px rgba(0,0,0,0.08)" }}
        >
          {/* Label */}
          <div className="leading-tight select-none w-[140px]">
            <motion.p
              key={primaryText}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="text-ink text-[0.85rem] font-semibold whitespace-nowrap"
            >
              {primaryText}
            </motion.p>
            <motion.p
              key={secondaryText}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="text-ink/45 text-[0.72rem] whitespace-nowrap"
            >
              {secondaryText}
            </motion.p>
          </div>

          {/* Mail button */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onHoverStart={() => setHovered("mail")}
            onHoverEnd={() => setHovered(null)}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="w-11 h-11 rounded-full bg-card-bg border border-ink/[0.10] flex items-center justify-center shrink-0 hover:bg-[#3B6FE8] hover:border-[#3B6FE8] transition-colors duration-200 shadow-sm group"
            aria-label="Send message"
          >
            <Mail className="w-4 h-4 text-ink group-hover:text-white transition-colors duration-200" />
          </motion.button>

          {/* Download button */}
          <motion.a
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onHoverStart={() => setHovered("download")}
            onHoverEnd={() => setHovered(null)}
            href={resumePdf}
            download="Safiyudheen_Resume.pdf"
            className="w-11 h-11 rounded-full bg-card-bg border border-ink/[0.10] flex items-center justify-center shrink-0 hover:bg-ink hover:border-ink transition-colors duration-200 shadow-sm group"
            aria-label="Download resume"
          >
            <Download className="w-4 h-4 text-ink group-hover:text-surf transition-colors duration-200" />
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Shared ───────────────────────────────────────────────────────────────────

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-8 h-[1.5px] bg-[#3B6FE8]" />
      <span className="text-[0.7rem] font-mono tracking-[0.22em] text-[#3B6FE8] uppercase">{text}</span>
    </div>
  );
}

// ─── Global Styles ────────────────────────────────────────────────────────────

const globalStyles = `
  @keyframes morph {
    0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
    25%       { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
    50%       { border-radius: 50% 60% 30% 60% / 30% 60% 70% 40%; }
    75%       { border-radius: 70% 30% 50% 50% / 30% 70% 30% 70%; }
  }
  .hero-blob { animation: morph 14s ease-in-out infinite; }
  body { font-family: 'Manrope', system-ui, sans-serif; }
  .font-display { font-family: 'Fraunces', Georgia, serif; }
  .font-mono { font-family: 'DM Mono', monospace; }
  ::selection { background: #3B6FE8; color: #fff; }
  ::-webkit-scrollbar { display: none; }
  * { scrollbar-width: none; }
  html { scroll-behavior: smooth; }
`;

// ─── HomePage ─────────────────────────────────────────────────────────────────

function HomePage() {
  return (
    <>
      <style>{globalStyles}</style>
      <div className="bg-surf text-ink">
        <ProgressBar />
        <Nav />
        <Hero />
        <FeaturedWork />
        <ExpertiseSection />
        <AboutSection />
        {/* <ProcessSection /> */}
        <ContactSection />
        <Footer />
        <FAB />
      </div>
    </>
  );
}

// ─── ProjectPage ──────────────────────────────────────────────────────────────

function ProjectNav() {
  const navigate = useNavigate();
  const scrollY = useScrollY();
  const scrolled = scrollY > 64;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-surf/90 backdrop-blur-2xl border-b border-black/[0.07] shadow-sm"
            : "bg-surf/80 backdrop-blur-md border-b border-black/[0.05]"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="font-display text-[1.05rem] font-semibold text-ink tracking-tight hover:opacity-60 transition-opacity"
          >
            Safiyudheen
          </button>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => navigate("/")}
              className="relative text-sm font-medium text-ink/60 hover:text-ink transition-colors group"
            >
              Works
              <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#3B6FE8] group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => navigate("/#about")}
              className="relative text-sm font-medium text-ink/60 hover:text-ink transition-colors group"
            >
              About
              <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#3B6FE8] group-hover:w-full transition-all duration-300" />
            </button>
            <button
              onClick={() => navigate("/#contact")}
              className="relative text-sm font-medium text-ink/60 hover:text-ink transition-colors group"
            >
              Connect
              <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#3B6FE8] group-hover:w-full transition-all duration-300" />
            </button>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle className="scale-[0.72] origin-center" />
            <a
              href={resumePdf}
              download="Safiyudheen_Resume.pdf"
              className="flex items-center gap-1.5 text-sm font-medium text-ink/55 hover:text-ink transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
            <button
              onClick={() => navigate("/#contact")}
              className="group flex items-center gap-2 px-5 py-2.5 bg-ink text-surf text-sm font-semibold rounded-full hover:bg-[#3B6FE8] transition-colors duration-300"
            >
              {"Let's Talk"}
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle className="scale-[0.72] origin-center" />
            <button
              className="p-1.5 text-ink"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[64px] z-40 bg-surf/96 backdrop-blur-2xl border-b border-black/[0.07] px-6 py-6 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {[["Works", "/"], ["About", "/#about"], ["Connect", "/#contact"]].map(([label, path]) => (
                <button
                  key={label}
                  onClick={() => { navigate(path); setMobileOpen(false); }}
                  className="text-left py-3.5 text-lg font-medium text-ink border-b border-black/5 last:border-0"
                >
                  {label}
                </button>
              ))}
              <button
                onClick={() => { navigate("/#contact"); setMobileOpen(false); }}
                className="mt-4 flex items-center justify-center gap-2 w-full py-3.5 bg-ink text-surf font-semibold rounded-full"
              >
                {"Let's Talk"} <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = PROJECTS.find((p) => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surf">
        <div className="text-center">
          <p className="font-display text-2xl text-ink/40 mb-4">Project not found.</p>
          <button
            onClick={() => navigate("/")}
            className="text-[#3B6FE8] text-sm font-medium hover:underline"
          >
            ← Back to home
          </button>
        </div>
      </div>
    );
  }

  const sameCategory = PROJECTS.filter((p) => p.category === project.category && p.id !== project.id).slice(0, 4);

  const crossCategory = PROJECTS
    .filter((p) => p.category !== project.category)
    .slice(0, 4);

  return (
    <>
      <style>{globalStyles}</style>
      <div className="bg-surf text-ink min-h-screen">
        <ProjectNav />

        {/* ── Project Hero ─────────────────────────────────────────────── */}
        <section className="pt-28 pb-0 bg-surf">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

            {/* Breadcrumb / back */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3 mb-10"
            >
              <button
                onClick={() => navigate(-1)}
                className="group flex items-center gap-2 text-ink/40 hover:text-ink transition-colors text-sm"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back
              </button>
              <span className="text-ink/20">/</span>
              <span className="text-[0.68rem] font-mono tracking-[0.18em] text-[#3B6FE8] uppercase">{project.category}</span>
            </motion.div>

            {/* Title block */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="max-w-4xl mb-10"
            >
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="px-3 py-1.5 bg-[#3B6FE8]/10 text-[#3B6FE8] text-[0.7rem] font-mono tracking-[0.16em] uppercase rounded-full">
                  {project.discipline}
                </span>
                <span className="text-[0.7rem] font-mono text-ink/30 tracking-[0.14em]">{project.year}</span>
              </div>
              <h1
                className="font-display font-semibold text-ink tracking-[-0.025em] leading-[1.06] mb-5"
                style={{ fontSize: "clamp(2.4rem, 5.5vw, 5.5rem)" }}
              >
                {project.title}
              </h1>
              <p className="text-ink/50 text-lg leading-[1.75] max-w-2xl">
                {project.subtitle}
              </p>
            </motion.div>

            {/* Meta strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-ink/[0.07] rounded-2xl overflow-hidden mb-12 border border-ink/[0.07]"
            >
              {[
                { label: "Category", value: project.category },
                { label: "Tools", value: project.tools.join(", ") },
                { label: "Role", value: project.role },
              ].map((meta, i) => (
                <div key={i} className="bg-surf px-6 py-5 last:col-span-2 sm:last:col-span-1">
                  <p className="text-[0.62rem] font-mono tracking-[0.2em] text-ink/30 uppercase mb-1.5">{meta.label}</p>
                  <p className="text-sm font-medium text-ink/75 leading-snug">
                    {meta.label === "Tools"
                      ? (meta.value as string).split(", ").filter(t => t !== "Articulate Storyline").join(", ")
                      : meta.value}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Hero image — only shown for projects with cover images ready */}
            {[1, 3].includes(project.id) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                className={`rounded-2xl overflow-hidden ${
                  project.id === 3
                    ? "bg-surf"
                    : "bg-[#DEDEDC] h-[clamp(240px,45vh,480px)] md:h-[clamp(264px,50vh,528px)]"
                }`}
              >
                {project.id === 3 ? (
                  <>
                    <img
                      src={imgRubBankCoverMobile}
                      alt={project.title}
                      className="w-full h-full object-contain md:hidden"
                    />
                    <img
                      src={imgRubBankCover}
                      alt={project.title}
                      className="w-full h-full object-contain hidden md:block"
                    />
                  </>
                ) : project.id === 1 ? (
                  <>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover md:hidden"
                      style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
                    />
                    <img
                      src={imgGrubGoDesktopCover}
                      alt={project.title}
                      className="w-full h-full object-cover object-center hidden md:block"
                    />
                  </>
                ) : null}
              </motion.div>
            )}
          </div>
        </section>

        {/* ── Case Study Content ────────────────────────────────────────── */}
        {project.id === 1 ? (
          <GrubGoCaseStudyContent />
        ) : project.id === 3 ? (
          <RubBankCaseStudyContent />
        ) : project.id === 5 ? (
          <NxtBankCaseStudyContent />
        ) : project.id === 25 ? (
          <>
            {/* Motion Design Showreel — landscape tablet */}
            <section className="py-20 bg-surf">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="flex justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full"
                    style={{ maxWidth: 860 }}
                  >
                    <div
                      className="relative"
                      style={{
                        borderRadius: 28,
                        background: "linear-gradient(160deg, #2e2e2e 0%, #111 55%, #1c1c1c 100%)",
                        boxShadow: "0 0 0 1.5px #3d3d3d, inset 0 0 0 1px #4a4a4a, 0 40px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.3)",
                        padding: "18px 14px",
                      }}
                    >
                      <div className="absolute left-1/2 -translate-x-1/2" style={{ top: 7, width: 6, height: 6, borderRadius: "50%", background: "#333", boxShadow: "inset 0 0 0 1px #555" }} />
                      <div className="absolute" style={{ top: -4, right: 120, width: 40, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="absolute" style={{ top: -4, right: 60, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="absolute" style={{ top: -4, right: 24, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="relative overflow-hidden" style={{ borderRadius: 14, background: "#000", aspectRatio: "16 / 9" }}>
                        <iframe
                          src="https://player.vimeo.com/video/1218719202?badge=0&autopause=0&player_id=0&app_id=58479"
                          className="absolute inset-0 w-full h-full border-0"
                          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                          referrerPolicy="strict-origin-when-cross-origin"
                          title="Motion Design Showreel"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>
            {/* Thank you card */}
            <section className="py-24 bg-surf">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-2xl mx-auto text-center">
                  <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="h-px w-12 bg-[#3B6FE8]/30" />
                    <div className="w-2 h-2 rounded-full bg-[#3B6FE8]/60" />
                    <div className="h-px w-12 bg-[#3B6FE8]/30" />
                  </div>
                  <p className="text-[0.7rem] font-mono tracking-[0.25em] uppercase text-[#3B6FE8]/70 mb-4">{project.title}</p>
                  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink tracking-[-0.02em] mb-5">Thank you for watching</h2>
                  <p className="text-ink/50 text-sm leading-[1.9] mb-10 max-w-lg mx-auto">A collection of motion work spanning explainer videos and visual storytelling projects did for Byjus and HighRadius.&nbsp;&nbsp;Reach out if you would like to collaborate or explore the craft behind each piece.</p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {project.behanceUrl && (
                      <a href={project.behanceUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-2 px-5 py-2.5 bg-ink text-surf text-sm font-semibold rounded-full hover:bg-[#3B6FE8] transition-colors duration-300">Watch the Video<ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" /></a>
                    )}
                    <a href="mailto:safiyudheen@gmail.com" className="flex items-center gap-2 px-5 py-2.5 border border-ink/15 text-ink text-sm font-semibold rounded-full hover:border-ink/40 transition-colors">
                      <Mail className="w-3.5 h-3.5" />
                      Ask about this project
                    </a>
                  </div>
                  <div className="mt-12 h-px bg-ink/[0.06] w-full" />
                </motion.div>
              </div>
            </section>
          </>
        ) : project.id === 13 ? (
          <>
            {/* Tynker Explainer Video — landscape tablet */}
            <section className="py-20 bg-surf">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="flex justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full"
                    style={{ maxWidth: 860 }}
                  >
                    <div
                      className="relative"
                      style={{
                        borderRadius: 28,
                        background: "linear-gradient(160deg, #2e2e2e 0%, #111 55%, #1c1c1c 100%)",
                        boxShadow: "0 0 0 1.5px #3d3d3d, inset 0 0 0 1px #4a4a4a, 0 40px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.3)",
                        padding: "18px 14px",
                      }}
                    >
                      <div className="absolute left-1/2 -translate-x-1/2" style={{ top: 7, width: 6, height: 6, borderRadius: "50%", background: "#333", boxShadow: "inset 0 0 0 1px #555" }} />
                      <div className="absolute" style={{ top: -4, right: 120, width: 40, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="absolute" style={{ top: -4, right: 60, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="absolute" style={{ top: -4, right: 24, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="relative overflow-hidden" style={{ borderRadius: 14, background: "#000", aspectRatio: "16 / 9" }}>
                        <iframe
                          src="https://player.vimeo.com/video/1218719990?badge=0&autopause=0&player_id=0&app_id=58479"
                          className="absolute inset-0 w-full h-full border-0"
                          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                          referrerPolicy="strict-origin-when-cross-origin"
                          title="Tynker Explainer Video"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>
            {/* Thank you card */}
            <section className="py-24 bg-surf">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-2xl mx-auto text-center">
                  <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="h-px w-12 bg-[#3B6FE8]/30" />
                    <div className="w-2 h-2 rounded-full bg-[#3B6FE8]/60" />
                    <div className="h-px w-12 bg-[#3B6FE8]/30" />
                  </div>
                  <p className="text-[0.7rem] font-mono tracking-[0.25em] uppercase text-[#3B6FE8]/70 mb-4">{project.title}</p>
                  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink tracking-[-0.02em] mb-5">Thank you for watching</h2>
                  <p className="text-ink/50 text-sm leading-[1.9] mb-10 max-w-lg mx-auto">
                    This explainer video was crafted to make complex ideas feel simple and engaging. Reach out if you would like to collaborate on a similar project.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {project.behanceUrl && (
                      <a href={project.behanceUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-2 px-5 py-2.5 bg-ink text-surf text-sm font-semibold rounded-full hover:bg-[#3B6FE8] transition-colors duration-300">
                        Watch on Behance
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                    <a href="mailto:safiyudheen@gmail.com" className="flex items-center gap-2 px-5 py-2.5 border border-ink/15 text-ink text-sm font-semibold rounded-full hover:border-ink/40 transition-colors">
                      <Mail className="w-3.5 h-3.5" />
                      Ask about this project
                    </a>
                  </div>
                  <div className="mt-12 h-px bg-ink/[0.06] w-full" />
                </motion.div>
              </div>
            </section>
          </>
        ) : project.id === 4 ? (
          <>
            {/* EGfin — portrait phone with Figma prototype */}
            <section className="py-20 bg-surf">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="flex justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative"
                    style={{
                      width: 280,
                      height: 606,
                      borderRadius: 44,
                      background: "linear-gradient(160deg, #2e2e2e 0%, #111 55%, #1c1c1c 100%)",
                      boxShadow: "0 0 0 1.5px #3d3d3d, inset 0 0 0 1px #4a4a4a, 0 32px 64px rgba(0,0,0,0.5), 0 6px 20px rgba(0,0,0,0.35)",
                      padding: "12px 9px",
                    }}
                  >
                    {/* Silent switch */}
                    <div className="absolute" style={{ left: -4, top: 90, width: 4, height: 14, borderRadius: "3px 0 0 3px", background: "#252525", boxShadow: "-1px 0 0 #505050" }} />
                    {/* Volume buttons */}
                    <div className="absolute" style={{ left: -4, top: 124, width: 4, height: 30, borderRadius: "3px 0 0 3px", background: "#252525", boxShadow: "-1px 0 0 #505050" }} />
                    <div className="absolute" style={{ left: -4, top: 164, width: 4, height: 30, borderRadius: "3px 0 0 3px", background: "#252525", boxShadow: "-1px 0 0 #505050" }} />
                    {/* Power button */}
                    <div className="absolute" style={{ right: -4, top: 144, width: 4, height: 48, borderRadius: "0 3px 3px 0", background: "#252525", boxShadow: "1px 0 0 #505050" }} />
                    {/* Screen */}
                    <div className="relative overflow-hidden" style={{ width: "100%", height: "100%", borderRadius: 34, background: "#000" }}>
                      <iframe
                        src="https://embed.figma.com/proto/6B3F2Z8DJMe5AvleeDrBIn/Portfolio-Pages?node-id=122-6820&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=122%3A6847&embed-host=share&hide-ui=1"
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: 360,
                          height: 800,
                          border: "none",
                          transform: "scale(0.728)",
                          transformOrigin: "top left",
                        }}
                        allowFullScreen
                        title="EGfin Prototype"
                      />
                      {/* Dynamic island */}
                      <div className="absolute left-1/2 -translate-x-1/2 z-10 pointer-events-none" style={{ top: 10, width: 96, height: 24, borderRadius: 14, background: "#000" }} />
                      {/* Home indicator */}
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 pointer-events-none" style={{ width: 100, height: 4, borderRadius: 3, background: "rgba(255,255,255,0.3)" }} />
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>
            {/* Thank you card */}
            <section className="py-24 bg-surf">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-2xl mx-auto text-center">
                  <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="h-px w-12 bg-[#3B6FE8]/30" />
                    <div className="w-2 h-2 rounded-full bg-[#3B6FE8]/60" />
                    <div className="h-px w-12 bg-[#3B6FE8]/30" />
                  </div>
                  <p className="text-[0.7rem] font-mono tracking-[0.25em] uppercase text-[#3B6FE8]/70 mb-4">{project.title}</p>
                  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink tracking-[-0.02em] mb-5">Thank you for exploring</h2>
                  <p className="text-ink/50 text-sm leading-[1.9] mb-10 max-w-lg mx-auto">
                    A gamified stock-prediction experience designed to make fintech feel engaging. Reach out if you would like to collaborate or learn more about the design decisions behind this project.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {project.behanceUrl && (
                      <a href={project.behanceUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-2 px-5 py-2.5 bg-ink text-surf text-sm font-semibold rounded-full hover:bg-[#3B6FE8] transition-colors duration-300">
                        View on Behance
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                    <a href="mailto:safiyudheen@gmail.com" className="flex items-center gap-2 px-5 py-2.5 border border-ink/15 text-ink text-sm font-semibold rounded-full hover:border-ink/40 transition-colors">
                      <Mail className="w-3.5 h-3.5" />
                      Ask about this project
                    </a>
                  </div>
                  <div className="mt-12 h-px bg-ink/[0.06] w-full" />
                </motion.div>
              </div>
            </section>
          </>
        ) : project.id === 17 ? (
          <>
            {/* Willow — Know Challenge */}
            <section className="py-20 bg-surf">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="text-center mb-12">
                  <p className="text-[1.09rem] font-mono tracking-[0.22em] text-[#3B6FE8] uppercase mb-3">01 — Know Challenge</p>
                  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink tracking-[-0.02em] mb-4">Gamified Knowledge Testing</h2>
                  <p className="text-ink/50 text-sm max-w-xl mx-auto leading-relaxed">Test platform UI for gamified general knowledge challenges. Fully interactive prototype with onboarding, quiz and results flows.</p>
                </div>
                <div className="flex justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full"
                    style={{ maxWidth: 860 }}
                  >
                    <div
                      className="relative"
                      style={{
                        borderRadius: 28,
                        background: "linear-gradient(160deg, #2e2e2e 0%, #111 55%, #1c1c1c 100%)",
                        boxShadow: "0 0 0 1.5px #3d3d3d, inset 0 0 0 1px #4a4a4a, 0 40px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.3)",
                        padding: "18px 14px",
                      }}
                    >
                      <div className="absolute left-1/2 -translate-x-1/2" style={{ top: 7, width: 6, height: 6, borderRadius: "50%", background: "#333", boxShadow: "inset 0 0 0 1px #555" }} />
                      <div className="absolute" style={{ top: -4, right: 120, width: 40, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="absolute" style={{ top: -4, right: 60, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="absolute" style={{ top: -4, right: 24, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="relative overflow-hidden" style={{ borderRadius: 14, background: "#000", aspectRatio: "16 / 9" }}>
                        <iframe
                          src="https://embed.figma.com/proto/6B3F2Z8DJMe5AvleeDrBIn/Portfolio-Pages?node-id=332-47060&scaling=scale-down-width&content-scaling=fixed&page-id=332%3A46309&starting-point-node-id=332%3A47060&p=f&hide-ui=1&embed-host=share"
                          className="absolute inset-0 w-full h-full border-0"
                          allowFullScreen
                          title="Willow — Know Challenge Prototype"
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
                <div className="mt-8 flex justify-center gap-3">
                  <a href="https://www.behance.net/gallery/172803993/Willow-Know-Challenge-Online-Test-Platform" target="_blank" rel="noreferrer" className="group flex items-center gap-2 px-5 py-2.5 bg-ink text-surf text-sm font-semibold rounded-full hover:bg-[#3B6FE8] transition-colors duration-300">
                    View on Behance <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </section>

            {/* Willow — Learn with Cards */}
            <section className="py-20 bg-card-subtle border-y border-ink/[0.05]">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="text-center mb-12">
                  <p className="text-[1.09rem] font-mono tracking-[0.22em] text-[#3B6FE8] uppercase mb-3">02 — Learn with Cards</p>
                  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink tracking-[-0.02em] mb-4">Micro-Learning Flashcards</h2>
                  <p className="text-ink/50 text-sm max-w-xl mx-auto leading-relaxed">Swipeable card-based learning prototype for bite-sized topic mastery. Exploring micro-learning via intuitive card mechanics.</p>
                </div>
                <div className="flex justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full"
                    style={{ maxWidth: 860 }}
                  >
                    <div
                      className="relative"
                      style={{
                        borderRadius: 28,
                        background: "linear-gradient(160deg, #2e2e2e 0%, #111 55%, #1c1c1c 100%)",
                        boxShadow: "0 0 0 1.5px #3d3d3d, inset 0 0 0 1px #4a4a4a, 0 40px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.3)",
                        padding: "18px 14px",
                      }}
                    >
                      <div className="absolute left-1/2 -translate-x-1/2" style={{ top: 7, width: 6, height: 6, borderRadius: "50%", background: "#333", boxShadow: "inset 0 0 0 1px #555" }} />
                      <div className="absolute" style={{ top: -4, right: 120, width: 40, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="absolute" style={{ top: -4, right: 60, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="absolute" style={{ top: -4, right: 24, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="relative overflow-hidden" style={{ borderRadius: 14, background: "#000", aspectRatio: "16 / 9" }}>
                        <iframe
                          src="https://embed.figma.com/proto/6B3F2Z8DJMe5AvleeDrBIn/Portfolio-Pages?node-id=332-49955&scaling=scale-down-width&content-scaling=fixed&page-id=332%3A46309&starting-point-node-id=332%3A49955&p=f&hide-ui=1&embed-host=share"
                          className="absolute inset-0 w-full h-full border-0"
                          allowFullScreen
                          title="Willow — Learn with Cards Prototype"
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
                <div className="mt-8 flex justify-center gap-3">
                  <a href="https://www.behance.net/gallery/172803471/Willow-Learn-with-Flash-Card-UI" target="_blank" rel="noreferrer" className="group flex items-center gap-2 px-5 py-2.5 bg-ink text-surf text-sm font-semibold rounded-full hover:bg-[#3B6FE8] transition-colors duration-300">
                    View on Behance <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </section>

            {/* Willow — AI Tutor Chatbot */}
            <section className="py-20 bg-surf">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="text-center mb-12">
                  <p className="text-[1.09rem] font-mono tracking-[0.22em] text-[#3B6FE8] uppercase mb-3">03 — AI Tutor Chatbot</p>
                  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink tracking-[-0.02em] mb-4">AI-Powered Tutoring Chat</h2>
                  <p className="text-ink/50 text-sm max-w-xl mx-auto leading-relaxed">Conversational AI tutor interface for subject-specific learning dialogues. Chat interface designed for AI-powered maths and science tutoring.</p>
                </div>
                <div className="flex justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full"
                    style={{ maxWidth: 860 }}
                  >
                    <div
                      className="relative"
                      style={{
                        borderRadius: 28,
                        background: "linear-gradient(160deg, #2e2e2e 0%, #111 55%, #1c1c1c 100%)",
                        boxShadow: "0 0 0 1.5px #3d3d3d, inset 0 0 0 1px #4a4a4a, 0 40px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.3)",
                        padding: "18px 14px",
                      }}
                    >
                      <div className="absolute left-1/2 -translate-x-1/2" style={{ top: 7, width: 6, height: 6, borderRadius: "50%", background: "#333", boxShadow: "inset 0 0 0 1px #555" }} />
                      <div className="absolute" style={{ top: -4, right: 120, width: 40, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="absolute" style={{ top: -4, right: 60, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="absolute" style={{ top: -4, right: 24, width: 28, height: 4, borderRadius: "3px 3px 0 0", background: "#252525", boxShadow: "0 -1px 0 #505050" }} />
                      <div className="relative overflow-hidden" style={{ borderRadius: 14, background: "#000", aspectRatio: "16 / 9" }}>
                        <iframe
                          src="https://embed.figma.com/proto/6B3F2Z8DJMe5AvleeDrBIn/Portfolio-Pages?node-id=332-46310&scaling=scale-down-width&content-scaling=fixed&page-id=332%3A46309&starting-point-node-id=332%3A46310&p=f&hide-ui=1&embed-host=share"
                          className="absolute inset-1 w-full h-full border-0"
                          allowFullScreen
                          title="Willow — AI Tutor Chatbot Prototype"
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
                <div className="mt-8 flex justify-center gap-3">
                  <a href="https://www.behance.net/gallery/172810349/Willow-AI-Tutor-Chatbot-Interface" target="_blank" rel="noreferrer" className="group flex items-center gap-2 px-5 py-2.5 bg-ink text-surf text-sm font-semibold rounded-full hover:bg-[#3B6FE8] transition-colors duration-300">
                    View on Behance <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </section>

            {/* Thank you card */}
            <section className="py-24 bg-card-subtle border-t border-ink/[0.05]">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-2xl mx-auto text-center">
                  <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="h-px w-12 bg-[#3B6FE8]/30" />
                    <div className="w-2 h-2 rounded-full bg-[#3B6FE8]/60" />
                    <div className="h-px w-12 bg-[#3B6FE8]/30" />
                  </div>
                  <p className="text-[0.7rem] font-mono tracking-[0.25em] uppercase text-[#3B6FE8]/70 mb-4">Willow — EdTech Learning Suite</p>
                  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink tracking-[-0.02em] mb-5">Thank you for exploring</h2>
                  <p className="text-ink/50 text-sm leading-[1.9] mb-10 max-w-lg mx-auto">
                    Three interconnected learning experiences designed to make education feel engaging and intuitive. Reach out if you would like to collaborate or learn more about the design decisions.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a href="mailto:safiyudheen@gmail.com" className="flex items-center gap-2 px-5 py-2.5 border border-ink/15 text-ink text-sm font-semibold rounded-full hover:border-ink/40 transition-colors">
                      <Mail className="w-3.5 h-3.5" />
                      Ask about this project
                    </a>
                  </div>
                  <div className="mt-12 h-px bg-ink/[0.06] w-full" />
                </motion.div>
              </div>
            </section>
          </>
        ) : [8, 9, 10].includes(project.id) ? (
          <>
            {/* Fresh Now — portrait phone video */}
            <section className="py-20 bg-surf">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="flex justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative"
                    style={{
                      width: 280,
                      borderRadius: 44,
                      background: "linear-gradient(160deg, #2e2e2e 0%, #111 55%, #1c1c1c 100%)",
                      boxShadow: "0 0 0 1.5px #3d3d3d, inset 0 0 0 1px #4a4a4a, 0 40px 80px rgba(0,0,0,0.45), 0 12px 32px rgba(0,0,0,0.35)",
                      padding: "14px 9px",
                    }}
                  >
                    {/* Side buttons */}
                    <div className="absolute" style={{ top: 80, left: -3, width: 3, height: 28, borderRadius: "3px 0 0 3px", background: "#252525", boxShadow: "-1px 0 0 #505050" }} />
                    <div className="absolute" style={{ top: 120, left: -3, width: 3, height: 44, borderRadius: "3px 0 0 3px", background: "#252525", boxShadow: "-1px 0 0 #505050" }} />
                    <div className="absolute" style={{ top: 172, left: -3, width: 3, height: 44, borderRadius: "3px 0 0 3px", background: "#252525", boxShadow: "-1px 0 0 #505050" }} />
                    <div className="absolute" style={{ top: 110, right: -3, width: 3, height: 60, borderRadius: "0 3px 3px 0", background: "#252525", boxShadow: "1px 0 0 #505050" }} />
                    {/* Screen */}
                    <div
                      className="relative overflow-hidden"
                      style={{ borderRadius: 34, background: "#000", width: "100%", aspectRatio: "9 / 16" }}
                    >
                      <iframe
                        src={`https://player.vimeo.com/video/${project.id === 8 ? "1218720673" : project.id === 9 ? "1218720672" : "1218720671"}?badge=0&autopause=0&player_id=0&app_id=58479`}
                        className="absolute inset-0 w-full h-full border-0"
                        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                        referrerPolicy="strict-origin-when-cross-origin"
                        title={project.title}
                        allowFullScreen
                      />
                      {/* Dynamic island */}
                      <div className="absolute top-3 left-1/2 -translate-x-1/2" style={{ width: 90, height: 26, borderRadius: 13, background: "#000", zIndex: 2 }} />
                      {/* Home indicator */}
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2" style={{ width: 100, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.3)", zIndex: 2 }} />
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>
            {/* Thank you card */}
            <section className="py-24 bg-surf">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-2xl mx-auto text-center">
                  <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="h-px w-12 bg-[#3B6FE8]/30" />
                    <div className="w-2 h-2 rounded-full bg-[#3B6FE8]/60" />
                    <div className="h-px w-12 bg-[#3B6FE8]/30" />
                  </div>
                  <p className="text-[0.7rem] font-mono tracking-[0.25em] uppercase text-[#3B6FE8]/70 mb-4">{project.title}</p>
                  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ink tracking-[-0.02em] mb-5">Thank you for watching</h2>
                  <p className="text-ink/50 text-sm leading-[1.9] mb-10 max-w-lg mx-auto">
                    This campaign film was created to capture the energy and spirit of the Fresh Now brand. Reach out if you would like to collaborate on a similar project.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {project.behanceUrl && (
                      <a href={project.behanceUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-2 px-5 py-2.5 bg-ink text-surf text-sm font-semibold rounded-full hover:bg-[#3B6FE8] transition-colors duration-300">
                        Watch on Behance
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                    <a href="mailto:safiyudheen@gmail.com" className="flex items-center gap-2 px-5 py-2.5 border border-ink/15 text-ink text-sm font-semibold rounded-full hover:border-ink/40 transition-colors">
                      <Mail className="w-3.5 h-3.5" />
                      Ask about this project
                    </a>
                  </div>
                  <div className="mt-12 h-px bg-ink/[0.06] w-full" />
                </motion.div>
              </div>
            </section>
          </>
        ) : (
          <section className="py-24 bg-surf">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl mx-auto text-center py-20 px-8 bg-card-bg rounded-3xl border border-ink/[0.06]"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#3B6FE8]/8 flex items-center justify-center mx-auto mb-7">
                  <div className="w-6 h-6 rounded-full border-2 border-[#3B6FE8]/40 border-dashed" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-ink mb-3 tracking-[-0.02em]">
                  Case study coming soon
                </h2>
                <p className="text-ink/45 leading-[1.8] text-sm">
                  {"A detailed walkthrough of this project — including research, process, decisions, and outcomes — is being prepared. Check back shortly."}
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  {project.behanceUrl && (
                    <a
                      href={project.behanceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-2 px-5 py-2.5 bg-ink text-surf text-sm font-semibold rounded-full hover:bg-[#3B6FE8] transition-colors duration-300"
                    >
                      {project.behanceUrl.includes("drive.google") ? "Watch Showreel" : "View on Behance"}
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  )}
                  <a
                    href="mailto:safiyudheen@gmail.com"
                    className="flex items-center gap-2 px-5 py-2.5 border border-ink/15 text-ink text-sm font-semibold rounded-full hover:border-ink/40 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Ask about this project
                  </a>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* ── Cross Navigation ─────────────────────────────────────────── */}
        <section className="py-20 bg-surf border-t border-ink/[0.06]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-8 h-[1.5px] bg-[#3B6FE8]" />
              <span className="text-[0.7rem] font-mono tracking-[0.22em] text-[#3B6FE8] uppercase">Explore More Work</span>
            </div>

            {/* Same-category picks — 4 cards */}
            {sameCategory.length > 0 && (
              <>
                <h3 className="font-display text-xl font-semibold text-ink tracking-[-0.02em] mb-6">
                  More {project.category}
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
                  {sameCategory.map((sibling, i) => (
                    <motion.div
                      key={sibling.id}
                      onClick={() => navigate(`/project/${sibling.id}`)}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: i * 0.07 }}
                      className="group overflow-hidden rounded-2xl bg-card-subtle cursor-pointer"
                    >
                      <div className="relative overflow-hidden" style={{ height: 180 }}>
                        <img
                          src={sibling.image}
                          alt={sibling.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <p className="text-[0.6rem] font-mono tracking-[0.14em] text-white/45 uppercase mb-1">{sibling.year}</p>
                          <h4 className="font-display font-semibold text-white text-[0.9rem] leading-snug">{sibling.title}</h4>
                        </div>
                        <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            {/* Cross-category picks — 4 cards */}
            {crossCategory.length > 0 && (
              <>
                <h3 className="font-display text-xl font-semibold text-ink tracking-[-0.02em] mb-6">
                  From other disciplines
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                  {crossCategory.map((cross, i) => (
                    <motion.div
                      key={cross.id}
                      onClick={() => navigate(`/project/${cross.id}`)}
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.07 }}
                      className="group overflow-hidden rounded-2xl bg-card-subtle cursor-pointer"
                    >
                      <div className="relative overflow-hidden" style={{ height: 180 }}>
                        <img
                          src={cross.image}
                          alt={cross.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                        <div className="absolute top-3 left-3">
                          <span className="px-2 py-0.5 bg-black/30 backdrop-blur-md text-white/80 text-[0.6rem] rounded-full">
                            {cross.discipline}
                          </span>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h4 className="font-display font-semibold text-white text-[0.9rem] leading-snug">{cross.title}</h4>
                          <p className="text-white/45 text-[0.72rem] mt-0.5">{cross.industry}</p>
                        </div>
                        <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            <div className="text-center">
              <button
                onClick={() => navigate("/")}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 border border-ink/18 text-ink text-sm font-semibold rounded-full hover:border-ink/45 hover:bg-ink hover:text-surf transition-all duration-300"
              >
                View all work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>

        {/* ── Contact + Footer ─────────────────────────────────────────── */}
        <ContactSection />
        <Footer />
      </div>
    </>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:id" element={<ProjectPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
