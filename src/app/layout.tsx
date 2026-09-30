import "@/app/globals.css";
import Providers from "@/app/providers";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const title = "Dev Sharma — Full Stack Engineer";
const description =
  "Full-stack engineer building AI-native products end to end — from crawlers and Postgres schemas to interfaces that feel effortless.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Dev Sharma", url: "https://github.com/devsharmagit" }],
  keywords: ["Dev Sharma", "Full Stack Engineer", "Next.js", "TypeScript", "PostgreSQL", "AI engineering"],
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description, creator: "@devsharmatwt" },
  icons: {
    icon: "/image.png",
    apple: "/image.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7f5" },
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${serif.variable} scroll-smooth`}
    >
      <head>
        {/* Lets CSS hide reveal-on-scroll content only when JS is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
