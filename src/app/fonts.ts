import { JetBrains_Mono, Mona_Sans } from "next/font/google";

const mona = Mona_Sans({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-mona", display: "swap" });
const code = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code", display: "swap", preload: false });

export const fontClass = `${mona.variable} ${code.variable}`;
