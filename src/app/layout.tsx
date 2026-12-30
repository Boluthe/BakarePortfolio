import type { Metadata } from "next";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import StructuredData from "@/components/StructuredData";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { Analytics } from "@vercel/analytics/next";
import { Manrope, Sora } from "next/font/google";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bakaretioluwani.tech";

const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bakare Tioluwani Boluwatife | Software Engineer & IT Consultant",
    template: "%s - Tioluwani Bakare",
  },
  description:
    "Full stack software engineer working with Java 17, Spring Boot and React/Next.js, with banking experience. IT consultant and motion designer. Working remotely, UTC+1.",
  keywords: [
    "Tioluwani Bakare",
    "Bakare Tioluwani Boluwatife",
    "Full Stack Engineer",
    "IT Consultant",
    "Motion Designer",
    "Flutter Developer",
    "Java Software Engineer",
    "Spring Boot Developer",
    "React Developer",
    "Next.js Engineer",
    "Union Bank of Nigeria",
    "Remote Software Engineer",
    "Remote Backend Developer",
    "Microservices Architecture",
    "PostgreSQL",
    "Oracle DB 12c",
    "DevOps Observability",
  ],
  authors: [{ name: "Tioluwani Bakare", url: siteUrl }],
  creator: "Tioluwani Bakare",
  publisher: "Tioluwani Bakare",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tioluwani Bakare - Software Engineer & IT Consultant",
    description:
      "Java/Spring Boot and React engineer and IT consultant, with banking software experience. Open to new roles and consulting, remote.",
    url: siteUrl,
    siteName: "Tioluwani Bakare Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Tioluwani Bakare - Full Stack Engineer Portfolio & Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tioluwani Bakare - Software Engineer & IT Consultant",
    description:
      "Java/Spring Boot and React/Next.js engineer with banking experience.",
    creator: "@boluthecreator",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="relative min-h-screen antialiased">
        <StructuredData />
        <GoogleAnalytics />
        <Analytics />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
