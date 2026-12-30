export const PROFILE = {
  monogram: "A/P",
  name: "Ayushman Panda",
  handle: "AMpanda07",
  headlineRole:
    "Computer Science student building full-stack applications, exploring backend engineering, and integrating AI into practical software.",
  intro:
    "Currently pursuing B.Tech in Computer Science & Engineering at GIFT Autonomous, Bhubaneswar. I focus on clean frontend-backend separation, reliable APIs, and purposeful interfaces.",
  roles: [
    "Full-Stack Developer",
    "Backend Explorer",
    "AI Integrator",
    "CS Undergrad",
  ],
  aboutParagraphs: [
    "I'm Ayushman Panda, a B.Tech Computer Science & Engineering student at GIFT Autonomous, Bhubaneswar. My focus sits at the intersection of full-stack web engineering, backend architecture, and practical AI integration.",
    "When building software, I prefer understanding the system end-to-end—from designing clean API contracts, database schemas, and caching layers to crafting responsive, accessible interfaces that stay fast under real network constraints.",
    "Outside of engineering, I unwind with anime, story-driven games, and sketching UI ideas—which often inspires the warm paper-and-ink aesthetic of my personal projects.",
  ],
  interests: ["Backend Systems", "Applied AI", "Anime", "Gaming"],
  email: "mailto:ayushmanpanda120@gmail.com",
  github: "https://github.com/AMpanda07",
  repoUrl: "https://github.com/AMpanda07/portfolio",
  liveUrl: "https://ayushman-panda-portfolio-ayushmans-projects-254c2b11.vercel.app",
  leetcode: "https://leetcode.com/u/curiostatics",
  leetcodeUsername: "curiostatics",
  linkedin: "https://www.linkedin.com/in/ayushman-panda/",
  x: "https://x.com",
};

export const PROJECTS = [
  {
    id: "kizora",
    title: "KIZORA",
    category: "Full-Stack / MERN",
    summary:
      "Anime streaming web application built with a decoupled MERN architecture for fast discovery, search, and episode playback.",
    problemSolution:
      "Built to unify anime catalog browsing, search, and multi-source episode streaming inside a clean, distraction-free interface without heavy client bloat.",
    stack: ["MongoDB", "Express", "React", "Node.js", "REST API"],
    features: [
      "Decoupled React frontend and Node.js/Express backend API",
      "Anime discovery feeds and responsive title search",
      "Streaming provider integration with episode player switching",
      "Deployed with environment-based API configuration",
    ],
    challenges: [
      "Normalizing inconsistent metadata and episode streams from external streaming providers behind a unified backend proxy.",
      "Keeping the episode player responsive across viewports while managing asynchronous stream loading states.",
    ],
    architecture: "React Client -> Express REST Proxy -> Provider APIs + MongoDB",
    repoUrl: "https://github.com/AMpanda07",
  },
  {
    id: "methyl-molecules",
    title: "MethylMolecules",
    category: "Interactive Learning / Data",
    summary:
      "Chemistry learning and exploration platform designed to make element properties and molecular concepts interactive.",
    problemSolution:
      "Turns static chemistry reference tables into a structured, data-driven explorer where students can inspect elements and molecular relationships interactively.",
    stack: ["React", "Python", "Data Visualization", "JSON"],
    features: [
      "Interactive element inspection and property breakdown",
      "Molecular learning views backed by structured chemical datasets",
      "Data-driven component architecture for extending new compounds",
    ],
    challenges: [
      "Structuring chemical element and molecular datasets cleanly so interactive views update without redundant data transformations.",
      "Presenting dense scientific attributes clearly on smaller mobile screens without horizontal clutter.",
    ],
    architecture: "Structured Chemical Dataset -> Python/Data Layer -> Interactive React Views",
    repoUrl: "https://github.com/AMpanda07",
  },
  {
    id: "typing-app",
    title: "Typing App",
    category: "Real-Time / MERN",
    summary:
      "Focused typing practice application with real-time WPM speed calculation, accuracy tracking, and session performance feedback.",
    problemSolution:
      "Provides an uncluttered practice environment that measures typing cadence, error rates, and progress without visual noise.",
    stack: ["MongoDB", "Express", "React", "Node.js", "WebSockets"],
    features: [
      "Real-time typing speed (WPM) and accuracy calculation",
      "Keystroke-level error tracking and session summaries",
      "WebSocket-ready architecture for live session updates",
    ],
    challenges: [
      "Keeping keystroke state updates smooth at high typing speeds without triggering unnecessary full-component re-renders.",
      "Handling accurate WPM and error-rate calculations across edge cases like rapid backspaces and word boundaries.",
    ],
    architecture: "Keystroke Event Loop -> Metrics Engine -> WebSocket / MERN Persistence",
    repoUrl: "https://github.com/AMpanda07",
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Languages",
    items: ["JavaScript (ES6+)", "Python", "C / C++", "SQL", "HTML5 & CSS3"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Motion", "Responsive UI"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "WebSockets", "GraphQL Consumption"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "PostgreSQL", "LocalStorage Caching"],
  },
  {
    title: "Tools & Deployment",
    items: ["Git & GitHub", "Vercel", "VS Code", "Postman", "npm"],
  },
  {
    title: "AI & Integrations",
    items: ["LLM API Integration", "Prompt Engineering", "AI-Assisted Workflows"],
  },
];
