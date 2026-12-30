export const PROFILE = {
  monogram: "A/P",
  name: "Ayushman Panda",
  handle: "AMpanda07",
  headlineRole:
    "Computer Science student building full-stack applications, backend APIs, and reliable web systems.",
  intro:
    "B.Tech Computer Science & Engineering student at GIFT Autonomous, Bhubaneswar. Focused on clean frontend-backend separation, REST API architecture, database design, and maintainable UI.",
  roles: [
    "Full-Stack Developer",
    "Backend Engineer",
    "REST API Builder",
    "CS Undergrad",
  ],
  aboutParagraphs: [
    "I'm Ayushman Panda, a B.Tech Computer Science & Engineering student at GIFT Autonomous, Bhubaneswar. I focus on full-stack web development, backend engineering, and building software that stays predictable under real-world conditions.",
    "Across my projects, I prioritize clear system architecture—designing REST APIs, database schemas, caching layers, and input validation on the server while keeping the React frontend responsive and accessible.",
    "Outside of coursework and building software, I enjoy anime, story-driven games, and sketching minimal paper-and-ink interfaces.",
  ],
  interests: ["Backend Systems", "System Design", "Anime", "Gaming"],
  email: "mailto:ayushmanpanda120@gmail.com",
  emailAddress: "ayushmanpanda120@gmail.com",
  github: "https://github.com/AMpanda07",
  repoUrl: "https://github.com/AMpanda07/portfolio",
  liveUrl: "https://ayushman-panda-portfolio.vercel.app/",
  leetcode: "https://leetcode.com/u/curiostatics",
  leetcodeUsername: "curiostatics",
  linkedin: "https://www.linkedin.com/in/ayushman-panda-839425372/",
  x: "https://x.com/errorgeko",
  instagram: "https://www.instagram.com/curiodynam",
};

export const PROJECTS = [
  {
    id: "kizora",
    title: "KIZORA",
    category: "Full-Stack / MERN",
    summary:
      "Full-stack anime and movie discovery platform built with decoupled React and Express services, integrating Jikan, TMDB, and AniList APIs.",
    problemSolution:
      "Aggregates anime discovery, search, weekly airing schedules, community reviews, and personal watchlists into one interface backed by a unified Express API proxy.",
    stack: ["MongoDB", "Express", "React", "Node.js", "REST API"],
    features: [
      "Decoupled React (Vite) frontend on Vercel and Express 5 backend configured for Render",
      "Unified search and discovery powered by Jikan v4, TMDB v3, and AniList GraphQL",
      "JWT authentication, personal watchlists, community reviews, and voting endpoints",
      "Server-side node-cache response caching with fallback store and rate limiting",
    ],
    challenges: [
      "Normalizing inconsistent metadata shapes and rating fields from three separate external providers behind consistent backend endpoints.",
      "Handling upstream rate limits and asynchronous loading states cleanly using AbortController cancellation and response caching.",
    ],
    architecture: "React Client -> Express REST API + node-cache -> Jikan / TMDB / AniList + MongoDB",
    repoUrl: "https://github.com/AMpanda07/KIZORA",
    liveUrl: "https://kizora-zeta.vercel.app",
  },
  {
    id: "methyl-molecules",
    title: "MethylMolecules",
    category: "Interactive Frontend / Data",
    summary:
      "Interactive periodic table and chemistry exploration app built with React, Vite, and structured element datasets.",
    problemSolution:
      "Replaces static chemistry reference tables with a responsive, filterable periodic table where users can inspect element properties in detail.",
    stack: ["React", "Vite", "Tailwind CSS", "Motion", "JavaScript"],
    features: [
      "Interactive periodic table grid built from modular element tile components",
      "Category chip filtering for exploring chemical groups",
      "Expandable element details dialog using animated morphing transitions",
      "Structured local element dataset driving all views consistently",
    ],
    challenges: [
      "Keeping the periodic table layout scannable and interactive across desktop and smaller viewports without crowding element data.",
      "Separating dataset structure from presentation components so new element details can be added cleanly.",
    ],
    architecture: "Structured Element Dataset -> Filter State -> Interactive React Views",
    repoUrl: "https://github.com/AMpanda07/MethylMolecules",
  },
  {
    id: "forestype",
    title: "ForesType",
    category: "Full-Stack / MERN",
    summary:
      "MERN typing practice platform featuring 9 practice modes, real-time WPM and accuracy analytics, local persistence, and a validated MongoDB leaderboard.",
    problemSolution:
      "Gives users an account-free typing workspace with responsive keystroke tracking, personal diagnostics, and server-validated high-score submissions.",
    stack: ["MongoDB", "Express", "React", "Node.js", "Recharts"],
    features: [
      "9 typing practice modes and games with configurable durations and difficulty",
      "WPM, accuracy, CPM, and consistency tracking using React useRef for transient keystroke metrics",
      "Personal analytics dashboard with Recharts trends and versioned localStorage persistence",
      "MongoDB Record Grove leaderboard with server-side anti-cheat validation and IP rate limiting",
    ],
    challenges: [
      "Preventing unnecessary React re-renders during rapid typing by keeping transient keystroke state in refs instead of component state.",
      "Validating submitted scores on the backend (WPM bounds, CPM ratio checks, sanitization, and rate limiting) without requiring user login.",
    ],
    architecture: "React useRef Engine -> localStorage Analytics -> Express Anti-Cheat API -> MongoDB",
    repoUrl: "https://github.com/AMpanda07/ForesType",
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Languages",
    items: ["JavaScript (ES6+)", "Python", "C / C++", "SQL", "HTML5 & CSS3"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "Motion", "Responsive UI"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "GraphQL Consumption"],
  },
  {
    title: "Databases & Caching",
    items: ["MongoDB", "Mongoose", "PostgreSQL", "node-cache", "localStorage"],
  },
  {
    title: "Tools & Deployment",
    items: ["Git & GitHub", "Vercel", "Render", "Postman", "npm"],
  },
  {
    title: "Engineering Practices",
    items: ["System Architecture", "Input Validation", "Rate Limiting", "Accessibility", "Performance"],
  },
];
