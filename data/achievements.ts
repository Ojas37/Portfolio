export type AchievementKind =
  | "publication"
  | "win"
  | "finalist"
  | "recognition"
  | "certification"
  | "simulation"
  | "appreciation";

export interface Achievement {
  id: string;
  kind: AchievementKind;
  title: string;
  issuer: string;
  date?: string;
  highlight?: boolean;
  proofUrl?: string;
  previewSrc?: string;
  verifyUrl?: string;
}

export const achievements: Achievement[] = [
  {
    id: "antic-2026-paper",
    kind: "publication",
    title: "Accepted Paper, ANTIC-2026",
    issuer: "IIIT Lucknow",
    highlight: true,
  },
  {
    id: "connectblue-2026",
    kind: "win",
    title: "Winner, ConnectBlue Hackathon 2026",
    issuer: "ConnectBlue Hackathon",
    highlight: true,
  },
  {
    id: "seed-hackathon",
    kind: "finalist",
    title: "Finalist, SEED Hackathon 2026",
    issuer: "George Washington University & Boston University (SEED)",
    date: "Dec 9, 2026",
    proofUrl: "/certificates/seed-hackathon-2026.pdf",
    previewSrc: "/certificates/previews/seed-hackathon-2026.webp",
  },
  {
    id: "mastek-deep-blue-s10",
    kind: "finalist",
    title: "Semi-Finalist, Mastek Project Deep Blue (Season 10)",
    issuer: "Mastek Project Deep Blue · Team Entry",
    date: "Nov 2024 – Mar 2025",
    proofUrl: "/certificates/mastek-project-deep-blue-s10.pdf",
    previewSrc: "/certificates/previews/mastek-project-deep-blue-s10.webp",
  },
  {
    id: "iitb-nec-2025",
    kind: "recognition",
    title: "Rank 45, National Entrepreneurship Challenge 2025",
    issuer: "E-Cell, IIT Bombay · Advanced Track",
    date: "2025",
    proofUrl: "/certificates/iitb-nec-2025-rank-45.pdf",
    previewSrc: "/certificates/previews/iitb-nec-2025-rank-45.webp",
  },
  {
    id: "ms-azure-quantum",
    kind: "certification",
    title: "Get started with Azure Quantum",
    issuer: "Microsoft Learn",
    date: "Sep 28, 2026",
    proofUrl: "/certificates/microsoft-azure-quantum.pdf",
    previewSrc: "/certificates/previews/microsoft-azure-quantum.webp",
  },
  {
    id: "aws-cloud",
    kind: "certification",
    title: "AWS Academy Graduate – Cloud Foundations",
    issuer: "AWS Academy · 20 hours",
    date: "Apr 20, 2026",
    proofUrl: "/certificates/aws-cloud-foundations.pdf",
    previewSrc: "/certificates/previews/aws-cloud-foundations.webp",
    verifyUrl: "https://www.credly.com/go/Ch4LyD34",
  },
  {
    id: "gdg-genai-study-jams",
    kind: "certification",
    title: "Gen AI Study Jams",
    issuer: "GDG on Campus · SIES GST",
    date: "Oct 2–31, 2025",
    proofUrl: "/certificates/gdg-gen-ai-study-jams-2025.pdf",
    previewSrc: "/certificates/previews/gdg-gen-ai-study-jams-2025.webp",
  },
  {
    id: "stanford-dl",
    kind: "certification",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI / Stanford Online (Coursera)",
    date: "Jun 7, 2025",
    proofUrl: "/certificates/coursera-stanford-supervised-ml.pdf",
    previewSrc: "/certificates/previews/coursera-stanford-supervised-ml.webp",
    verifyUrl: "https://coursera.org/verify/CL6PLJBVVE8P",
  },
  {
    id: "kaggle-ml",
    kind: "certification",
    title: "Introduction to Machine Learning",
    issuer: "Kaggle",
    date: "Mar 18, 2025",
    proofUrl: "/certificates/kaggle-intro-to-ml.pdf",
    previewSrc: "/certificates/previews/kaggle-intro-to-ml.webp",
  },
  {
    id: "british-airways-forage",
    kind: "simulation",
    title: "Data Science Job Simulation",
    issuer: "British Airways (Forage)",
    date: "Jul 28, 2026",
    proofUrl: "/certificates/british-airways-data-science-simulation.pdf",
    previewSrc: "/certificates/previews/british-airways-data-science-simulation.webp",
  },
  {
    id: "deloitte-forage",
    kind: "simulation",
    title: "Technology Job Simulation",
    issuer: "Deloitte (Forage)",
    date: "Jun 6, 2025",
    proofUrl: "/certificates/deloitte-technology-job-simulation.pdf",
    previewSrc: "/certificates/previews/deloitte-technology-job-simulation.webp",
  },
  {
    id: "iitb-illuminate-2025",
    kind: "appreciation",
    title: "Illuminate Entrepreneurship Bootcamp",
    issuer: "E-Cell, IIT Bombay · SIES GST",
    date: "Oct 10, 2025",
    proofUrl: "/certificates/iitb-illuminate-2025.pdf",
    previewSrc: "/certificates/previews/iitb-illuminate-2025.webp",
  },
];
