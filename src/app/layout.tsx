import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { ThemeProvider } from "@/theme/ThemeContext";
import { profile, about } from "@/content/content";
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
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = "https://igordummer.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} — ${profile.title.en}`,
  description: about.en,
  keywords: [
    "Igor Dummer",
    "Desenvolvedor Fullstack",
    "React",
    "TypeScript",
    "Node.js",
    "Front-end",
    "Espírito Santo",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "profile",
    locale: "en_US",
    alternateLocale: "pt_BR",
    url: siteUrl,
    title: `${profile.name} — ${profile.title.en}`,
    description: about.en,
    siteName: profile.name,
    images: [{ url: profile.photo, alt: profile.name }],
  },
  twitter: {
    card: "summary",
    title: `${profile.name} — ${profile.title.en}`,
    description: about.en,
    images: [profile.photo],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
