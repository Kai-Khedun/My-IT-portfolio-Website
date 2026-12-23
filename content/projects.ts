// Carousel cards + case study pages (brief §9.4), in this order.
import type { DiagramId } from "@/components/Diagram";

export type Figure = { diagram: DiagramId; label: string; note: string; hot?: boolean };

export type Project = {
  slug: string;
  type: string; // DWG line, e.g. "Client project"
  status: string; // status chip
  title: string;
  line: string;
  role: string;
  when: string;
  summary: string;
  built: string[]; // empty = section left out
  stack: string[];
  figures: Figure[];
  monogram?: string; // cover when there's no diagram
  award?: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "redline",
    type: "Personal project",
    status: "Live demo",
    title: "Redline",
    line: "Tells a football coach which players to talk to today, and why",
    role: "Solo · design and build",
    when: "Dec 2026",
    summary:
      "Redline compares each footballer with their own normal, never with the rest of the squad, and tells the coach in plain words who to check in with this morning. The science behind it is one switch away. The club and its players are made up. The match in the replay is real, from open tracking data.",
    built: [
      "An analytics engine in C# for training load, wellness, jump tests and GPS running, with every formula checked against an answer worked out by hand",
      "A real match replayed in a 3D stadium, with distance, speed and sprints worked out from the players' positions",
      "Privacy enforced by the server: a coach who asks for medical details is refused, and players can withdraw their consent at any time",
      "A live demo with no server behind it: the same C# engine runs in the visitor's own browser",
      "More than 400 automated tests, run on GitHub Actions with every change",
    ],
    stack: ["C#", ".NET 10", "PostgreSQL", "SignalR", "WebAssembly", "React", "TypeScript", "three.js", "Docker", "GitHub Actions"],
    figures: [{ diagram: "redline-engine", label: "Fig. 3.1 · One engine, two ways to run it", note: "Solo build" }],
    links: [
      { label: "Open the live demo", href: "https://kai-khedun.github.io/redline/" },
      { label: "See the code", href: "https://github.com/Kai-Khedun/redline" },
    ],
  },
  {
    slug: "capri",
    type: "Client project",
    status: "Client project",
    title: "Capri Pizza Kitchen",
    line: "Ordering, bookings and a pro shop for a Durban restaurant",
    role: "Backend lead · team lead",
    award: "Won all three awards: Best Design, Best Solution and Best Presentation",
    when: "Jun – Nov 2026",
    summary:
      "Capri is a family-run wood-fire pizza and burger spot in Malvern, Durban, with a pool club and a pro shop under one roof. We built one platform for all three: a website, an iOS and Android app, and a dashboard the owner runs himself. I built the entire backend.",
    built: [
      "One backend shared by the website, the mobile app and the owner dashboard",
      "A hybrid data model: 13 PostgreSQL tables for anything that decides price or availability, 4 Firestore collections for carts, live order tracking and logs",
      "Rules enforced by the database itself: no double-booked pool tables, no overselling in the shop, and customers only ever see their own orders",
      "CI/CD on GitHub Actions. Every change goes through a pull request and a green pipeline before it reaches main",
      "Led the team of four and handled the build with the client",
    ],
    stack: ["Supabase", "PostgreSQL", "Firestore", "Next.js", "Expo", "GitHub Actions", "Vercel"],
    figures: [
      { diagram: "capri-system", label: "Fig. 3.2 · System overview", note: "Orange = built by me", hot: true },
      { diagram: "capri-pipeline", label: "Fig. 3.3 · Delivery pipeline", note: "No direct pushes to main" },
    ],
    // Add the repo links here too if they're public.
    links: [{ label: "Visit the live site", href: "https://capripizzakitchen.vercel.app" }],
  },
  {
    // TODO(kai): confirm the name. The project folder is called "DailyLicker".
    slug: "dailyclicker",
    type: "Personal tool",
    status: "Personal tool",
    title: "DailyClicker",
    line: "A morning dashboard that opens when my PC does",
    role: "Solo · design and build",
    when: "2026",
    summary:
      "A personal check-in page in the style of heyclicky. When my PC switches on, it opens with today's tasks, my goals, a quote to read and a scan of my inbox that flags what actually matters.",
    built: [
      "Launches on startup, so the day starts on the plan instead of the inbox",
      "An inbox scan that surfaces the emails worth reading first",
      "Installs on my iPhone home screen and works offline and online",
    ],
    stack: ["Web app", "iPhone home screen", "Offline-ready"],
    figures: [{ diagram: "daily-boot", label: "Fig. 3.4 · Boot sequence", note: "Solo build" }],
    links: [],
  },
  {
    slug: "curbside",
    type: "Android game",
    status: "Prototype",
    title: "CURBSIDE",
    line: "Pokémon Go for people who stop and stare at cars",
    role: "Team lead · catch maths · API design",
    when: "2026",
    summary:
      "Spot a car in the street, scan it, and it lands in your garage with its real specs. Rare variants turn up by chance, some cars make you win a mini-game first, and the turbo you throw decides whether the catch sticks.",
    built: [
      "Led the team from research and planning through to the working prototype",
      "Own the catch maths: how a turbo's power and a car's rarity turn into catch odds",
      "Designed the REST API and the UML for a Kotlin (Ktor) server hosted on Azure",
      "Built the vehicle detail screen in the Android app",
    ],
    stack: ["Kotlin", "Ktor", "Android", "Azure"],
    figures: [
      { diagram: "curbside-monorepo", label: "Fig. 3.5 · Monorepo and catch model", note: "Orange = built by me", hot: true },
    ],
    links: [],
  },
  {
    slug: "hustlehub",
    type: "Web platform",
    status: "Team project",
    title: "HustleHub+",
    line: "A secure marketplace for freelancers",
    role: "Team lead",
    when: "2026",
    summary:
      "Freelancers list their services, clients browse and book them, and both sides get transaction records, income tracking and an estimate of the tax they owe. Security came first: the backend had to stand on its own before any UI existed.",
    built: [
      "Built in three increments: secure backend foundations, the full MERN app, then DevSecOps and monitoring",
      "Protected main branch. Every change needs a pull request and an approval",
      "Led the team of four across all three parts",
    ],
    stack: ["Node.js", "Express", "React", "MongoDB"],
    figures: [{ diagram: "hustle-plan", label: "Fig. 3.6 · Build plan and branch rules", note: "Team of four" }],
    links: [],
  },
  {
    slug: "tetherfall",
    type: "Roblox game",
    status: "In build",
    title: "Tetherfall",
    line: "An extraction tycoon on Roblox",
    role: "Co-developer",
    when: "2026",
    summary:
      "A Roblox extraction tycoon inspired by Pull a Lucky Fish and HELLHOLE, with its own twist. I'm building it with a friend who has already made much of the UI and art.",
    // TODO(kai): what you built on Tetherfall. Section stays hidden until filled in.
    built: [],
    stack: ["Roblox Studio", "Luau"],
    figures: [],
    monogram: "TF",
    links: [],
  },
  {
    slug: "jester-king",
    type: "AI lab",
    status: "Lab",
    title: "Jester King",
    line: "My own small language model, with a personality",
    role: "Solo",
    when: "2026",
    summary:
      "A small open model fine-tuned with LoRA to run on my own machine, with no API in the loop. Its persona is a jester king: it helps you, and roasts you while it does.",
    built: [
      "Chose fine-tuning (LoRA/QLoRA) over training from scratch or RAG",
      "Trains and runs locally on my own hardware",
    ],
    stack: ["LoRA", "QLoRA"],
    figures: [],
    monogram: "JK",
    links: [],
  },
];

