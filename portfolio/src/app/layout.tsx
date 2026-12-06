import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: `${PROFILE.name} | ${PROFILE.role} (${PROFILE.experience})`,
  description: PROFILE.seoDescription,
  keywords: [
    "Amit Kumar",
    "Full Stack Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "TanStack Query",
    "Zustand",
    "Zod",
    "Redux Toolkit Query",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Neon",
    "MongoDB",
    "MySQL",
    "Socket.io",
    "Webhooks",
    "VPS",
    "GitHub Actions",
    "AWS",
    "System Design",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.links.github }],
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.seoDescription,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.seoDescription,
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.role,
    email: PROFILE.links.email,
    sameAs: [PROFILE.links.github, PROFILE.links.linkedin].filter(
      (url) => !url.includes("YOUR-")
    ),
    knowsAbout: [
      "Full Stack Development",
      "React.js",
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Zod",
      "Redux Toolkit Query",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Neon",
      "MongoDB",
      "MySQL",
      "Socket.io",
      "Webhooks",
      "VPS",
      "GitHub Actions",
      "AWS",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-canvas font-sans text-slate-200 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
