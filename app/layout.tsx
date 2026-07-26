import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { ThemeProvider, themeInitScript } from "@/components/ThemeProvider";
import { profile } from "@/data/resume";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Display serif — single variable file (wght only; the optical-size axis is
// dropped to keep the download small).
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://akmal-hakimi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} · ${profile.role}`,
    template: `%s · ${profile.shortName}`,
  },
  description:
    "Portfolio of Akmal Hakimi Bin Abd Rashid, a software engineering student and JPA scholar building full-stack, mobile, and applied-AI systems with Next.js, Flutter, FastAPI, and multi-agent LLM pipelines.",
  keywords: [
    "Akmal Hakimi",
    "Software Engineer",
    "Software Engineering Student",
    "Full-Stack Developer",
    "AI Engineer",
    "Next.js",
    "Flutter",
    "FastAPI",
    "RAG",
    "LangChain",
    "Portfolio",
    "UniKL MIIT",
  ],
  authors: [{ name: profile.name, url: profile.socials.github }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${profile.name} · Portfolio`,
    title: `${profile.name} · ${profile.role}`,
    description:
      "Software engineering student and JPA scholar building full-stack, mobile, and applied-AI systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} · ${profile.role}`,
    description:
      "Software engineering student and JPA scholar building full-stack, mobile, and applied-AI systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
