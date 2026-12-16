/**
 * Featured projects, newest first. Each needs a color (hex) used for the card
 * accent. Links: `demo` or `demos: [{ label, href }]`, and `source` or
 * `sources: [{ label, href }]` (see ProjectCard).
 */
export const projects = [
  {
    title: "Secret Vault",
    subtitle: "Native App · macOS, iPhone & iPad",
    description:
      "Offline vault for passwords, API keys, 2FA recovery codes and SSH keys. Everything is encrypted on the device (AES-256-GCM) and opens only with Touch ID or Face ID. Every edit and delete asks again, and a fingerprint change locks the vault until the owner's recovery phrase confirms it. No network access at all.",
    tech: ["Swift", "SwiftUI", "CryptoKit", "Keychain", "Argon2id", "Touch ID / Face ID"],
    color: "#818CF8",
    year: "2026",
    image: "project_bg/secret_vault.jpg",
    sources: [
      { label: "Source", href: "https://github.com/aftabrakinsad/secret_vault" },
      { label: "Releases", href: "https://github.com/aftabrakinsad/secret_vault/releases" },
    ],
  },
  {
    title: "Pizza Co. Covert 911",
    subtitle: "Team Project · Event-Driven Microservices",
    description:
      "A pizza-ordering app that is secretly a 911 alert for people who can't safely call. The order encodes the emergency, a dispatcher sees it live and sends the nearest responder, and the order tracker quietly confirms help is coming. My part: the responder web app and service (live dispatch alerts, GPS with reverse geocoding, transfer requests) and the CI API tests.",
    tech: ["React Native", "React", "Spring Boot", "Kafka", "Keycloak", "Socket.IO", "PostgreSQL"],
    color: "#EF4444",
    year: "2026",
    image: "project_bg/pizza_co_covert_911.jpg",
    demos: [
      { label: "Order App", href: "https://order.citysecops.com/" },
      { label: "Dispatch", href: "https://dispatch.citysecops.com/" },
      { label: "Responder", href: "https://responder.citysecops.com/" },
    ],
    sources: [
      { label: "Source", href: "https://github.com/markangeloracca/Pizza_Co_Covert_911" },
    ],
  },
  {
    title: "Abroad Study Consulting",
    subtitle: "Full-Stack Web Platform",
    description:
      "Role-based platform for a study-abroad consultancy. Students apply, managers assign consultants, and consultants track status and notes, with JWT auth across four roles.",
    tech: ["Next.js", "NestJS", "PostgreSQL", "TypeORM", "Tailwind CSS"],
    color: "#2DD4BF",
    year: "2023",
    image: "project_bg/ASC_UG.png",
    demo: "https://abroad-study-consulting-next.vercel.app",
    sources: [
      { label: "Frontend", href: "https://github.com/aftabrakinsad/Abroad_Study_Consulting_Next" },
      { label: "API", href: "https://github.com/aftabrakinsad/Abroad_Study_Consulting_Nest" },
    ],
  },
  {
    title: "Banking Management System",
    subtitle: "Full-Stack Web Platform",
    description:
      "Role-based banking platform with four portals. A single master admin approves manager and employee applications and oversees every transaction; employees run a customer request queue and cash desk; customers send money with PIN confirmation. Atomic transfers, hashed credentials, CSRF protection and a full audit log.",
    tech: ["PHP", "MySQL", "JavaScript", "Docker", "TiDB Cloud", "Render"],
    color: "#F59E0B",
    year: "2022",
    image: "project_bg/BMS_WT_UG.jpg",
    demo: "https://bms-wt-aiub.onrender.com",
    sources: [
      { label: "Source", href: "https://github.com/aftabrakinsad/Banking-Managment-System" },
    ],
  },
];