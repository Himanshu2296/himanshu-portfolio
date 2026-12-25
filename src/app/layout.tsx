import type { Metadata } from "next";
import WebVitals from "@/components/monitoring/WebVitals";

import {
  Inter,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: {
    default: "Himanshu Jaiswal | AI & ML Developer",
    template: "%s | Himanshu Jaiswal",
  },

  description:
    "Portfolio of Himanshu Jaiswal, an AI and Machine Learning developer exploring Generative AI, Computer Vision, LLMs and intelligent automation.",

  keywords: [
    "Himanshu Jaiswal",
    "AI Developer",
    "Machine Learning",
    "Generative AI",
    "Python Developer",
    "Computer Vision",
    "LLM",
    "AI Agents",
    "AI Automation",
    "Portfolio",
  ],

  authors: [
    {
      name: "Himanshu Jaiswal",
      url: "https://github.com/Himanshu2296",
    },
  ],

  creator: "Himanshu Jaiswal",

  openGraph: {
    title: "Himanshu Jaiswal | AI & ML Developer",
    description:
      "Explore my projects in Artificial Intelligence, Machine Learning and Automation.",
    type: "website",
    locale: "en_IN",
    siteName: "Himanshu Jaiswal",
  },

  twitter: {
    card: "summary_large_image",
    title: "Himanshu Jaiswal | AI & ML Developer",
    creator: "@himanshu2tech",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${inter.variable}
          ${spaceGrotesk.variable}
          ${jetbrainsMono.variable}
          antialiased
        `}
      >
        {children}
        <WebVitals />
      </body>
    </html>
  );
}