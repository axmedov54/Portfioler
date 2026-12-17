export const en = {
  meta: {
    title: "Xudashukur Axmedov | Python Backend Developer",
    description:
      "Python Backend Developer from Khorezm, Uzbekistan. Scalable applications, REST APIs and Telegram bots built with Django, Aiogram and PostgreSQL.",
  },
  nav: {
    label: "Main", about: "About", skills: "Skills", projects: "Projects", services: "Services",
    journey: "Journey", contact: "Contact", openMenu: "Open menu", closeMenu: "Close menu",
    skip: "Skip to content", home: "Back to top",
    toLight: "Switch to light mode", toDark: "Switch to dark mode", language: "Language",
  },
  hero: {
    status: "Available for opportunities",
    title: "Building Powerful Digital Experiences.",
    intro:
      "I'm Xudashukur, a Python Backend Developer specializing in building scalable applications, powerful APIs and intelligent Telegram bots.",
    roles: ["Python Developer", "Backend Engineer", "API Developer"],
    projects: "View My Projects",
    contact: "Contact Me",
  },
  story: {
    heading: "What happens behind one tap",
    visual: "3D model of a backend: interface, API, logic and database stacked as four star-shaped layers.",
    steps: [
      { name: "Interface", title: "Someone taps a button.", text: "In Telegram, on a website or in an app. The screen they see is only the top layer." },
      { name: "API", title: "The API opens the gate.", text: "It checks who is asking, what they need and whether the data makes sense before letting it through." },
      { name: "Logic", title: "Python does the thinking.", text: "Prices, permissions, schedules, limits. This is where the rules of the product live." },
      { name: "Database", title: "The database remembers.", text: "The result is stored safely, and the answer travels back up to the person who tapped." },
    ],
  },
  about: {
    title: "About me",
    text: "I'm a passionate Python Backend Developer from Uzbekistan. I enjoy building useful digital products, developing backend systems, designing APIs and automating processes. I continuously improve my skills and explore new technologies.",
    originTitle: "From the place that named the algorithm",
    origin:
      "The word “algorithm” comes from al-Khwarizmi, the ninth-century mathematician whose name means “from Khwarezm”. I write mine in the same region. The eight-point star on this site comes from its tilework.",
    stats: { technologies: "technologies in my toolkit", databases: "database systems", services: "kinds of work I take on" },
  },
  skills: { title: "Technical skills", intro: "The tools I reach for, and what I use each one for." },
  projects: {
    title: "Featured projects",
    intro: "Bots, management systems and APIs.",
    example: "Example entry", previewAlt: "Illustrated preview of",
    screenshotAlt: "Screenshot of", repo: "GitHub", demo: "Live Demo",
    noRepo: "Repository link not added yet", noDemo: "No live demo yet", tech: "Technologies", empty: "New projects will appear here soon.",
  },
  services: { title: "Services", intro: "Pick one to start a message about it.", cta: "Ask about" },
  journey: {
    title: "Experience and learning",
    intro: "Where I am now and what led here.",
    kinds: { now: "Now", education: "Education", course: "Course", certificate: "Certificate", work: "Work", achievement: "Achievement" },
    link: "View",
  },
  contact: {
    title: "Tell me what you want to build",
    intro: "Write a few lines about your project or role. I'll reply to the email address you leave here.",
    name: "Full name", email: "Email", subject: "Subject", message: "Message",
    namePlaceholder: "Your name", emailPlaceholder: "you@example.com", subjectPlaceholder: "A bot for my shop",
    messagePlaceholder: "What should it do, and who will use it?",
    send: "Send Message", sending: "Sending", sent: "Message sent",
    sentText: "Your message is on its way. The reply will come to the email you entered.", another: "Write another message",
    errors: {
      name: "Enter your name (2 to 100 characters).",
      email: "Enter a valid email address, like name@example.com.",
      subject: "Enter a subject (3 to 150 characters).",
      message: "Write at least 10 characters (up to 5000).",
      validation: "Check the highlighted fields and send again.",
      rate_limited: "Too many messages from this connection. Try again in 10 minutes.",
      not_configured: "The form isn't connected to an inbox yet, so your message was not sent.",
      delivery_failed: "Your message could not be delivered. It's still in the form, so you can try again.",
      network: "No connection to the server. Check your internet and try again.",
    },
    direct: "Or reach me directly", openTelegram: "Telegram", openGithub: "GitHub", openEmail: "Email", openLinkedin: "LinkedIn",
  },
  footer: { built: "Designed around the star tiles of Khiva.", top: "Back to top" },
  notFound: {
    title: "This page doesn't exist",
    text: "The address may be mistyped, or the page has moved.",
    home: "Go to the homepage", projects: "View projects",
  },
  setup: { add: "Add", in: "in" },
};

export type Dictionary = typeof en;
