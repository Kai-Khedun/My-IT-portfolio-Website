// Copy deck: PORTFOLIO_BRIEF.md §9. Use as written; gaps are TODO(kai), listed in TODO-KAI.md.

export const profile = {
  name: "Kaiyur Khedun",
  role: "Junior Software Developer",
  location: "Durban, South Africa",
  coords: "29.86°S 31.02°E",
  // Rendered uppercase on the intro; kept in sentence case so screen readers read it naturally.
  tagline: "Junior software developer from Durban. I build web and mobile apps, from the screen to the database.",
  github: "https://github.com/Kai-Khedun",
};

export const about = {
  lead: "I'm Kai. I studied marketing, then computer science, and now I build web and mobile apps from start to finish.",
  paragraphs: [
    "My first degree was a BCom in Marketing Management, which I finished with distinction in 2023. It taught me to start with the customer: who's ordering, what they expect to happen when they press the button, and what brings them back. I then went back for a degree in computer science and application development (BCAD), which I also finished with distinction in 2026, and I've completed Google's IT Support certificate and a Control4 automation certificate too.",
    "I work across the whole stack: the screens people use, the APIs and databases behind them, and the pipelines that test and ship every change. I like rules that live in the database, where nobody can skip them, and a main branch nobody can push to without a review.",
    "This year I led three team builds with the same crew of four, including a full ordering, booking and shop platform for a real restaurant in Durban. In my own time I built Sleeping Planet, a live 3D globe that shows roughly how many people are asleep right now. I also tutor other students and put together setup kits so they can start coding on day one.",
  ],
  specs: [
    ["Focus", "Full-stack web and mobile apps"],
    ["Languages", "C#, Java, Python, JavaScript, TypeScript, Kotlin, SQL, Luau"],
    ["Frameworks", ".NET / ASP.NET Core, SignalR, Node.js + Express, Next.js, React, three.js, Expo, Ktor"],
    ["Data", "PostgreSQL, Supabase, Firestore, MongoDB"],
    ["Shipping", "GitHub Actions, Docker, Vercel, Render, Cloudflare, Azure, Expo EAS"],
    ["Based", "Durban, South Africa (UTC+2)"],
  ] as const,
};

export const alsoBuilt = [
  {
    name: "Smart-X Gateway",
    what: "IoT telemetry ingestion and validation, from a practice brief I wrote myself",
    stack: ".NET · React · Vite",
    status: "Lab",
  },
  {
    name: "Durban Leak Tracker",
    what: "A city-wide way to report and track water leaks",
    stack: "Planning",
    status: "Concept",
  },
  {
    name: "Data structures in C#",
    what: "Stack, queue, priority queue, hash table and tree written from scratch, each driving a small app",
    stack: "C# · .NET · WPF",
    status: "Coursework",
  },
];

export const cvTeaser = {
  line: "Education, projects and skills on one page, ready to read.",
  rows: [
    ["BCAD, application development (distinction)", "2026"],
    ["BCom, Marketing Management (distinction)", "2023"],
    ["Google IT Support · Control4 Automation", "Certificates"],
    ["Capri: Best Design, Solution and Presentation", "2026"],
  ] as const,
};

export const contact = {
  copy: "Looking for an intern or junior developer, or have something you'd like built? I'm in Durban on South African time, and I'd like to hear about it.",
  // Shown as selectable text with a copy button.
  email: "kaikhedun@gmail.com",
  // Only links that exist are rendered.
  links: [
    { label: "GitHub", href: profile.github, text: "github.com/Kai-Khedun" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/kaiyur-khedun-32215a2b4/", text: "linkedin.com/in/kaiyur-khedun-32215a2b4" },
  ],
};
