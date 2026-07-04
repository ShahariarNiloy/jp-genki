import type { Metadata } from "next";
import { Zen_Maru_Gothic, Zen_Old_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { StoreInit } from "@/components/StoreInit";

// Rounded, friendly display face — the warm, playful voice of headings.
const maru = Zen_Maru_Gothic({
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  variable: "--font-maru",
  display: "swap",
});

const mincho = Zen_Old_Mincho({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-mincho",
  display: "swap",
});

const gothic = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-gothic",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JP Genki — Learn & drill Japanese",
    template: "%s · JP Genki",
  },
  description:
    "Learn and drill Genki I (3rd edition) Japanese: hiragana, vocabulary, greetings, and grammar — with spaced, self-testing practice.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${maru.variable} ${mincho.variable} ${gothic.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <StoreInit />
        <Nav />
        <main className="mx-auto w-full max-w-5xl px-4 pb-24 pt-6 sm:px-6">
          {children}
        </main>
        <footer className="border-t border-washi-edge/70 py-8">
          <p className="mx-auto max-w-5xl px-4 text-center text-xs text-sumi-faint sm:px-6">
            JP Genki — an independent study companion for Genki I (3rd ed.). Not
            affiliated with The Japan Times.
          </p>
        </footer>
      </body>
    </html>
  );
}
