export type Status = "Live" | "In use" | "In development" | "Prototype";
export type Filter = "WEB" | "FULL-STACK" | "AI" | "AUTOMATION" | "MOBILE" | "EDTECH";
export type Visual = "crm" | "studio" | "lms" | "intel" | "youtube" | "whatsapp" | "tasks" | "brand" | "summit" | "mobile";

export interface Project {
  slug: string;
  n: string;
  title: string;
  category: string;
  filters: Filter[];
  summary: string;
  features: string[];
  tech: string[];
  status: Status;
  visual: Visual;
  /** accent used for this project's visual identity */
  tone: string;
  flow?: { title: string; steps: string[] };
  links?: { label: string; href: string }[];
  /** optional real screenshot in /public — shown instead of the coded mockup when present */
  image?: string;
}

export const projects: Project[] = [
  {
    slug: "channeliam-crm",
    n: "01",
    title: "Channeliam CRM",
    category: "Full-Stack SaaS / Business Automation",
    filters: ["FULL-STACK", "AUTOMATION"],
    summary:
      "A centralized multi-workspace CRM and event management platform built to manage business relationships, registrations and event operations.",
    features: ["Multi-workspace management", "Contacts & leads", "Events & registrations", "Attendee management", "Attendance tracking", "QR generation & scanning", "Badge generation & printing", "Payment management", "Team management", "Campaign workflows", "Integration management"],
    tech: ["Next.js", "TypeScript", "Supabase", "React", "Shadcn UI"],
    status: "In development",
    visual: "crm",
    tone: "#6C9FF5",
    flow: { title: "Event operations pipeline", steps: ["Registration", "Payment", "Confirmation", "QR Generation", "CRM", "Check-in", "Badge Printing"] },
  },
  {
    slug: "likah-design-preview-studio",
    n: "02",
    title: "Likah Design Preview Studio",
    category: "AI / 3D / Interactive Design",
    filters: ["AI", "FULL-STACK"],
    summary:
      "An interior design preview platform combining image analysis, redesign workflows and immersive 3D visualization.",
    features: ["Client intake", "Multi-category uploads", "Server-side image analysis", "Interior redesign workflows", "Async 3D Gaussian Splatting reconstruction", "Three.js viewer", "Admin preview studio", "Private client presentations", "Revocable presentation links", "Notification adapters"],
    tech: ["Next.js", "TypeScript", "Three.js", "AI integrations"],
    status: "In development",
    visual: "studio",
    tone: "#B89A7A",
    flow: { title: "From photo to presentation", steps: ["Intake", "Upload", "Analysis", "Redesign", "3D Reconstruction", "Private Preview"] },
  },
  {
    slug: "swaranjanam-lms",
    n: "03",
    title: "Swaranjanam LMS",
    category: "Educational Technology",
    filters: ["EDTECH", "FULL-STACK"],
    summary:
      "A learning management platform designed to simplify student registration, course management and digital learning.",
    features: ["Student registration", "Course management", "Batch management", "Razorpay payments", "Payment synchronization", "Student enrollment", "Learning materials", "Student management"],
    tech: ["Next.js", "TypeScript", "Firebase", "Razorpay"],
    status: "In development",
    visual: "lms",
    tone: "#E0A458",
  },
  {
    slug: "channeliam-audience-intelligence",
    n: "04",
    title: "Channeliam Audience Intelligence",
    category: "AI / Data Intelligence",
    filters: ["AI"],
    summary:
      "An audience intelligence platform designed to transform social media interactions into structured insights.",
    features: ["Profile intelligence", "Audience research", "Social media insights", "Intelligence dashboards", "AI-powered analysis workflows"],
    tech: ["TypeScript", "React", "AI integrations"],
    status: "In development",
    visual: "intel",
    tone: "#7C8CF8",
  },
  {
    slug: "youtube-comment-intelligence",
    n: "05",
    title: "YouTube Comment Intelligence",
    category: "AI / Analytics",
    filters: ["AI"],
    summary:
      "A specialized intelligence system for understanding YouTube audience conversations and comment patterns.",
    features: ["Comment intelligence interface", "Video analysis workflows", "Comment analysis", "Audience insight presentation", "Data visualization", "AI-powered intelligence workflows"],
    tech: ["React", "TypeScript", "YouTube Data API", "AI integrations"],
    status: "Prototype",
    visual: "youtube",
    tone: "#E86A5C",
  },
  {
    slug: "whatsapp-api-dashboard",
    n: "06",
    title: "WhatsApp API Dashboard",
    category: "Business Automation",
    filters: ["AUTOMATION", "FULL-STACK"],
    summary: "A multi-workspace WhatsApp communication management platform.",
    features: ["Multiple business workspaces", "Contact management", "Audience groups", "Campaign builder", "Interactive reply buttons", "Funnel editor", "Link tracking", "Webhook architecture", "WhatsApp API integration architecture"],
    tech: ["Next.js", "TypeScript", "WhatsApp Cloud API", "Webhooks"],
    status: "In development",
    visual: "whatsapp",
    tone: "#3FB68B",
    flow: { title: "Campaign creation journey", steps: ["Workspace", "Audience", "Template", "Reply Buttons", "Funnel", "Send", "Track"] },
  },
  {
    slug: "task-management-system",
    n: "07",
    title: "Task Management System",
    category: "Product Engineering",
    filters: ["FULL-STACK"],
    summary: "A workspace-oriented task and operational management platform.",
    features: ["Super Admin, Admin & user roles", "Workspace switching", "Task management", "Daily reports", "Meeting links", "Bug reporting", "Geofencing-related workflows"],
    tech: ["Next.js", "Supabase", "TypeScript", "Shadcn UI"],
    status: "In use",
    visual: "tasks",
    tone: "#6C9FF5",
  },
  {
    slug: "iamnisha",
    n: "08",
    title: "iamNisha",
    category: "Personal Brand / Web Development",
    filters: ["WEB"],
    summary:
      "A professional digital presence showcasing a media professional's experience, journey and achievements.",
    features: ["Professional profile", "Career presentation", "Interactive sections", "Modern visual design", "Enquiry workflow", "Backend integration"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Firebase", "Cloudinary"],
    status: "Live",
    visual: "brand",
    tone: "#C77D9B",
  },
  {
    slug: "shepower",
    n: "09",
    title: "SHEPOWER",
    category: "Digital Experience / Web Development",
    filters: ["WEB"],
    summary: "A premium digital platform for a women's leadership summit.",
    features: ["Summit homepage", "Masterclasses", "Speaker presentation", "Edition management", "Historical editions", "Event content architecture", "WordPress & Elementor implementation"],
    tech: ["WordPress", "Elementor", "ACF", "React / Vite"],
    status: "Live",
    visual: "summit",
    tone: "#D9567A",
  },
  {
    slug: "skilllink",
    n: "10",
    title: "SkillLink",
    category: "Mobile Application / EdTech",
    filters: ["MOBILE", "EDTECH"],
    summary: "A Flutter-based learning and skill development platform connecting students and teachers.",
    features: ["Student experience", "Teacher experience", "Teacher discovery", "Course management", "Real-time chat", "Skill challenges", "Community events", "Firebase authentication", "Firestore integration"],
    tech: ["Flutter", "Dart", "Firebase", "Firestore"],
    status: "Prototype",
    visual: "mobile",
    tone: "#6C9FF5",
    links: [{ label: "Source on GitHub", href: "https://github.com/Hima-MG/SkillLink" }],
  },
];

export interface ArchiveItem {
  name: string;
  filters: Filter[];
  category: string;
  body: string;
  tech: string[];
  status: Status;
  href?: string;
}

export const archive: ArchiveItem[] = [
  { name: "Civilezy EMS & CRM", filters: ["FULL-STACK", "EDTECH"], category: "Full-Stack", body: "Employee management and CRM workflows for an education business — HR dashboards, lead tracking and reporting.", tech: ["Next.js", "Supabase"], status: "In use" },
  { name: "Civilezy website", filters: ["WEB", "EDTECH"], category: "Web", body: "Educational platform website for civil engineering exam preparation.", tech: ["Next.js", "Firebase", "TypeScript"], status: "Live", href: "https://civilezy.in" },
  { name: "Wincentre website", filters: ["WEB"], category: "Web", body: "Corporate website — planned, built and maintained post-launch.", tech: ["Next.js"], status: "Live", href: "https://wincentre.in" },
  { name: "Channeliam multilingual website", filters: ["WEB"], category: "Web", body: "Multilingual media website with structured content across languages.", tech: ["Next.js", "TypeScript"], status: "In development" },
  { name: "Business Advisory landing page", filters: ["WEB"], category: "Web", body: "Conversion-focused landing page for a business advisory service.", tech: ["Next.js", "Tailwind CSS"], status: "Live" },
  { name: "Business Advisory lead automation", filters: ["AUTOMATION"], category: "Automation", body: "Lead capture flowing into automated follow-up and routing.", tech: ["Webhooks", "WhatsApp API"], status: "In use" },
  { name: "WhatsApp automation", filters: ["AUTOMATION"], category: "Automation", body: "Automated WhatsApp messaging flows for enquiries and campaigns.", tech: ["WhatsApp Cloud API", "Webhooks"], status: "In use" },
  { name: "Prize24 mobile app", filters: ["MOBILE"], category: "Mobile", body: "Product planning and launch support for an app released on Google Play and the App Store.", tech: ["Flutter", "Firebase"], status: "Live" },
  { name: "Car Care", filters: ["MOBILE"], category: "Mobile", body: "Vehicle maintenance tracker with service history and reminders.", tech: ["Flutter", "Firebase"], status: "Prototype", href: "https://github.com/Hima-MG/carcare" },
  ...projects.map<ArchiveItem>((p) => ({ name: p.title, filters: p.filters, category: p.category.split(" / ")[0], body: p.summary, tech: p.tech.slice(0, 3), status: p.status, href: `/work/${p.slug}` })),
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
