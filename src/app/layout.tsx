import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Syne,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nirmitsingh-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nirmit Singh — Research & Computational Engineering Portfolio",
    template: "%s | Nirmit Singh",
  },
  description:
    "Portfolio of Nirmit Singh, third-year Computer Science undergraduate at VIT-AP University exploring machine learning, computer vision, scientific ML, quantum computing, and HPC.",
  keywords: [
    "Nirmit Singh",
    "VIT-AP University",
    "Machine Learning",
    "Scientific Machine Learning",
    "Quantum Machine Learning",
    "Computer Vision",
    "High-Performance Computing",
    "XENON-QAI",
    "SYNAPS",
    "CONFLUX",
    "AstroGuard",
  ],
  authors: [{ name: "Nirmit Singh", url: "https://github.com/NirmitSingh-main" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Nirmit Singh — Research & Computational Engineering Portfolio",
    description:
      "An engineer exploring the intersection of intelligent systems, scientific computing and computational discovery.",
    siteName: "Nirmit Singh Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nirmit Singh — Research & Computational Engineering Portfolio",
    description:
      "Engineering intelligent systems. Exploring scientific frontiers. B.Tech CSE at VIT-AP University.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-obsidian text-ivory antialiased selection:bg-vermilion selection:text-ivory">
        <div className="grain-overlay" aria-hidden="true" />
        <CustomCursor />
        <SmoothScrollProvider>
          <Navbar />
          <main>{children}</main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
