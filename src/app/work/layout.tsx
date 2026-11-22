import type { Metadata } from "next";

const WORK_TITLE = "Work Archive — LSRSP";
const WORK_DESCRIPTION =
  "Explore the complete archive of 3D motion design, environment art, procedural simulations, and CG commercial projects by Iaroslav Marchenkov (LSRSP).";

export const metadata: Metadata = {
  title: WORK_TITLE,
  description: WORK_DESCRIPTION,
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://losereasp.com/work",
    siteName: "LSRSP",
    title: WORK_TITLE,
    description: WORK_DESCRIPTION,
    images: [
      {
        url: "/kalyazin_hero.webp",
        width: 1920,
        height: 1080,
        alt: "LSRSP Work Archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: WORK_TITLE,
    description: WORK_DESCRIPTION,
    images: ["/kalyazin_hero.webp"],
  },
};

export default function WorkLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
