export const LINKS = {
  github: "https://github.com/davidberbecar30",
  linkedin: "https://www.linkedin.com/in/david-berbecar-88709135a/",
  email: "berbecardavid681@gmail.com",
  resume: "/David_Berbecar_Resume.pdf",
}

export interface Project {
  index: string
  title: string
  tagline: string
  period: string
  description: string
  stack: string[]
  repo?: string
  live?: string
  /** Label for the live-link button (defaults to "Live") */
  liveLabel?: string
  /** Shown when there is no public repo */
  sourceNote?: string
  /** Card spans the full grid width */
  wide?: boolean
}

/** Resume projects, in resume order — these lead the page. */
export const FEATURED_PROJECTS: Project[] = [
  {
    index: "01",
    title: "LLM from Scratch",
    tagline: "GPT built from first principles",
    period: "JUL 2026",
    description:
      "A GPT-style language model written from the ground up in PyTorch — multi-head self-attention, transformer blocks, byte-pair tokenization and the full training loop, no high-level model libraries. Pretrained on raw text, then loaded with OpenAI's GPT-2 weights and finetuned twice: once as a spam classifier, once for instruction-following.",
    stack: ["Python", "PyTorch", "Transformers", "Attention", "Finetuning", "Jupyter"],
    repo: "https://github.com/davidberbecar30/LLM-from-scratch",
    wide: true,
  },
  {
    index: "02",
    title: "klr",
    tagline: "Git, rebuilt from scratch",
    period: "2026",
    description:
      "A working Git implementation in pure Python — no external libraries, no shortcuts. klr reads and writes real Git objects, so the repositories it creates are fully compatible with native Git: clonable, pushable to GitHub, and inspectable with the standard git CLI.",
    stack: ["Python", "Git Internals", "CLI", "Zero Dependencies"],
    repo: "https://github.com/davidberbecar30/klr---versioning-system",
  },
  {
    index: "03",
    title: "FrontRow",
    tagline: "Event ticketing platform",
    period: "2025 — 2026",
    description:
      "Production-ready, full-stack ticketing platform: real-time purchasing with per-date availability, QR tickets delivered by email, camera-based check-in scanning, live prize draws over WebSockets, and AI outfit suggestions driven by live weather. Tested end-to-end with Jest, Supertest and Playwright.",
    stack: ["React", "Node.js", "Express", "GraphQL", "PostgreSQL", "WebSockets"],
    repo: "https://github.com/davidberbecar30/FrontRow",
    live: "https://front-row-frontend.vercel.app/",
  },
  {
    index: "04",
    title: "Hotel Management System",
    tagline: "Booking REST API",
    period: "FEB — MAR 2026",
    description:
      "Hotel booking platform API in Spring Boot with JWT authentication, role-based access control, and modular endpoints for bookings, room availability and automatic pricing. JPA/Hibernate persistence, with the whole stack provisioned through Docker Compose.",
    stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "JPA / Hibernate", "Docker"],
    sourceNote: "SOURCE ON REQUEST",
  },
  {
    index: "05",
    title: "Matchmaking App",
    tagline: "WinUI 3 desktop platform",
    period: "JAN 2026",
    description:
      "Windows desktop matchmaking platform built with WinUI 3 and MVVM — profile management, bidding display and dynamic UI state over a layered service architecture. Solved WinRT data-binding constraints with x:Load for null-safe rendering.",
    stack: ["C#", "WinUI 3", "MVVM", "XAML"],
    repo: "https://github.com/davidberbecar30/UBB-SE-2026-digital-cupids",
  },
  {
    index: "06",
    title: "DeepDescent",
    tagline: "Roblox horror game",
    period: "2026",
    description:
      "Single-player submarine horror built solo in Roblox Studio. You wake in a crippled sub at the bottom of a trench — restore power, piece together the captain's log and escape a blind creature that hunts purely by sound. One failing flashlight, rising floodwater, no health bar. Playable free on Roblox.",
    stack: ["Roblox Studio", "Luau", "Horror / Stealth", "Sound-Based AI"],
    live: "https://www.roblox.com/games/95779056096948/DeepDescent",
    liveLabel: "Play",
    wide: true,
  },
]

export interface MiniProject {
  name: string
  description: string
  lang: string
  repo: string
}

/** Hand-picked extras from GitHub. */
export const MORE_PROJECTS: MiniProject[] = [
  {
    name: "Food-Ordering-System",
    description: "Food ordering platform decomposed into Java microservices — REST APIs, service-to-service communication, Docker.",
    lang: "Java",
    repo: "https://github.com/davidberbecar30/Food-Ordering-System",
  },
  {
    name: "StudentTaskManager",
    description: "Spring Boot REST app built to learn Spring Security and serious unit testing.",
    lang: "Java",
    repo: "https://github.com/davidberbecar30/StudentTaskManager",
  },
  {
    name: "ConnectFourGame",
    description: "Connect 4 with a MiniMax opponent and a pygame GUI.",
    lang: "Python",
    repo: "https://github.com/davidberbecar30/ConnectFourGame",
  },
  {
    name: "ResearchProposalApp",
    description: "Desktop app for managing research proposals, built with C++ and Qt.",
    lang: "C++",
    repo: "https://github.com/davidberbecar30/ResearchProposalApp",
  },
]

export const EXPERIENCE = {
  company: "NTT Data",
  role: "Software Intern",
  location: "Cluj-Napoca, Romania",
  period: "NOV 2025 → JUN 2026",
  bullets: [
    "Led a team of developers designing and building a food ordering application.",
    "Split the monolithic backend into microservices, cutting response times by ~40%.",
    "Built REST APIs with Java & Spring Boot and containerized every service with Docker.",
  ],
}

export const EDUCATION = [
  {
    school: "Babeș-Bolyai University",
    program: "B.S. Computer Science — English track",
    location: "Cluj-Napoca, Romania",
    period: "2024 → 2027 (EXPECTED)",
  },
  {
    school: "Colegiul Național Silvania",
    program: "Mathematics & Informatics, C/C++ coursework",
    location: "Sălaj, Romania",
    period: "2020 → 2024",
  },
]

export const SKILLS: { label: string; items: string[] }[] = [
  {
    label: "Languages",
    items: ["C / C++", "Python", "Java", "JavaScript", "TypeScript", "C#", "SQL", "HTML / CSS", "x86 Assembly"],
  },
  {
    label: "Frameworks & Tools",
    items: [
      "Spring Boot", "Spring Security", "React", "Angular", "Node.js", "Express", "GraphQL", "PyTorch",
      "WebSockets", "WinUI 3", "JPA / Hibernate", "Docker", "PostgreSQL", "MySQL",
      "Qt", "Jest", "Playwright", "JUnit / Mockito", "Git / GitHub",
    ],
  },
  {
    label: "AI Toolkit",
    items: ["Claude", "Cursor", "GitHub Copilot", "ChatGPT"],
  },
  {
    label: "Spoken",
    items: ["Romanian — Native", "English — C1 Cambridge"],
  },
]

export const TICKER_ITEMS = [
  "Open to junior roles",
  "Java / Spring Boot",
  "React / Node.js",
  "Python",
  "PyTorch / LLMs",
  "Docker",
  "PostgreSQL",
  "Cluj-Napoca, RO",
  "B.S. Computer Science @ UBB '27",
]
