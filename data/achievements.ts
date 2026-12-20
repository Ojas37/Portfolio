export type AchievementKind = "publication" | "win" | "finalist" | "certification";

export interface Achievement {
  id: string;
  kind: AchievementKind;
  title: string;
  issuer: string;
  highlight?: boolean;
}

export const achievements: Achievement[] = [
  {
    id: "antic-2026-paper",
    kind: "publication",
    title: "Accepted Paper, ANTIC-2026",
    issuer: "IIIT Lucknow · 21–23 Dec 2026 (Online Presentation)",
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
    id: "stanford-dl",
    kind: "certification",
    title: "Supervised Machine Learning",
    issuer: "Stanford / DeepLearning.AI",
  },
  {
    id: "aws-cloud",
    kind: "certification",
    title: "AWS Academy Graduate: Cloud Foundations",
    issuer: "Amazon Web Services",
  },
  {
    id: "kaggle-ml",
    kind: "certification",
    title: "Introduction to Machine Learning",
    issuer: "Kaggle",
  },
];
