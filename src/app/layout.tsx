import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "700"],
});

const SITE_URL = "https://losereasp.com";
const SITE_TITLE = "LSRSP | CG Artist & 3D Motion Designer";
const SITE_DESCRIPTION =
  "Portfolio of Iaroslav Marchenkov (LSRSP) — CG Artist & 3D Motion Designer specializing in Environment Art, Unreal Engine 5, Houdini, Cinema 4D, and product cinematography.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "LSRSP",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/kalyazin_hero.webp",
        width: 1920,
        height: 1080,
        alt: "LSRSP — Echoes of Kalyazin Hero Artwork",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/kalyazin_hero.webp"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Iaroslav Marchenkov",
  alternateName: "LSRSP",
  url: SITE_URL,
  jobTitle: "CG Artist & 3D Motion Designer",
  sameAs: [
    "https://www.artstation.com/losereasp",
    "https://www.behance.net/losereasp",
    "https://www.linkedin.com/in/losereasp/",
    "https://www.instagram.com/yaroslav.losereasp/",
    "https://www.threads.net/@yaroslav.losereasp",
    "https://t.me/losereasp",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />
      </head>
      <body className={`${jetBrainsMono.variable} antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
