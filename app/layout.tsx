import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://goodstride.city"),
  title: "Goodstride | More movement. Better days.",
  description:
    "A gentle mobile treadmill experience for dogs in the Lower Mainland. Join the Goodstride founding pack.",
  applicationName: "Goodstride",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Goodstride | More movement. Better days.",
    description: "The dog movement club that rolls right to you.",
    type: "website",
    images: [
      {
        url: "/images/goodstride-hero.webp",
        width: 1800,
        height: 1140,
        alt: "A dog walking comfortably in the Goodstride mobile studio",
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
