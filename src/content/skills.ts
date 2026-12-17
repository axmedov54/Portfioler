import type { Localized } from "@/i18n/config";

export type SkillIcon =
  | "python" | "javascript" | "django" | "aiogram" | "rest"
  | "postgresql" | "sqlite" | "git" | "github" | "vscode" | "docker";

export type Skill = {
  name: string;
  icon: SkillIcon;
  note: Localized;
  /** Set to false to keep a skill off the site until you are ready to claim it. */
  verified: boolean;
};

export type SkillGroup = { id: string; title: Localized; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    title: { en: "Programming", uz: "Dasturlash tillari" },
    skills: [
      { name: "Python", icon: "python", verified: true, note: { en: "Main language for everything on the server", uz: "Server tomonidagi asosiy til" } },
      { name: "JavaScript", icon: "javascript", verified: true, note: { en: "For connecting interfaces to the backend", uz: "Interfeysni backendga ulash uchun" } },
    ],
  },
  {
    id: "backend",
    title: { en: "Backend", uz: "Backend" },
    skills: [
      { name: "Django", icon: "django", verified: true, note: { en: "Web applications, admin panels and data models", uz: "Veb-ilovalar, admin panellar va maʼlumot modellari" } },
      { name: "Aiogram", icon: "aiogram", verified: true, note: { en: "Asynchronous Telegram bots", uz: "Asinxron Telegram botlar" } },
      { name: "REST API", icon: "rest", verified: true, note: { en: "Clear endpoints for web and mobile clients", uz: "Veb va mobil ilovalar uchun tushunarli endpointlar" } },
    ],
  },
  {
    id: "databases",
    title: { en: "Databases", uz: "Maʼlumotlar bazalari" },
    skills: [
      { name: "PostgreSQL", icon: "postgresql", verified: true, note: { en: "For applications that need to grow", uz: "Kengayib boradigan ilovalar uchun" } },
      { name: "SQLite", icon: "sqlite", verified: true, note: { en: "For small bots and quick prototypes", uz: "Kichik botlar va tezkor prototiplar uchun" } },
    ],
  },
  {
    id: "tools",
    title: { en: "Tools", uz: "Vositalar" },
    skills: [
      { name: "Git", icon: "git", verified: true, note: { en: "Version history for every project", uz: "Har bir loyihaning oʻzgarishlar tarixi" } },
      { name: "GitHub", icon: "github", verified: true, note: { en: "Where the code lives and gets reviewed", uz: "Kod saqlanadigan va koʻrib chiqiladigan joy" } },
      { name: "VS Code", icon: "vscode", verified: true, note: { en: "Daily editor", uz: "Kundalik muharrir" } },
      // Change `verified` to true once you want Docker listed.
      { name: "Docker", icon: "docker", verified: false, note: { en: "Same environment locally and on the server", uz: "Kompyuterda va serverda bir xil muhit" } },
    ],
  },
];

export const visibleSkillGroups = skillGroups
  .map((group) => ({ ...group, skills: group.skills.filter((skill) => skill.verified) }))
  .filter((group) => group.skills.length > 0);
