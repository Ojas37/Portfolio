export interface LeadershipRole {
  id: string;
  role: string;
  organization: string;
  subtitle: string;
  dates: string;
  current?: boolean;
  focusAreas: string[];
  bullets: string[];
}

export const leadershipRoles: LeadershipRole[] = [
  {
    id: "ecell-sies-gst-secretary",
    role: "Secretary",
    organization: "E-Cell, SIES GST",
    subtitle: "Entrepreneurship Cell · SIES Graduate School of Technology",
    dates: "Jul 2026 – Present",
    current: true,
    focusAreas: ["Events & Workshops", "Team Operations", "CEO & Founder Relations"],
    bullets: [
      "Coordinated E-Cell activities, events, workshops, and competitions—planning meetings, delegating responsibilities across student teams, and maintaining operational documentation.",
      "Collaborated closely with faculty advisors, student teams, and external stakeholders to ensure smooth end-to-end execution of initiatives.",
      "Coordinated directly with CEOs and founders, building and maintaining ongoing partnerships and external relationships.",
    ],
  },
];
