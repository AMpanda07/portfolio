export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  accent: string;
}

export interface SkillGroup {
  title: string;
  annotation: string;
  variant: "underline" | "dottedUnderline" | "highlight" | "bracket";
  description: string;
  items: string[];
}

export const PROFILE = {
  handle: "AMpanda07",
  name: "Ayush",
  roles: ["Full-Stack Engineer", "UI Architect", "Creative Developer"],
  location: "India",
  email: "mailto:hello@ampanda07.dev",
  github: "https://github.com/AMpanda07",
  availability: "Open for select projects & collaborations",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "portfolio-v2",
    title: "Interactive Studio Portfolio",
    category: "Design Engineering",
    year: "2026",
    summary:
      "A WebGL-backed developer portfolio combining custom GLSL dithered shaders, spring-physics magnetic controls, and editorial typography.",
    highlights: [
      "Real-time WebGL fragment shader backdrop",
      "Spring-driven magnetic dock & CTA interactions",
      "Composable motion primitives & accessible links",
    ],
    stack: ["Next.js", "TypeScript", "Three.js", "Motion", "Tailwind CSS"],
    repoUrl: "https://github.com/AMpanda07/portfolio",
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
  },
  {
    id: "delibird-mart",
    title: "DelibirdMart Commerce",
    category: "Full-Stack Platform",
    year: "2026",
    summary:
      "End-to-end storefront and inventory platform engineered for fast checkout flows, optimistic cart updates, and clean order orchestration.",
    highlights: [
      "Modular REST API with typed validation",
      "Responsive product catalog & search filtering",
      "Automated order state & inventory tracking",
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    repoUrl: "https://github.com/AMpanda07",
    accent: "from-sky-500/20 via-indigo-500/10 to-transparent",
  },
  {
    id: "spoil-sense",
    title: "SpoilSense",
    category: "Applied ML & Web",
    year: "2026",
    summary:
      "Smart freshness & expiry intelligence tool helping households and kitchens reduce food waste with timely alerts and shelf-life insights.",
    highlights: [
      "Real-time freshness status dashboard",
      "Predictive shelf-life categorization",
      "Low-friction mobile-first capture flow",
    ],
    stack: ["TypeScript", "Next.js", "Python", "REST API"],
    repoUrl: "https://github.com/AMpanda07",
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
  },
  {
    id: "kizora",
    title: "Kizora Workspace",
    category: "Product & Systems",
    year: "2026",
    summary:
      "A focused productivity environment built around keyboard-first navigation, instant state sync, and distraction-free execution.",
    highlights: [
      "Command-palette driven workflows",
      "Optimistic UI updates & local caching",
      "Accessible dark-mode design system",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    repoUrl: "https://github.com/AMpanda07",
    accent: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Interface & Motion",
    annotation: "Craft",
    variant: "underline",
    description:
      "Fluid, accessible interfaces with purposeful micro-interactions and crisp visual hierarchy.",
    items: [
      "React 19 & Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Motion / Framer Motion",
      "Three.js & WebGL",
      "shadcn/ui",
    ],
  },
  {
    title: "Backend & APIs",
    annotation: "Systems",
    variant: "dottedUnderline",
    description:
      "Reliable server architectures, clean data modeling, and low-latency API design.",
    items: [
      "Node.js & Express",
      "Python",
      "PostgreSQL",
      "REST & Webhooks",
      "Auth & Sessions",
      "Cloud Deployment",
    ],
  },
  {
    title: "Tooling & Workflow",
    annotation: "Velocity",
    variant: "highlight",
    description:
      "Automated pipelines, component registries, and disciplined version control.",
    items: [
      "Git & GitHub",
      "Design Systems",
      "Performance Profiling",
      "CLI & Automation",
      "CI/CD",
      "Testing",
    ],
  },
];
