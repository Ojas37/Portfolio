export type AchievementKind = "publication" | "win" | "finalist" | "certification" | "simulation";

export interface Achievement {
  id: string;
  kind: AchievementKind;
  title: string;
  issuer: string;
  date?: string;
  highlight?: boolean;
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
    id: "aws-cloud",
    kind: "certification",
    title: "AWS Academy Graduate – Cloud Foundations",
    issuer: "AWS Academy",
    date: "Jan–Apr 2026",
  },
  {
    id: "stanford-dl",
    kind: "certification",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI / Stanford (Coursera)",
    date: "Jun 2025",
  },
  {
    id: "kaggle-ml",
    kind: "certification",
    title: "Introduction to Machine Learning",
    issuer: "Kaggle",
    date: "Mar 2025",
  },
  {
    id: "british-airways-forage",
    kind: "simulation",
    title: "Data Science Job Simulation",
    issuer: "British Airways (Forage)",
    date: "Jul 2026",
  },
  {
    id: "deloitte-forage",
    kind: "simulation",
    title: "Technology Job Simulation",
    issuer: "Deloitte (Forage)",
    date: "Jun 2025",
  },
];
