// =============================================================================
// PORTFOLIO CONFIGURATION & DATA FILE
// =============================================================================
// All personal information, projects, links, skills, and quotes are defined here.
// To change any text, image, or link on your portfolio, simply edit the values below.
//
// 💡 TIPS FOR IMAGES & RESUME:
// - Place image files in the "public" folder (e.g. public/profile.jpg, public/newBackground.png).
// - Reference them with a leading slash: "/profile.jpg" or "/newBackground.png".
// - When you run `npm run build`, Vite automatically includes everything in "public".
// =============================================================================

// -----------------------------------------------------------------------------
// 1. PROFILE DETAILS
// -----------------------------------------------------------------------------
export const profile = {
  name: "Abhinav Kumar",
  initials: "AB",
  role: "Developer in Progress · Builder by Passion",
  intro:
    "Curious by nature, developer by choice. I turn ideas into interactive experiences, build tools that make life easier, and constantly push myself to create better software.",
  email: "003abhinavkumar@gmail.com",

  // Social & Coding Links
  github: "https://github.com/Justsnav",
  linkedin: "https://www.linkedin.com/in/kumar-abhi-nav",
  leetcode: "https://leetcode.com/u/rag_spark_40/",
  leetcodeUsername: "rag_spark_40",
  githubUsername: "Justsnav",
  codolio: "https://codolio.com/profile/rag_spark_40",

  // Assets (located in the /public folder)
  resumeUrl: "/Abhinav_KS_Resume.pdf",
  avatarUrl: "/profile.jpg",          // Your circular profile picture
  bannerUrl: "/banner.webp",          // Hero section background image
  // Line shown on the banner (each item starts on a new line)
  bannerText: [
    "Until I get what I want, I will not give up!",
    "Well, not giving up is my only weapon!",
  ],
};

// -----------------------------------------------------------------------------
// 2. PROJECTS
// -----------------------------------------------------------------------------
// To add a new project, simply copy one of the objects below and paste it into the array.
// - github: Your GitHub repo link (e.g. "https://github.com/Justsnav/repo-name")
// - demo: Your live deployed link (e.g. "https://myproject.vercel.app") - leave "" if none
// - accent: Card theme color: "violet" | "blue" | "green" | "orange"
// - image: Screenshot in the public folder (e.g. "/projects/kalasetu.webp") - optional
// - flow: Short steps drawn on the card when there is no image - optional
//
// ORDER = IMPORTANCE: the first project gets the large featured card.
// -----------------------------------------------------------------------------
export interface Project {
  name: string;
  description: string;
  tags: string[];
  accent: "violet" | "blue" | "green" | "orange";
  github?: string; // GitHub repository URL (leave "" or omit if not available)
  demo?: string;   // Live demo URL (leave "" or omit if not available)
  image?: string;  // Screenshot path inside /public
  flow?: string[]; // Steps shown on the card when there is no image
}

export const projects: Project[] = [
  {
    name: "KalaSetu",
    description:
      "A digital platform built to connect artisans directly with potential buyers and help preserve traditional craftsmanship. Combines product discovery and artisan-focused tools with an AI-powered chatbot, digital bookkeeping, and learning resources to support artisans in managing and growing their businesses.",
    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "NodeJS",
      "Express",
      "MongoDB",
    ],
    accent: "orange",
    github: "https://github.com/Justsnav/KalaSetu",
    demo: "https://kala-setu-rho.vercel.app/",
    image: "/projects/kalasetu.webp",
  },
  {
    name: "AarogyaAI",
    description:
      "A pharmacogenomics platform that checks medicines against a patient's genes. It reads genomic (VCF) reports, flags risky drug and gene combinations using CPIC guidelines, and gives patients, doctors, and admins their own dashboards.",
    tags: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini API",
    ],
    accent: "blue",
    github: "https://github.com/Justsnav/AarogyaAI",
    demo: "",
    image: "/projects/aarogya-ai.webp",
  },
  {
    name: "Email Scheduler",
    description:
      "An email scheduling backend in TypeScript where users schedule emails for a future time, and a queue-backed worker (BullMQ, Redis, PostgreSQL) sends them reliably with automatic retries, rate limiting, and a full delivery history.",
    tags: [
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "ioredis",
      "Nodemailer",
      "Zod",
      "Docker Compose",
    ],
    accent: "green",
    github: "https://github.com/Justsnav/Email-Scheduler",
    image: "/projects/email-scheduler.webp",
  },
  {
    name: "Prompt Optimizer",
    description:
      "A full-stack developer tool that helps users refine LLM prompts by removing unnecessary wording and reducing token usage. Features a rule-based prompt compression engine, token counting, estimated API cost analysis, secure authentication, and saved prompt history.",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "js-tiktoken",
    ],
    accent: "violet",
    github: "", // 👈 No public repo found yet: add the link here once it is on GitHub
    demo: "",
    image: "/projects/prompt-optimizer.webp",
  },
  {
    name: "Task Manager",
    description:
      "A full-stack task management application designed to simplify daily planning and improve productivity. Enables users to organize tasks, manage their progress, prioritize work, and maintain a structured workflow through an intuitive interface backed by RESTful APIs and persistent database storage.",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
    ],
    accent: "blue",
    github: "https://github.com/Justsnav/Task-Manager",
    demo: "",
    image: "/projects/task-manager.webp",
  },
  {
    name: "Expense Tracker",
    description:
      "A personal finance application that helps users record expenses, categorize transactions, and understand their spending habits. Includes structured expense tracking, visual summaries, and insights into spending patterns to support better budgeting and more informed financial decisions.",
    tags: [
      "React",
      "TypeScript",
      "Firebase",
      "Data Visualization",
    ],
    accent: "green",
    github: "https://github.com/Justsnav/Expense-Tracker",
    demo: "https://expense-tracker-kappa-liard-47.vercel.app",
    image: "/projects/expense-tracker.webp",
  },
];

// -----------------------------------------------------------------------------
// 3. CODING PROFILES
// -----------------------------------------------------------------------------
// Format: [Platform Name, Username / Handle, Profile URL]
// -----------------------------------------------------------------------------
export const codingProfiles = [
  ["LeetCode", "rag_spark_40", "https://leetcode.com/u/rag_spark_40/"],
  ["Codeforces", "YOUR_CODEFORCES_USERNAME", "https://codeforces.com/profile/rag-spark-40"],
  ["CodeChef", "YOUR_CODECHEF_USERNAME", "YOUR_CODECHEF_PROFILE_URL"],
  ["GeeksforGeeks", "YOUR_GFG_USERNAME", "YOUR_GFG_PROFILE_URL"],
  ["HackerRank", "YOUR_HACKERRANK_USERNAME", "YOUR_HACKERRANK_PROFILE_URL"],
  ["AtCoder", "YOUR_ATCODER_USERNAME", "YOUR_ATCODER_PROFILE_URL"],
  ["GitHub", "Justsnav", "https://github.com/Justsnav"],
] as const;

// -----------------------------------------------------------------------------
// 4. TECH STACK & TOOLS
// -----------------------------------------------------------------------------
// Format: [Display Label, Devicon Icon Path]
// Icons are fetched automatically from devicon.dev via cdn.jsdelivr.net
// -----------------------------------------------------------------------------
export const tech = [
  ["C++", "cplusplus/cplusplus-original.svg"],
  ["JavaScript", "javascript/javascript-original.svg"],
  ["TypeScript", "typescript/typescript-original.svg"],
  ["SQL", "azuresqldatabase/azuresqldatabase-original.svg"],
  ["HTML", "html5/html5-original.svg"],
  ["CSS", "css3/css3-original.svg"],
  ["React", "react/react-original.svg"],
  ["Tailwind CSS", "tailwindcss/tailwindcss-original.svg"],
  ["Node.js", "nodejs/nodejs-original.svg"],
  ["Express", "express/express-original.svg"],
  ["MongoDB", "mongodb/mongodb-original.svg"],
  ["MySQL", "mysql/mysql-original.svg"],
  ["Firebase", "firebase/firebase-plain.svg"],
  ["Git", "git/git-original.svg"],
  ["GitHub", "github/github-original.svg"],
] as const;

// -----------------------------------------------------------------------------
// 5. BHAGAVAD GITA QUOTES (one is shown each day)
// -----------------------------------------------------------------------------
// Format: [Quote text, Chapter and verse]
// -----------------------------------------------------------------------------
export const quotes = [
  ["You have a right to your actions, but never to the fruits of your actions.", "Bhagavad Gita 2.47"],
  ["Let go of attachment and stay even in success and failure. That evenness of mind is yoga.", "Bhagavad Gita 2.48"],
  ["Yoga is skill in action.", "Bhagavad Gita 2.50"],
  ["Heat and cold, pleasure and pain come and go. They do not last, so learn to endure them.", "Bhagavad Gita 2.14"],
  ["On this path no effort is ever lost. Even a little of it protects you from great fear.", "Bhagavad Gita 2.40"],
  ["Do the work that is yours to do, for action is better than inaction.", "Bhagavad Gita 3.8"],
  ["It is better to follow your own path imperfectly than to follow another’s path well.", "Bhagavad Gita 3.35"],
  ["Nothing in this world purifies like knowledge.", "Bhagavad Gita 4.38"],
  ["Lift yourself up by your own self, and do not let yourself sink. You are your own friend, and your own enemy.", "Bhagavad Gita 6.5"],
  ["The mind is restless and hard to control, but it can be mastered through practice and detachment.", "Bhagavad Gita 6.35"],
];
