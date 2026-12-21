import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/profile";

const SITE_URL = "https://portfolio-dun-phi-13.vercel.app";
const SITE_TITLE =
  "Lakshya Netam | Computer Science Undergraduate & Backend Developer";
const SITE_DESCRIPTION =
  "Portfolio of Lakshya Netam, B.Tech Computer Science student at BIT Mesra specializing in Java, Python, C, SQL, Data Structures & Algorithms, and AI workflow automation.";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Lakshya Netam",
    "Lakshya Netam BIT Mesra",
    "Java Backend Developer",
    "Software Engineer Portfolio",
    "BIT Mesra CSE",
  ],
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Lakshya Netam", url: SITE_URL }],
  creator: "Lakshya Netam",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Lakshya Netam",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lakshya Netam",
  url: SITE_URL,
  jobTitle: "Computer Science Undergraduate & Backend Developer",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Birla Institute of Technology, Mesra",
    alternateName: "BIT Mesra",
  },
  sameAs: [
    PROFILE.socials.github,
    PROFILE.socials.linkedin,
    PROFILE.socials.leetcode,
  ],
  knowsAbout: [
    "Java",
    "Python",
    "C",
    "SQL",
    "Spring Boot",
    "REST APIs",
    "Docker",
    "Data Structures and Algorithms",
    "Pandas",
    "NumPy",
    "Self-Hosted n8n",
    "AI Workflow Integration",
  ],
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[#FAFAFA] text-[#09090B] antialiased selection:bg-zinc-900 selection:text-[#FAFAFA] transition-colors duration-200 dark:bg-[#09090B] dark:text-[#FAFAFA] dark:selection:bg-zinc-200 dark:selection:text-[#09090B]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
