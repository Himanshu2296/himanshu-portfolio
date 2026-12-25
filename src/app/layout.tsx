
import type { Metadata } from "next";
import WebVitals from "@/components/monitoring/WebVitals";
import { siteOrigin } from "@/lib/journalSeo";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import {
  Inter,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";

// Font configuration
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

// Centralized SEO configuration
const origin = siteOrigin();

const siteTitle =
  "Himanshu Jaiswal | AI & ML Developer";

const siteDescription =
  "Portfolio of Himanshu Jaiswal, an AI and Machine Learning developer exploring Generative AI, Computer Vision, LLMs and intelligent automation.";

// Website metadata
export const metadata: Metadata = {
  metadataBase: origin
    ? new URL(origin)
    : undefined,

  title: {
    default: siteTitle,
    template: "%s | Himanshu Jaiswal",
  },

  description: siteDescription,

  applicationName: "Himanshu Jaiswal Portfolio",

  robots: {
    index: Boolean(origin),
    follow: Boolean(origin),
  },

  keywords: [
    "Himanshu Jaiswal",
    "AI Developer",
    "AI Engineer",
    "Machine Learning",
    "Deep Learning",
    "Generative AI",
    "Python Developer",
    "Computer Vision",
    "Large Language Models",
    "LLM",
    "AI Agents",
    "Agentic AI",
    "AI Automation",
    "Retrieval Augmented Generation",
    "RAG",
    "Portfolio",
  ],

  authors: [
    {
      name: "Himanshu Jaiswal",
      url: "https://github.com/Himanshu2296",
    },
  ],

  creator: "Himanshu Jaiswal",

  publisher: "Himanshu Jaiswal",

  category: "Technology",

  // Open Graph metadata
  openGraph: {
    title: siteTitle,

    description:
      "Explore my projects, research and technical skills in Artificial Intelligence, Machine Learning and Automation.",

    type: "website",
    locale: "en_IN",
    siteName: "Himanshu Jaiswal",
  },

  // X (Twitter) metadata
  twitter: {
    card: "summary_large_image",

    title: siteTitle,

    description:
      "Explore my AI projects, technical skills and professional journey.",

    creator: "@himanshu2tech",
  },

  // Google Search Console verification
  verification: {
    google:
      "nRW4vLJy_eTVRzUYIOW9Ezm87QI4V159EvF0QUS6t8c",
  },
};

// Root layout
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
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
