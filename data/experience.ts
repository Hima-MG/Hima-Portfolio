export interface Role {
  role: string;
  company: string;
  /** null when no verified date is on record yet */
  period: string | null;
  type: string;
  points: string[];
}

export const experience: Role[] = [
  {
    role: "IT Head",
    company: "Wincentre",
    period: "Mar 2026 — Present",
    type: "Full-time",
    points: [
      "Own the lifecycle of 4+ concurrent digital initiatives — website, CRM and Employee Management System.",
      "Directed the design and rollout of the CRM platform, improving lead tracking and customer data visibility.",
      "Directed the EMS implementation, digitising HR workflows and internal dashboard reporting.",
      "Lead process improvement across IT, marketing and content teams.",
    ],
  },
  {
    role: "Website Developer & Manager",
    company: "Channeliam",
    period: null,
    type: "Product & web",
    points: [
      "Build and manage Channeliam's web presence and internal product suite.",
      "Engineer business systems — CRM and event operations, task management, WhatsApp automation and audience intelligence tools.",
      "Drive digital transformation from requirements to deployment.",
    ],
  },
  {
    role: "Partner & Product Development Associate",
    company: "Prize24 (Aid Soft)",
    period: "Mar 2026 — Present",
    type: "Concurrent",
    points: [
      "Roadmap planning, requirement gathering and feature prioritisation for a mobile application.",
      "Coordinated launch of the Prize24 app on Google Play and the Apple App Store.",
    ],
  },
  {
    role: "Flutter Development Intern",
    company: "Irohub Infotech",
    period: "Jul 2025 — Dec 2025",
    type: "Internship",
    points: [
      "Built within Agile/Scrum sprints — Firebase and API integrations, testing and debugging.",
      "Contributed to the development and deployment of a production mobile application.",
    ],
  },
];
