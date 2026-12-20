export interface HeroStat {
  value: string;
  label: string;
  tone: "ink" | "accent" | "teal";
}

export interface CurrentlyItem {
  label: string;
  value: string;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface NavLink {
  id: "work" | "timeline" | "skills" | "connect";
  label: string;
  href: string;
}

/**
 * Single source of truth for the résumé URL used by Navbar, Hero, Connect, and Command Palette.
 * Drop your PDF at `public/Ojas_Neve_Resume.pdf` and swap this constant to `"/Ojas_Neve_Resume.pdf"`
 * whenever you want to serve it directly from your site instead of Google Drive.
 */
export const RESUME_URL =
  "https://drive.google.com/file/d/1vvW6li4TT3eCQV2gIzfSY7nhtF5Y4jJ1/view?usp=sharing";

export const siteConfig = {
  name: "Ojas Neve",
  firstName: "Ojas",
  lastName: "Neve",
  monogram: "ON",
  location: "Navi Mumbai, Maharashtra, India",
  email: "ojassachinneve@gmail.com",
  // Note: Phone number is intentionally kept only inside the downloadable resume PDF.
  links: {
    linkedin: "https://linkedin.com/in/ojasneve",
    github: "https://github.com/Ojas37",
    resume: RESUME_URL,
  },
  // TODO: Replace with your production domain (or set NEXT_PUBLIC_SITE_URL in Vercel env).
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://ojasneve.vercel.app",
  // Feature flags
  features: {
    // Keep false until the backend LLM route handler is implemented and approved.
    enableAI: false,
    hasPortrait: true,
    portraitSrc: "/ojas-campus.jpg",
    portraitAlt: "Ojas Neve standing in the SIES GST campus courtyard",
  },
  // Tagline (primary draft)
  // Alternate 1: "AI/ML Engineer building measured, deployed LLM & RAG systems."
  // Alternate 2: "Production-first AI/ML Engineer · Retrieval, Agents & FastAPI."
  tagline: "AI/ML Engineer · Generative AI, LLMs & RAG Systems · Production-Oriented",
  metaTitle: "Ojas Neve | AI/ML Engineer, Generative AI, LLMs & RAG",
  // Kept under 160 characters for search snippets.
  metaDescription:
    "AI/ML undergraduate building production-oriented Generative AI, LLM, and RAG systems in Python, benchmarked on retrieval quality and latency.",
  keywords: [
    "Ojas Neve",
    "AI engineer",
    "ML engineer",
    "RAG",
    "LLM",
    "Generative AI",
    "FastAPI",
    "LangChain",
    "Navi Mumbai",
  ],
  credentialsStrip:
    "AI/ML Engineering @ SIES GST (CGPA 8.8) · Winner, ConnectBlue Hackathon 2026 · SEED Hackathon Finalist · 2 AI Internships",
  summary:
    "AI/ML undergraduate building production-oriented Generative AI, LLM, and RAG systems in Python. Experienced in embeddings, dense/sparse/hybrid retrieval, vector databases, prompt engineering, and FastAPI services, with deployed projects benchmarked on retrieval quality and latency.",
  hero: {
    eyebrow: "AI/ML ENGINEER — WITH A PRODUCTION MINDSET",
    subheadlineBefore: "I build LLM and RAG systems that are ",
    subheadlineHighlight: "measured, benchmarked, and actually deployed",
    subheadlineAfter: ".",
    // Top-right floating status card.
    // Because the Subtle Startups internship ended in Jun 2026, defaulting to "Open to AI/ML roles".
    // Previous internship copy (swap back anytime):
    //   title: "Currently shipping",
    //   caption: "AI/ML INTERN @ SUBTLE STARTUPS · RAG SYSTEMS",
    statusCard: {
      title: "Open to AI/ML roles",
      caption: "AI/ML GRAD '27 · SIES GST · NAVI MUMBAI",
    },
    leftCard: {
      caption: "CHUNKS INDEXED · LANCEDB",
      value: "~300K",
    },
    statsCard: {
      header: "OJAS · v1.0 — now in AI/ML",
      items: [
        { value: "70%", label: "AUTOMATION TIME SAVED", tone: "ink" },
        { value: "32 ms", label: "P50 FILTERED SEARCH", tone: "accent" },
        { value: "2×", label: "HACKATHON WIN + FINALIST", tone: "teal" },
      ] satisfies HeroStat[],
    },
  },
  quickFacts: [
    { label: "Location", value: "Navi Mumbai, India" },
    { label: "Education", value: "B.E. AI/ML · SIES GST (8.8)" },
    { label: "Core Focus", value: "LLMs, RAG & Retrieval" },
    { label: "Stack", value: "Python · FastAPI · pgvector" },
  ] satisfies QuickFact[],
  currently: [
    { label: "Status", value: "Open to AI/ML roles" },
    { label: "Focus", value: "Production GenAI, RAG evaluation & low-latency search" },
    { label: "Research", value: "GNN/HGNN quantum error correction (ANTIC-2026)" },
  ] satisfies CurrentlyItem[],
  navLinks: [
    { id: "work", label: "WORK", href: "#work" },
    { id: "timeline", label: "TIMELINE", href: "#timeline" },
    { id: "skills", label: "SKILLS", href: "#skills" },
    { id: "connect", label: "CONNECT", href: "#connect" },
  ] satisfies NavLink[],
  contact: {
    eyebrow: "CONNECT",
    headingBefore: "Let's build something ",
    headingItalic: "together",
    pitch:
      "I'm open to AI/ML engineering roles, internships, and collaborations around LLM pipelines, retrieval systems, and production Python backends. Drop a note or reach out directly.",
  },
};
