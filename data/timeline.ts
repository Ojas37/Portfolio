export type TimelineKind = "research" | "experience" | "education";

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  title: string;
  organization: string;
  modeOrLocation: string;
  dates: string;
  highlightMetric?: string;
  bullets: string[];
  proofUrl?: string;
  previewSrc?: string;
}

export const timeline: TimelineEntry[] = [
  {
    id: "antic-2026-qec",
    kind: "research",
    title: "Online Adaptive GNN/HGNN Quantum Error Correction Decoder",
    organization: "ANTIC-2026 · IIIT Lucknow",
    modeOrLocation: "Accepted Paper",
    dates: "Dec 2026",
    highlightMetric: "90.89% balanced acc.",
    bullets: [
      "Research problem: decoding quantum error-correcting surface-code syndromes (Stim circuit-level noise simulation, code distances d = 3, 5, 7) under drifting hardware noise and adversarial perturbations via online adaptation without catastrophic forgetting.",
      "Modeled Tanner-graph representations with spatial-temporal GNN and HGNN decoders (GATv2 attention, GRU temporal modeling, and an equivariant HGNN variant) using continual learning with EWC and TAR.",
      "Evaluated robustness under adversarial syndrome noise and zero-shot generalization alongside MWPM and BP-OSD comparison decoders, tracking balanced accuracy and forgetting.",
      "Achieved 90.89% balanced accuracy (reported as balanced accuracy, not plain accuracy); paper accepted at ANTIC-2026 (IIIT Lucknow, India).",
    ],
  },
  {
    id: "subtle-startups",
    kind: "experience",
    title: "AI/ML Product Engineer Intern",
    organization: "Subtle Startups",
    modeOrLocation: "Hybrid",
    dates: "23 Mar 2026 – 23 Jun 2026",
    highlightMetric: "70% faster workflows",
    bullets: [
      "Built LLM-powered automation workflows using n8n, REST APIs, webhooks, and Gmail, reducing manual business-process turnaround time by 70%.",
      "Delivered 5+ client projects per week covering AI-assisted solutions, integrations, testing, deployment, and documentation.",
    ],
    proofUrl: "/certificates/subtle-startups-apprenticeship.pdf",
    previewSrc: "/certificates/previews/subtle-startups-apprenticeship.webp",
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
