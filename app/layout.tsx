import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Loaded here because a CSS @import is ignored when another stylesheet is bundled before it.
const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Faculty+Glyphic&family=Outfit:wght@100..900&family=Sumana:wght@400;700&display=swap";

export const metadata: Metadata = {
  title: "Song Of The Soul",
  description: "Discover timeless wisdom from the Bhagavad Gita",
  icons: {
    icon: "/songofthesoul.svg",
    apple: "/songofthesoul.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href={FONTS_URL} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
