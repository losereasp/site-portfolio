import type { Metadata } from "next";

const ABOUT_TITLE = "About — LSRSP";
const ABOUT_DESCRIPTION =
  "About Iaroslav Marchenkov (LSRSP) — CG Artist & 3D Motion Designer. Background, tool stack (Cinema 4D, Redshift, Blender, Unreal Engine, Houdini), CV download, and contact.";

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://losereasp.com/about",
    siteName: "LSRSP",
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    images: [
      {
        url: "/IMG_4117.webp",
        width: 1200,
        height: 1500,
        alt: "Iaroslav Marchenkov (LSRSP)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    images: ["/IMG_4117.webp"],
  },
};

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
