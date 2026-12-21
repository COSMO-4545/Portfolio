import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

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
  title: "Lakshya Netam — Computer Science Undergraduate",
  description:
    "Second-year Computer Science student building backend systems in Java, practicing Data Structures & Algorithms, and automating workflows with self-hosted n8n.",
  openGraph: {
    title: "Lakshya Netam — Computer Science Undergraduate",
    description:
      "Second-year Computer Science student building backend systems in Java, practicing Data Structures & Algorithms, and automating workflows with self-hosted n8n.",
    type: "website",
  },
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
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[#FAFAFA] text-[#09090B] antialiased selection:bg-zinc-900 selection:text-[#FAFAFA] transition-colors duration-200 dark:bg-[#09090B] dark:text-[#FAFAFA] dark:selection:bg-zinc-200 dark:selection:text-[#09090B]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
