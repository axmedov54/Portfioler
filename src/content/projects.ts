import type { Localized } from "@/i18n/config";

export const previewKinds = ["star", "prayer", "quran", "kitchen", "movie", "shop", "api"] as const;
export type PreviewKind = (typeof previewKinds)[number];

export type Project = {
  /** Permanent id, used in the admin address. */
  slug: string;
  name: Localized;
  description: Localized;
  technologies: string[];
  /** Drawn preview, used until you add a real screenshot in `image`. */
  preview: PreviewKind;
  /** Uploaded in /admin, or a file in /public/projects such as "/projects/shop.png". */
  image: string | null;
  /** Full URL of the repository, or null. The button stays disabled while null. */
  repoUrl: string | null;
  /** Full URL of the running project, or null. The button stays disabled while null. */
  demoUrl: string | null;
  /** True marks the card "Example entry". Set to false once the details are really yours. */
  example: boolean;
  /** Unpublished projects are only visible in /admin. */
  published: boolean;
};

/**
 * What the site shows until something is saved in /admin.
 * After the first save there, the saved list is used and this one is ignored.
 */
export const starterProjects: Project[] = [
  {
    slug: "namoz-vaqtlari-bot",
    name: { en: "Telegram Namoz Vaqtlari Bot", uz: "Telegram Namoz vaqtlari boti" },
    description: {
      en: "A Telegram bot for daily prayer times. You choose your region once, then see today's schedule and which prayer comes next.",
      uz: "Kunlik namoz vaqtlari uchun Telegram bot. Hududingizni bir marta tanlaysiz, soʻng bugungi jadvalni va keyingi namoz vaqtini koʻrasiz.",
    },
    technologies: ["Python", "Aiogram", "SQLite"],
    preview: "prayer", image: null, repoUrl: null, demoUrl: null, example: true, published: true,
  },
  {
    slug: "quran-bot",
    name: { en: "Quran Telegram Bot", uz: "Qurʼon Telegram boti" },
    description: {
      en: "Find a surah by name or number, then read it or listen to the recitation without leaving the chat.",
      uz: "Surani nomi yoki raqami boʻyicha toping, soʻng chatdan chiqmasdan oʻqing yoki tilovatini tinglang.",
    },
    technologies: ["Python", "Aiogram", "REST API"],
    preview: "quran", image: null, repoUrl: null, demoUrl: null, example: true, published: true,
  },
  {
    slug: "fastfood-management",
    name: { en: "FastFood Management System", uz: "FastFood boshqaruv tizimi" },
    description: {
      en: "Orders move from the counter to the kitchen to pickup on one board, with the menu and prices managed from an admin panel.",
      uz: "Buyurtmalar bitta doskada kassadan oshxonaga, undan topshirishga oʻtadi. Menyu va narxlar admin panelda boshqariladi.",
    },
    technologies: ["Python", "Django", "PostgreSQL"],
    preview: "kitchen", image: null, repoUrl: null, demoUrl: null, example: true, published: true,
  },
  {
    slug: "movie-bot",
    name: { en: "Movie Telegram Bot", uz: "Kino Telegram boti" },
    description: {
      en: "Send a film's code and the bot replies with the matching title. New films are added through admin commands.",
      uz: "Film kodini yuborasiz, bot esa mos filmni topib beradi. Yangi filmlar admin buyruqlari orqali qoʻshiladi.",
    },
    technologies: ["Python", "Aiogram", "SQLite"],
    preview: "movie", image: null, repoUrl: null, demoUrl: null, example: true, published: true,
  },
  {
    slug: "online-shop",
    name: { en: "Online Shopping Platform", uz: "Onlayn savdo platformasi" },
    description: {
      en: "A catalogue, basket and order flow for an online store, with stock and orders handled on the server.",
      uz: "Onlayn doʻkon uchun katalog, savat va buyurtma jarayoni. Qoldiq va buyurtmalar serverda boshqariladi.",
    },
    technologies: ["Python", "Django", "PostgreSQL", "JavaScript"],
    preview: "shop", image: null, repoUrl: null, demoUrl: null, example: true, published: true,
  },
  {
    slug: "rest-api-projects",
    name: { en: "REST API Projects", uz: "REST API loyihalari" },
    description: {
      en: "Backends that web and mobile clients can rely on: predictable endpoints, validated input and useful error responses.",
      uz: "Veb va mobil ilovalar uchun ishonchli backendlar: tushunarli endpointlar, tekshirilgan maʼlumot va aniq xato javoblari.",
    },
    technologies: ["Python", "Django", "REST API", "PostgreSQL"],
    preview: "api", image: null, repoUrl: null, demoUrl: null, example: true, published: true,
  },
];
