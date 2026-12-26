import { Inter, Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";

const text = Sofia_Sans({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

const display = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const gui = Inter({
  subsets: ["latin"],
  variable: "--font-gui",
  display: "swap",
});

export const FONTS = `${text.variable} ${display.variable} ${gui.variable}`;
