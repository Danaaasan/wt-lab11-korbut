import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WT-11 · Next.js — Банк",
  description: "Учебное приложение Next.js по дисциплине «Web-технологии»",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            ◆ Bank<span>Next</span>
          </Link>
          <nav>
            <Link href="/">Главная</Link>
            <Link href="/about">О приложении</Link>
            <Link href="/accounts">Счета</Link>
            <Link href="/contacts">Контакты</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
