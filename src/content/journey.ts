import type { Localized } from "@/i18n/config";

export type JourneyKind = "now" | "education" | "course" | "certificate" | "work" | "achievement";

export type JourneyEntry = {
  kind: JourneyKind;
  /** Free text, e.g. "2024 – 2025". */
  period: Localized;
  title: Localized;
  /** School, company or platform. */
  place?: Localized;
  description?: Localized;
  /** Optional link to a certificate or company. */
  url?: string;
};

/**
 * Newest first. Only add things that really happened.
 *
 * Example to copy:
 * {
 *   kind: "course",
 *   period: { en: "2025", uz: "2025" },
 *   title: { en: "Course name", uz: "Kurs nomi" },
 *   place: { en: "Where you took it", uz: "Qayerda oʻqigansiz" },
 *   description: { en: "What you learned.", uz: "Nimalarni oʻrgandingiz." },
 *   url: "https://...",
 * },
 */
export const journey: JourneyEntry[] = [
  {
    kind: "now",
    period: { en: "Now", uz: "Hozir" },
    title: { en: "Building with Python, Django and Aiogram", uz: "Python, Django va Aiogram bilan ishlayapman" },
    place: { en: "Khorezm, Uzbekistan", uz: "Xorazm, Oʻzbekiston" },
    description: {
      en: "Developing backend systems, designing APIs, automating processes and learning new technologies along the way.",
      uz: "Backend tizimlar yarataman, API loyihalayman, jarayonlarni avtomatlashtiraman va yangi texnologiyalarni oʻrganib boraman.",
    },
  },
];

/** Kinds that show an "add this" hint in development while they have no entries. */
export const journeyKinds: JourneyKind[] = ["education", "course", "certificate", "work", "achievement"];
