export type TimelineKind = "experience" | "education";

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  title: string;
  organization: string;
  modeOrLocation: string;
  dates: string;
  highlightMetric?: string;
  bullets: string[];
}

export const timeline: TimelineEntry[] = [
  {
    id: "subtle-startups",
    kind: "experience",
    title: "AI/ML Product Engineer Intern",
    organization: "Subtle Startups",
    modeOrLocation: "Hybrid",
    dates: "Apr 2026 – Jun 2026",
    highlightMetric: "70% faster workflows",
    bullets: [
      "Built LLM-powered automation workflows using n8n, REST APIs, webhooks, and Gmail, reducing manual business-process turnaround time by 70%.",
      "Delivered 5+ client projects per week covering AI-assisted solutions, integrations, testing, deployment, and documentation.",
    ],
  },
  {
    id: "codeclause",
    kind: "experience",
    title: "AI Intern",
    organization: "CodeClause",
    modeOrLocation: "Remote",
    dates: "Aug 2025 – Sep 2025",
    highlightMetric: "70% / 60% time cut",
    bullets: [
      "Developed Python AI applications with FastAPI, spaCy, and Hugging Face Transformers for NLP, information extraction, and text summarization.",
      "Built document-analysis and candidate-assessment solutions, cutting assessment time by 70% and manual legal review time by 60%.",
    ],
  },
  {
    id: "sies-gst",
    kind: "education",
    title: "B.E., Artificial Intelligence & Machine Learning",
    organization: "SIES Graduate School of Technology",
    modeOrLocation: "Navi Mumbai",
    dates: "Aug 2023 – May 2027",
    highlightMetric: "CGPA 8.8",
    bullets: [
      "Undergraduate degree focused on machine learning, natural language processing, information retrieval, and production software engineering.",
    ],
  },
];
