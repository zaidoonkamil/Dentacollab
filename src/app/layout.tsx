import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dentacollab | تعاون طب الأسنان المهني",
  description:
    "Dentacollab - Professional dental education, UK university partnerships, equipment marketing, and global medical collaborations serving UK and Iraq.",
  keywords:
    "dental, dentistry, education, UK, Iraq, medical, collaboration, Dentacollab",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${inter.variable}`}
    >
      <body className="font-arabic">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
