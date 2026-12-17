import { Pause, Play, Search, ShoppingBasket } from "lucide-react";
import type { PreviewKind } from "@/content/projects";
import type { Lang } from "@/i18n/config";
import { khatam, toPath } from "@/lib/star";

/*
 * Drawn stand-ins for real screenshots. Sample data only.
 * They disappear as soon as a project has its own `image`.
 */
type PreviewProps = { lang: Lang };
const pick = (lang: Lang, en: string, uz: string) => (lang === "uz" ? uz : en);

function Prayer({ lang }: PreviewProps) {
  const names = lang === "uz" ? ["Bomdod", "Peshin", "Asr", "Shom", "Xufton"] : ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  const times = ["05:48", "12:31", "16:40", "18:52", "20:14"];
  const points: [number, number][] = [[40, 150], [200, 42], [290, 82], [360, 150], [420, 196]];
  const next = 2;
  return (
    <div className="flex h-full flex-col justify-end bg-[linear-gradient(to_top,#0b1a3d,#16357a_60%,#2f6be0)] p-5 text-white sm:p-6">
      <svg viewBox="0 0 460 210" className="min-h-0 w-full flex-1" preserveAspectRatio="xMidYMax meet">
        <path d="M0 190C80 110 130 42 200 42s120 50 160 108 70 50 100 52" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
        <path d="M0 150H460" stroke="#fff" strokeOpacity=".3" />
        {points.map(([x, y], i) => i === next
          ? <path key={i} d={toPath(khatam(19, x, y))} fill="#3bff9e" />
          : <circle key={i} cx={x} cy={y} r="5" fill="#fff" />)}
      </svg>
      <ul className="mt-4 grid grid-cols-5 gap-1.5 text-center">
        {names.map((name, i) => (
          <li key={name} className={`rounded-lg py-2 ${i === next ? "bg-neon text-night" : "bg-white/12"}`}>
            <span className="block text-[0.7rem] sm:text-sm">{name}</span>
            <span className="block font-semibold sm:text-lg">{times[i]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Quran({ lang }: PreviewProps) {
  const surahs = [[1, pick(lang, "Al-Fatihah", "Fotiha"), 7], [36, pick(lang, "Ya-Sin", "Yosin"), 83], [112, pick(lang, "Al-Ikhlas", "Ixlos"), 4]] as const;
  const bars = [8, 14, 22, 12, 28, 18, 34, 24, 14, 30, 20, 10, 26, 36, 22, 12, 18, 28, 16, 24, 32, 14, 20, 10, 16, 26, 12, 8];
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 bg-[#06291f] p-5 text-white sm:p-6">
      {surahs.map(([number, name, verses], i) => (
        <div key={number} className={`flex items-center gap-4 rounded-xl px-4 py-2.5 ${i === 1 ? "bg-neon text-night" : "bg-white/8"}`}>
          <svg viewBox="0 0 44 44" className="size-10 shrink-0">
            <path d={toPath(khatam(21, 22, 22))} fill="none" stroke="currentColor" strokeWidth="1.4" />
            <text x="22" y="26.5" textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">{number}</text>
          </svg>
          <span className="flex-1 text-lg font-semibold">{name}</span>
          <span className="opacity-75">{verses} {pick(lang, "verses", "oyat")}</span>
        </div>
      ))}
      <div className="mt-1 flex items-center gap-3 px-1">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-night"><Pause className="size-4 fill-current" /></span>
        <div className="flex h-10 flex-1 items-center gap-[3px] overflow-hidden">
          {bars.map((h, i) => <span key={i} className={`w-1 shrink-0 rounded-full ${i < 12 ? "bg-neon" : "bg-white/30"}`} style={{ height: h }} />)}
        </div>
        <span className="text-sm opacity-75">04:12</span>
      </div>
    </div>
  );
}

function Kitchen({ lang }: PreviewProps) {
  const columns = [
    { title: pick(lang, "New", "Yangi"), color: "#5c9aff", orders: [["48", pick(lang, "2 lavash, cola", "2 lavash, kola")], ["49", pick(lang, "Burger, fries", "Burger, fri")]] },
    { title: pick(lang, "Cooking", "Jarayonda"), color: "#ffc94d", orders: [["46", pick(lang, "Pizza, tea", "Pitsa, choy")], ["47", pick(lang, "3 hot dogs", "3 xot-dog")]] },
    { title: pick(lang, "Ready", "Tayyor"), color: "#3bff9e", orders: [["45", pick(lang, "Doner, juice", "Doner, sharbat")]] },
  ];
  return (
    <div className="grid h-full grid-cols-3 gap-2 bg-[#141925] p-3 text-white sm:gap-3 sm:p-5">
      {columns.map(({ title, color, orders }) => (
        <div key={title} className="min-w-0 rounded-xl bg-white/5 p-2 sm:p-3">
          <p className="mb-3 truncate border-b-2 pb-2 text-sm font-semibold" style={{ borderColor: color }}>{title}</p>
          {orders.map(([number, items]) => (
            <div key={number} className="mb-2 rounded-lg bg-white/10 p-2.5 sm:p-3">
              <p className="text-xl font-semibold" style={{ color }}>{number}</p>
              <p className="text-sm leading-snug text-white/75">{items}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Movie({ lang }: PreviewProps) {
  return (
    <div className="flex h-full flex-col justify-center gap-3 bg-[#101b2e] px-5 text-white sm:px-8">
      <p className="self-end rounded-2xl rounded-br-sm bg-[#2b62d9] px-4 py-2 text-lg font-semibold">1024</p>
      <div className="w-[min(100%,21rem)] self-start overflow-hidden rounded-2xl rounded-bl-sm bg-[#1d2b44]">
        <svg viewBox="0 0 340 130" className="w-full">
          <rect width="340" height="130" fill="#ff5a3c" />
          <circle cx="236" cy="66" r="42" fill="#ffd166" />
          <path d="M0 130 80 58l54 44 48-32 62 60z" fill="#5d1535" />
          <path d="M0 130v-22l70 10 90-16 90 18 90-14v24z" fill="#2c0b22" />
        </svg>
        <div className="flex items-center justify-between gap-3 p-3.5">
          <div>
            <p className="font-semibold">{pick(lang, "Film found", "Film topildi")}</p>
            <p className="text-sm text-white/70">{pick(lang, "Code 1024, 1 h 48 min", "Kod 1024, 1 soat 48 daqiqa")}</p>
          </div>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-neon text-night"><Play className="size-4 fill-current" /></span>
        </div>
      </div>
    </div>
  );
}

function Shop({ lang }: PreviewProps) {
  const items = [
    { name: pick(lang, "Headphones", "Quloqchin"), price: "420 000", bg: "#dbe7ff", art: <><path d="M22 58V48a28 28 0 0 1 56 0v10" fill="none" stroke="#1b2a4a" strokeWidth="7" /><rect x="14" y="52" width="16" height="28" rx="7" fill="#2f6be0" /><rect x="70" y="52" width="16" height="28" rx="7" fill="#2f6be0" /></> },
    { name: pick(lang, "Backpack", "Ryukzak"), price: "310 000", bg: "#d5f7e5", art: <><path d="M38 26a12 12 0 0 1 24 0" fill="none" stroke="#0c4a33" strokeWidth="5" /><rect x="24" y="26" width="52" height="60" rx="14" fill="#128a5c" /><rect x="32" y="54" width="36" height="22" rx="5" fill="#0c4a33" /></> },
    { name: pick(lang, "Watch", "Soat"), price: "560 000", bg: "#ffe6cf", art: <><rect x="38" y="10" width="24" height="80" rx="6" fill="#7a3b12" /><circle cx="50" cy="50" r="25" fill="#fff" stroke="#1b2a4a" strokeWidth="5" /><path d="M50 36v14l9 6" fill="none" stroke="#1b2a4a" strokeWidth="4" strokeLinecap="round" /></> },
  ];
  return (
    <div className="flex h-full flex-col bg-[#f7f9fd] p-4 text-[#0a1122] sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex flex-1 items-center gap-2 rounded-full bg-[#e4eaf5] px-4 py-2 text-[#475572]"><Search className="size-4" />{pick(lang, "Search products", "Mahsulot qidirish")}</span>
        <span className="relative grid size-10 place-items-center rounded-full bg-[#0a1122] text-white">
          <ShoppingBasket className="size-4.5" />
          <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-neon text-xs font-bold text-night">2</span>
        </span>
      </div>
      <ul className="grid min-h-0 flex-1 grid-cols-3 gap-2.5 sm:gap-4">
        {items.map((item) => (
          <li key={item.name} className="flex min-h-0 min-w-0 flex-col">
            <div className="min-h-0 flex-1 rounded-xl" style={{ background: item.bg }}><svg viewBox="0 0 100 100" className="size-full p-3">{item.art}</svg></div>
            <p className="mt-2 truncate text-sm font-medium sm:text-base">{item.name}</p>
            <p className="text-sm text-[#475572]">{item.price} {pick(lang, "UZS", "soʻm")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const K = ({ children }: { children: string }) => <span className="text-[#7db0ff]">{children}</span>;
const V = ({ children }: { children: string }) => <span className="text-neon">{children}</span>;

function Api() {
  return (
    <div className="flex h-full flex-col justify-center bg-[#05070c] p-5 font-mono text-[0.8rem] leading-relaxed text-[#c7d3ea] sm:p-7 sm:text-[0.95rem]">
      <p className="text-white"><span className="mr-2 rounded bg-neon px-1.5 py-0.5 font-semibold text-night">POST</span>/api/v1/orders/</p>
      <p className="mt-2 mb-3 text-neon">201 Created</p>
      <pre className="font-mono">
        {"{\n  "}<K>{'"id"'}</K>: 1284,{"\n  "}<K>{'"status"'}</K>: <V>{'"accepted"'}</V>,{"\n  "}<K>{'"items"'}</K>: [{"\n    { "}<K>{'"product"'}</K>: 17, <K>{'"quantity"'}</K>: 2{" }\n  ],\n  "}<K>{'"total"'}</K>: <V>{'"84000.00"'}</V>{"\n}"}
      </pre>
    </div>
  );
}

/** Neutral preview for any project without a screenshot. */
function StarPattern() {
  return (
    <div className="relative h-full overflow-hidden bg-[#0d1c44]">
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" fill="none" className="size-full">
        {[260, 200, 152, 112].map((r) => <path key={r} d={toPath(khatam(r, 200, 130))} stroke="#5c9aff" strokeOpacity=".55" strokeWidth="1.5" />)}
        <path d={toPath(khatam(64, 200, 130))} fill="#3bff9e" />
        <path d={toPath(khatam(26, 200, 130))} fill="#0d1c44" />
      </svg>
    </div>
  );
}

export function ProjectPreview({ kind, lang }: { kind: PreviewKind; lang: Lang }) {
  switch (kind) {
    case "star": return <StarPattern />;
    case "prayer": return <Prayer lang={lang} />;
    case "quran": return <Quran lang={lang} />;
    case "kitchen": return <Kitchen lang={lang} />;
    case "movie": return <Movie lang={lang} />;
    case "shop": return <Shop lang={lang} />;
    case "api": return <Api />;
  }
}
