import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://goodstride.city"),
  title: "Goodstride | Big dogs. Better days.",
  description:
    "A gentle mobile treadmill experience created for big city dogs. Join the Goodstride founding pack.",
  applicationName: "Goodstride",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Goodstride | Big dogs. Better days.",
    description: "The big-dog movement club that rolls right to you.",
    type: "website",
    images: [
      {
        url: "/images/goodstride-hero.webp",
        width: 1800,
        height: 1140,
        alt: "A Bernese mountain dog walking comfortably in the Goodstride mobile studio",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
