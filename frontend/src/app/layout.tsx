import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ModeProvider } from "@/hooks/useMode";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "Eddie Mich — Full-Stack Developer";
const description =
  "Eddie Mich is a full-stack developer building modern web and mobile applications with React, Next.js, TypeScript, Django, and Python.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Eddie Mich",
  },
  description,
  applicationName: "Eddie Mich Portfolio",
  authors: [{ name: "Eddie Mich", url: siteUrl }],
  creator: "Eddie Mich",
  keywords: [
    "Eddie Mich",
    "full-stack developer",
    "React developer",
    "Next.js developer",
    "TypeScript",
    "Django developer",
    "Python developer",
    "React Native",
    "Tailwind CSS",
    "software engineer portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Eddie Mich",
    title,
    description,
    images: [
      {
        url: "/og/eddie-mich.jpg",
        width: 1200,
        height: 630,
        alt: "Eddie Mich — Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og/eddie-mich.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Eddie Mich",
  url: siteUrl,
  jobTitle: "Full-Stack Developer",
  email: `mailto:${profile.email}`,
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "React Native",
    "Django",
    "Python",
    "JavaScript",
    "Tailwind CSS",
    "SQL",
    "Full-stack web development",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07080b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-ink font-sans text-white antialiased" id="top">
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ModeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </ModeProvider>
      </body>
    </html>
  );
}
