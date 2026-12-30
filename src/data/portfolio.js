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
    status: "Live · Vercel",
    oneLiner: "Unified anime & movie discovery platform backed by a multi-API Express proxy.",
    summary:
      "Full-stack anime and movie discovery platform built with decoupled React and Express services, integrating Jikan, TMDB, and AniList APIs.",
    motivation:
      "Anime metadata, weekly airing schedules, and movie lookups live across fragmented APIs with incompatible response schemas. KIZORA consolidates them behind one normalized backend API.",
    problemSolution:
      "Aggregates anime discovery, search, weekly airing schedules, community reviews, and personal watchlists into one interface backed by a unified Express API proxy.",
    technicalImplementation:
      "React 18 (Vite) frontend communicates with an Express 5 REST API and Mongoose models on MongoDB. External calls to Jikan v4, TMDB v3, and AniList GraphQL are wrapped with node-cache TTL caching, rate limiting, and a fallback store.",
    contribution:
      "Designed and implemented the frontend-backend separation, REST API routes, JWT authentication flow, watchlist CRUD, review/voting endpoints, and external provider normalization layer.",
    stack: ["MongoDB", "Express", "React", "Node.js", "REST API"],
    highlights: [
      "3 external APIs unified behind one Express proxy",
      "JWT auth, watchlists, reviews & voting endpoints",
      "node-cache layer with fallback store & rate limiting",
    ],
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
    id: "forestype",
    title: "ForesType",
    category: "Full-Stack / MERN",
    status: "Source Available",
    oneLiner: "Account-free MERN typing workspace with 9 practice modes and anti-cheat score validation.",
    summary:
      "MERN typing practice platform featuring 9 practice modes, real-time WPM and accuracy analytics, local persistence, and a validated MongoDB leaderboard.",
    motivation:
      "Most typing apps require account creation before tracking progress or mix visual clutter into the practice canvas. ForesType starts immediately in the browser while validating public leaderboard submissions on the server.",
    problemSolution:
      "Gives users an account-free typing workspace with responsive keystroke tracking, personal diagnostics, and server-validated high-score submissions.",
    technicalImplementation:
      "Built on React (Vite) with transient keystroke tracking kept inside useRef hooks to avoid per-keypress re-renders. Personal history persists in versioned localStorage and renders via Recharts; high scores post to an Express + MongoDB Atlas API guarded by scoring bounds and IP rate limiting.",
    contribution:
      "Built the modular practice modes, scoring/consistency math utilities, localStorage analytics persistence, Express leaderboard API, anti-cheat middleware, and rate limiter.",
    stack: ["MongoDB", "Express", "React", "Node.js", "Recharts"],
    highlights: [
      "9 practice modes from classic tests to accuracy drills",
      "useRef typing engine with versioned localStorage stats",
      "Server-side anti-cheat validation & IP rate limiting",
    ],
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
  {
    id: "methyl-molecules",
    title: "MethylMolecules",
    category: "Interactive Frontend / Data",
    status: "Source Available",
    oneLiner: "Filterable periodic table and element property explorer driven by a local dataset.",
    summary:
      "Interactive periodic table and chemistry exploration app built with React, Vite, and structured element datasets.",
    motivation:
      "Static chemistry reference tables make scanning chemical groups and inspecting individual element properties tedious. MethylMolecules turns that dataset into a focused, interactive explorer.",
    problemSolution:
      "Replaces static chemistry reference tables with a responsive, filterable periodic table where users can inspect element properties in detail.",
    technicalImplementation:
      "React 19 and Vite frontend styled with Tailwind CSS v4 and Motion. Modular PeriodicTableSection, ElementTile, CategoryChip, and ElementDetailsDialog components consume a centralized elements.js dataset.",
    contribution:
      "Structured the local chemical element dataset, built reusable tile and category-filter components, and implemented the animated morphing detail dialog.",
    stack: ["React", "Vite", "Tailwind CSS", "Motion", "JavaScript"],
    highlights: [
      "Modular periodic table grid & category chip filtering",
      "Animated morphing dialog for element property details",
      "Decoupled dataset architecture in elements.js",
    ],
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
