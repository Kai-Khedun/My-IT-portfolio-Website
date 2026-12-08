// CV for /cv and the downloadable PDF. Facts come from Kai: his certificates, the IIE programme schedule,
// the project write-ups and his GitHub repos. Gaps are TODO(kai) and listed in TODO-KAI.md; empty values
// are simply not printed.
import { contact, profile } from "./profile";

// TODO(kai): phone number for the CV header (optional; leave empty to hide it).
const phone: string = "";
// TODO(kai): switch to the custom domain once it's live.
const portfolio = "kai-portfolio-mocha.vercel.app";

type Link = { text: string; href?: string };
const linkedIn = contact.links.find((l) => l.label === "LinkedIn");

export const cv = {
  name: profile.name,
  role: profile.role,
  contact: [
    { text: profile.location },
    contact.email ? { text: contact.email, href: `mailto:${contact.email}` } : null,
    phone ? { text: phone, href: `tel:${phone.replace(/\s/g, "")}` } : null,
    linkedIn ? { text: linkedIn.text, href: linkedIn.href } : null,
    { text: "github.com/Kai-Khedun", href: profile.github },
    { text: portfolio, href: `https://${portfolio}` },
  ].filter(Boolean) as Link[],

  summary:
    "Application Development graduate with a second degree in Marketing. Builds web, mobile and real-time apps from start to finish, and is strongest on the back end (databases, APIs and CI/CD). Looking for an internship or junior developer role.",

  education: [
    {
      title: "Bachelor of Computer and Information Sciences in Application Development (BCAD)",
      school: "The Independent Institute of Education (The IIE)",
      note: "Passed with distinction",
      when: "2026",
    },
    {
      title: "Bachelor of Commerce in Marketing Management (BCom)",
      school: "The Independent Institute of Education (The IIE)",
      note: "Passed with distinction",
      when: "2023",
    },
  ],

  skills: [
    ["Languages", "C#, Java, Python, JavaScript, TypeScript, Kotlin, SQL"],
    ["Front end & mobile", "React, Next.js, three.js, Expo / React Native, Android, WPF, HTML, CSS"],
    ["Back end", "ASP.NET Core, SignalR, Node.js, Express, Ktor, REST APIs"],
    ["Data", "PostgreSQL, Supabase, Firestore, MongoDB"],
    ["Cloud & tools", "Git, GitHub Actions, Docker, Cloudflare, Vercel, Render, Azure, Expo EAS"],
  ] as const,

  projects: [
    {
      name: "Capri Pizza Kitchen",
      sub: "Client project · backend lead and team lead",
      when: "Jun – Nov 2026",
      stack: "Supabase, PostgreSQL, Firestore, Next.js, Expo, GitHub Actions, Vercel",
      award: "Won all three awards: Best Design, Best Solution and Best Presentation",
      points: [
        "Built the entire backend for ordering, pool-table bookings and a pro shop, shared by a website, an iOS and Android app and an owner dashboard.",
        "Designed a hybrid data model (13 PostgreSQL tables, 4 Firestore collections) with rules enforced in the database: no double bookings, no overselling, row-level security.",
        "Set up CI/CD on GitHub Actions with reviewed pull requests and required checks, deploying to Vercel and Expo EAS.",
        "Live at capripizzakitchen.vercel.app.",
      ],
    },
    {
      name: "Sleeping Planet",
      sub: "Personal project · live",
      when: "2026",
      stack: "three.js, TypeScript, Vite, ASP.NET Core, SignalR, Vercel, Render",
      points: [
        "A 3D globe showing where it is night right now and roughly how many people are asleep. Visitors tap the dark side to send anonymous goodnights that appear for everyone in real time.",
        "Live at sleeping-planet.vercel.app.",
      ],
    },
    {
      name: "CURBSIDE",
      sub: "Android game prototype · team lead",
      when: "2026",
      stack: "Kotlin, Ktor, Android, Azure",
      points: [
        "Led a team of four from research to a working prototype of a car-spotting collection game.",
        "Owned the catch maths, designed the REST API and UML for a Ktor server on Azure, and built the vehicle detail screen.",
      ],
    },
    {
      name: "HustleHub+",
      sub: "Secure freelance marketplace · team lead",
      when: "2026",
      stack: "Node.js, Express, React, MongoDB",
      points: [
        "Led a team of four through three increments: secure backend, full MERN app, then DevSecOps and monitoring.",
      ],
    },
  ],

  // Smaller projects, one line each.
  more: [
    { name: "DailyClicker", what: "Morning dashboard that opens on PC startup with tasks, goals and an inbox scan; works offline and installs on iPhone", when: "2026" },
    { name: "Smart-X", what: ".NET 10 Minimal API and React dashboard for validating IoT sensor data", when: "2026" },
    // TODO(kai): what you built on Tetherfall.
    { name: "Tetherfall", what: "Roblox extraction tycoon in Luau, co-developed with a friend", when: "2026" },
  ],

  certifications: [
    // TODO(kai): year completed.
    { title: "Google IT Support Professional Certificate", by: "Google", when: "" },
    // TODO(kai): exact certificate title and year.
    { title: "Control4 Automation Certificate", by: "Control4", when: "" },
  ],
};
