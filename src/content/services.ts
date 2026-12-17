import type { Localized } from "@/i18n/config";

export type ServiceIcon = "server" | "bot" | "api" | "database" | "plug" | "workflow";
export type Service = { id: string; icon: ServiceIcon; title: Localized; description: Localized };

export const services: Service[] = [
  {
    id: "backend", icon: "server",
    title: { en: "Backend Development", uz: "Backend dasturlash" },
    description: {
      en: "The server side of your product: accounts, business rules, admin panel and everything users never see.",
      uz: "Mahsulotingizning server qismi: foydalanuvchilar, biznes qoidalar, admin panel va koʻzga koʻrinmaydigan barcha ishlar.",
    },
  },
  {
    id: "bots", icon: "bot",
    title: { en: "Telegram Bot Development", uz: "Telegram bot yaratish" },
    description: {
      en: "Bots that take orders, answer questions, send reminders or give your team a control panel inside Telegram.",
      uz: "Buyurtma oladigan, savollarga javob beradigan, eslatma yuboradigan yoki jamoangizga Telegram ichida boshqaruv beradigan botlar.",
    },
  },
  {
    id: "api", icon: "api",
    title: { en: "REST API Development", uz: "REST API yaratish" },
    description: {
      en: "One documented interface that your website, mobile app and partners can all use.",
      uz: "Saytingiz, mobil ilovangiz va hamkorlaringiz birga foydalana oladigan hujjatlashtirilgan yagona interfeys.",
    },
  },
  {
    id: "database", icon: "database",
    title: { en: "Database Design", uz: "Maʼlumotlar bazasini loyihalash" },
    description: {
      en: "Tables and relations planned around the questions you need your data to answer.",
      uz: "Maʼlumotlaringiz qaysi savollarga javob berishi kerak boʻlsa, jadvallar va bogʻlanishlar shunga qarab rejalanadi.",
    },
  },
  {
    id: "integration", icon: "plug",
    title: { en: "Website Backend Integration", uz: "Saytga backend ulash" },
    description: {
      en: "Already have a design or a static site? I connect it to real data, forms and user accounts.",
      uz: "Tayyor dizayn yoki statik saytingiz bormi? Uni haqiqiy maʼlumotlar, formalar va foydalanuvchi akkauntlariga ulayman.",
    },
  },
  {
    id: "automation", icon: "workflow",
    title: { en: "Automation Systems", uz: "Avtomatlashtirish tizimlari" },
    description: {
      en: "Scripts and scheduled jobs for work you repeat by hand: reports, data transfer, notifications.",
      uz: "Qoʻlda takrorlanadigan ishlar uchun skript va rejalashtirilgan vazifalar: hisobotlar, maʼlumot koʻchirish, xabarnomalar.",
    },
  },
];
