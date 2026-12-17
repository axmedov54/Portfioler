import type { Dictionary } from "./en";

export const uz: Dictionary = {
  meta: {
    title: "Xudashukur Axmedov | Python Backend dasturchi",
    description:
      "Xorazmlik Python Backend dasturchi. Django, Aiogram va PostgreSQL yordamida kengayadigan ilovalar, REST API va Telegram botlar yaratadi.",
  },
  nav: {
    label: "Asosiy", about: "Men haqimda", skills: "Koʻnikmalar", projects: "Loyihalar", services: "Xizmatlar",
    journey: "Yoʻlim", contact: "Aloqa", openMenu: "Menyuni ochish", closeMenu: "Menyuni yopish",
    skip: "Asosiy qismga oʻtish", home: "Sahifa boshiga",
    toLight: "Yorugʻ rejimga oʻtish", toDark: "Tungi rejimga oʻtish", language: "Til",
  },
  hero: {
    status: "Takliflar uchun ochiqman",
    title: "Kuchli raqamli mahsulotlar yarataman.",
    intro:
      "Men Xudashukur, Python Backend dasturchiman. Kengayadigan ilovalar, kuchli API va aqlli Telegram botlar yaratishga ixtisoslashganman.",
    roles: ["Python dasturchi", "Backend muhandis", "API dasturchi"],
    projects: "Loyihalarimni koʻrish",
    contact: "Bogʻlanish",
  },
  story: {
    heading: "Bitta bosish ortida nima sodir boʻladi",
    visual: "Backendning 3D modeli: interfeys, API, mantiq va maʼlumotlar bazasi yulduz shaklidagi toʻrt qavatda.",
    steps: [
      { name: "Interfeys", title: "Kimdir tugmani bosadi.", text: "Telegramda, saytda yoki ilovada. Foydalanuvchi koʻradigan ekran faqat eng yuqori qavat." },
      { name: "API", title: "API darvozani ochadi.", text: "Kim soʻrayapti, unga nima kerak va maʼlumot toʻgʻrimi? Oʻtkazishdan oldin shularni tekshiradi." },
      { name: "Mantiq", title: "Python oʻylaydi.", text: "Narxlar, ruxsatlar, jadvallar, cheklovlar. Mahsulot qoidalari shu yerda yashaydi." },
      { name: "Maʼlumotlar bazasi", title: "Baza eslab qoladi.", text: "Natija ishonchli saqlanadi, javob esa tugmani bosgan odamga qaytadi." },
    ],
  },
  about: {
    title: "Men haqimda",
    text: "Men Oʻzbekistonlik Python Backend dasturchiman va ishimni yaxshi koʻraman. Foydali raqamli mahsulotlar yaratish, backend tizimlar qurish, API loyihalash va jarayonlarni avtomatlashtirish menga yoqadi. Koʻnikmalarimni doimiy oshirib, yangi texnologiyalarni oʻrganib boraman.",
    originTitle: "Algoritmga nom bergan yurtdan",
    origin:
      "“Algoritm” soʻzi IX asr matematigi al-Xorazmiy nomidan kelib chiqqan, u “xorazmlik” degani. Men ham algoritmlarimni shu yurtda yozaman. Saytdagi sakkiz qirrali yulduz ham shu yerning koshinlaridan olingan.",
    stats: { technologies: "texnologiya bilan ishlayman", databases: "xil maʼlumotlar bazasi", services: "turdagi xizmat koʻrsataman" },
  },
  skills: { title: "Texnik koʻnikmalar", intro: "Ishlatadigan vositalarim va ularning har biri nima uchun kerakligi." },
  projects: {
    title: "Tanlangan loyihalar",
    intro: "Botlar, boshqaruv tizimlari va API.",
    example: "Namuna", previewAlt: "Loyihaning chizilgan koʻrinishi:",
    screenshotAlt: "Loyiha skrinshoti:", repo: "GitHub", demo: "Jonli demo",
    noRepo: "Repozitoriy havolasi hali qoʻshilmagan", noDemo: "Jonli demo hali yoʻq", tech: "Texnologiyalar", empty: "Yangi loyihalar tez orada shu yerda chiqadi.",
  },
  services: { title: "Xizmatlar", intro: "Birini tanlang va shu mavzuda xabar yozing.", cta: "Soʻrash:" },
  journey: {
    title: "Tajriba va oʻrganish",
    intro: "Hozir qayerdaman va bu yerga qanday keldim.",
    kinds: { now: "Hozir", education: "Taʼlim", course: "Kurs", certificate: "Sertifikat", work: "Ish", achievement: "Yutuq" },
    link: "Koʻrish",
  },
  contact: {
    title: "Loyihangiz haqida yozing",
    intro: "Loyihangiz yoki ish taklifingiz haqida bir necha qator yozing. Javobni siz qoldirgan emailga yuboraman.",
    name: "Toʻliq ism", email: "Email", subject: "Mavzu", message: "Xabar",
    namePlaceholder: "Ismingiz", emailPlaceholder: "siz@example.com", subjectPlaceholder: "Doʻkonim uchun bot",
    messagePlaceholder: "U nima qilishi kerak va undan kim foydalanadi?",
    send: "Xabarni yuborish", sending: "Yuborilmoqda", sent: "Xabar yuborildi",
    sentText: "Xabaringiz yoʻlga chiqdi. Javob siz kiritgan emailga keladi.", another: "Yana xabar yozish",
    errors: {
      name: "Ismingizni kiriting (2–100 belgi).",
      email: "Toʻgʻri email kiriting, masalan ism@example.com.",
      subject: "Mavzuni kiriting (3–150 belgi).",
      message: "Kamida 10 ta belgi yozing (koʻpi bilan 5000).",
      validation: "Belgilangan maydonlarni tekshirib, qayta yuboring.",
      rate_limited: "Bu tarmoqdan juda koʻp xabar keldi. 10 daqiqadan keyin urinib koʻring.",
      not_configured: "Forma hali pochta qutisiga ulanmagan, shuning uchun xabar yuborilmadi.",
      delivery_failed: "Xabar yetkazilmadi. Matn formada saqlanib turibdi, qayta urinib koʻring.",
      network: "Server bilan aloqa yoʻq. Internetni tekshirib, qayta urinib koʻring.",
    },
    direct: "Yoki bevosita yozing", openTelegram: "Telegram", openGithub: "GitHub", openEmail: "Email", openLinkedin: "LinkedIn",
  },
  footer: { built: "Dizayn Xiva koshinlaridagi yulduzdan ilhomlangan.", top: "Sahifa boshiga" },
  notFound: {
    title: "Bunday sahifa yoʻq",
    text: "Manzil xato yozilgan yoki sahifa koʻchirilgan boʻlishi mumkin.",
    home: "Bosh sahifaga oʻtish", projects: "Loyihalarni koʻrish",
  },
  setup: { add: "Qoʻshing:", in: "fayl:" },
};
