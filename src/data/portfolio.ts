export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export const PROFILE = {
  monogram: "A/P",
  name: "Ayushman Panda",
  handle: "AMpanda07",
  tagline: "A B.Tech CSE student, developer and anime enthusiast.",
  roles: ["B.Tech CSE Student", "Full-Stack Developer", "Anime Enthusiast"],
  about:
    "I'm Ayushman, a B.Tech CSE student at GIFT Autonomous Bhubaneswar. I love coding, anime, gaming and exploring new tech like AI and Web Dev.",
  traits: ["Developer", "Anime Fan", "Gamer", "Learner"],
  email: "mailto:ayushmanpanda120@gmail.com",
  github: "https://github.com/AMpanda07",
  leetcode: "https://leetcode.com/u/AMpanda07",
  leetcodeUsername: "AMpanda07",
  linkedin: "https://linkedin.com",
  x: "https://x.com",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "kizora",
    title: "KIZORA",
    summary: "Anime streaming & review platform",
    stack: ["MERN", "React", "Node.js"],
    repoUrl: "https://github.com/AMpanda07",
  },
  {
    id: "methyl-molecules",
    title: "MethylMolecules",
    summary: "Chemistry notebook & molecule explorer",
    stack: ["React", "Python", "Data Viz"],
    repoUrl: "https://github.com/AMpanda07",
  },
  {
    id: "typing-app",
    title: "Typing App",
    summary: "Type. Improve. Repeat.",
    stack: ["MERN", "WebSockets"],
    repoUrl: "https://github.com/AMpanda07",
  },
];
