import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://soundharkrishnamoorthy.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Soundhar Krishnamoorthy | AI Engineer & Software Engineer",
  description:
    "AI and Software Engineer with 2.5 years of experience building agentic AI workflows, RAG pipelines, and full-stack applications. AWS Certified AI Practitioner. Open to SWE & AI Engineer roles in Australia.",
  keywords: [
    "AI Engineer",
    "Software Engineer",
    "LangGraph",
    "LangChain",
    "AWS Bedrock",
    "RAG",
    "MCP",
    "React",
    "Next.js",
    "Spring Boot",
    "Sydney",
    "Australia",
    // "Graduate 485 Visa",
  ],
  authors: [{ name: "Soundhar Krishnamoorthy", url: siteUrl }],
  creator: "Soundhar Krishnamoorthy",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Soundhar Krishnamoorthy | AI Engineer & Software Engineer",
    description:
      "AI and Software Engineer with 2.5 years of experience building agentic AI workflows, RAG pipelines, and full-stack applications. AWS Certified. Open to roles in Australia.",
    siteName: "Soundhar Krishnamoorthy",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Soundhar Krishnamoorthy — AI Engineer & Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soundhar Krishnamoorthy | AI Engineer & Software Engineer",
    description:
      "AI and Software Engineer — LangGraph, RAG, Spring Boot, AWS Certified. Open to roles in Australia.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Soundhar Krishnamoorthy",
  email: "soundharkrishnamoorthy@gmail.com",
  telephone: "+61420246400",
  url: siteUrl,
  jobTitle: "AI Engineer",
  sameAs: [
    "https://github.com/soundhar07",
    "https://www.linkedin.com/in/soundhar-krishnamoorthy-090674198",
  ],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "UNSW Sydney" },
    { "@type": "CollegeOrUniversity", name: "Anna University, Madras Institute of Technology" },
  ],
  knowsAbout: ["LangGraph", "LangChain", "RAG", "AWS Bedrock", "Spring Boot", "React", "Agentic AI"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Prevent FOUC on theme load */}
        {/* Default to dark; only light if user explicitly chose it */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme'),d=document.documentElement;if(t==='light'){d.classList.remove('dark');}else{d.classList.add('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="bg-[var(--bg)] text-[var(--text)] min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
