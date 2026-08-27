import type { Metadata } from "next";
import "./globals.css";

const deploymentUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(deploymentUrl),
  title: "Перемотка",
  description: "Настольная игра о фильмах, которых никогда не было.",
  openGraph: {
    title: "Перемотка",
    description: "Настольная игра о фильмах, которых никогда не было.",
    type: "website",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Перемотка" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Перемотка",
    description: "Настольная игра о фильмах, которых никогда не было.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
