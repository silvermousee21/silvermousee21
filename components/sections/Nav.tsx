"use client";

import { useEffect, useState } from "react";
import { Button } from "../ui/Button";

const links = [
  { href: "#service", label: "서비스" },
  { href: "#experts", label: "전문가" },
  { href: "#stories", label: "여행 사례" },
  { href: "#faq", label: "자주 묻는 질문" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/80 backdrop-blur-md border-b border-line"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="flex items-baseline gap-2 group"
          aria-label="폰텐 홈"
        >
          <span className="serif text-[22px] tracking-tight text-ink">
            Ponten
          </span>
          <span className="text-[12.5px] tracking-[0.18em] text-coral font-medium">
            폰텐
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14.5px] text-ink/75 hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="#cta" size="md">
            상담 신청
          </Button>
        </div>

        <button
          aria-label="메뉴 열기"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-ink/5"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-ink transition-transform ${
                open ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 bottom-0 h-px w-5 bg-ink transition-transform ${
                open ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-line bg-cream/95 backdrop-blur">
          <div className="flex flex-col px-5 py-4 gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-[15px] text-ink/80"
              >
                {l.label}
              </a>
            ))}
            <Button
              href="#cta"
              className="mt-2 w-full"
              size="md"
            >
              상담 신청
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
