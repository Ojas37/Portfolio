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
    title: "Finalist, SEED Hackathon",
    issuer: "SEED Hackathon",
  },
  {
    id: "mastek-deep-blue-s10",
    kind: "finalist",
    title: "Semi-Finalist, Mastek Project Deep Blue (Season 10)",
    issuer: "Mastek Project Deep Blue · Team Entry",
  },
  {
    id: "iitb-nec-2025",
    kind: "recognition",
    title: "Rank 45, National Entrepreneurship Challenge 2025",
    issuer: "E-Cell, IIT Bombay · Advanced Track",
    date: "2025",
    proofUrl: "/certificates/iitb-nec-2025-rank-45.pdf",
  },
  {
    id: "ms-azure-quantum",
    kind: "certification",
    title: "Get started with Azure Quantum",
    issuer: "Microsoft Learn",
    date: "Sep 28, 2026",
    proofUrl: "/certificates/microsoft-azure-quantum.pdf",
  },
  {
    id: "aws-cloud",
    kind: "certification",
    title: "AWS Academy Graduate – Cloud Foundations",
    issuer: "AWS Academy · 20 hours",
    date: "Apr 20, 2026",
    proofUrl: "/certificates/aws-cloud-foundations.pdf",
    verifyUrl: "https://www.credly.com/go/Ch4LyD34",
  },
  {
    id: "gdg-genai-study-jams",
    kind: "certification",
    title: "Gen AI Study Jams",
    issuer: "GDG on Campus · SIES GST",
    date: "Oct 2–31, 2025",
    proofUrl: "/certificates/gdg-gen-ai-study-jams-2025.pdf",
  },
  {
    id: "stanford-dl",
    kind: "certification",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI / Stanford Online (Coursera)",
    date: "Jun 7, 2025",
    proofUrl: "/certificates/coursera-stanford-supervised-ml.pdf",
    verifyUrl: "https://coursera.org/verify/CL6PLJBVVE8P",
  },
  {
    id: "kaggle-ml",
    kind: "certification",
    title: "Introduction to Machine Learning",
    issuer: "Kaggle",
    date: "Mar 18, 2025",
    proofUrl: "/certificates/kaggle-intro-to-ml.pdf",
  },
  {
    id: "british-airways-forage",
    kind: "simulation",
    title: "Data Science Job Simulation",
    issuer: "British Airways (Forage)",
    date: "Jul 28, 2026",
    proofUrl: "/certificates/british-airways-data-science-simulation.pdf",
  },
  {
    id: "deloitte-forage",
    kind: "simulation",
    title: "Technology Job Simulation",
    issuer: "Deloitte (Forage)",
    date: "Jun 6, 2025",
    proofUrl: "/certificates/deloitte-technology-job-simulation.pdf",
  },
  {
    id: "iitb-illuminate-2025",
    kind: "appreciation",
    title: "Illuminate Entrepreneurship Bootcamp",
    issuer: "E-Cell, IIT Bombay · SIES GST",
    date: "Oct 10, 2025",
    proofUrl: "/certificates/iitb-illuminate-2025.pdf",
  },
];
