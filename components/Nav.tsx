"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/lesson/1", label: "Lesson 1" },
  { href: "/hiragana", label: "Hiragana" },
  { href: "/vocabulary", label: "Vocabulary" },
  { href: "/grammar", label: "Grammar" },
  { href: "/practice", label: "Practice" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b border-washi-edge/70 bg-washi/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="jp grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-ai-soft to-ai font-display text-lg font-black text-white shadow-sm transition-transform group-hover:-rotate-6 group-hover:scale-105">
            元
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-sm font-black tracking-wide text-sumi">
              JP GENKI
            </span>
            <span className="text-[11px] font-medium tracking-wide text-sumi-faint">
              Genki I
            </span>
          </span>
        </Link>

        <nav className="ml-auto flex items-center gap-0.5 overflow-x-auto">
          {links.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all active:scale-95 ${
                  active
                    ? "bg-gradient-to-b from-ai-soft to-ai text-white shadow-sm"
                    : "text-sumi-soft hover:bg-ai-wash hover:text-ai"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
