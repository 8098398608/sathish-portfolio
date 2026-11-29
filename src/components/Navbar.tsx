"use client";

import { useEffect, useState } from "react";
import { NAV, PROFILE } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
      setScrolled(scrollTop > 28);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const sectionIds = NAV.map((item) => item.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {/* 2px ink scroll-progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-neutral-200/70 pointer-events-none"
      >
        <div
          className="h-full w-full bg-[#0a0a0a] origin-left will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header className="fixed top-0 left-0 right-0 z-40 pt-2 px-3 sm:px-6 pointer-events-none flex flex-col items-center">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto w-full min-w-0 transition-all duration-300 ease-out flex items-center justify-between gap-2 sm:gap-3 box-border ${
            scrolled
              ? "max-w-3xl rounded-full border border-neutral-200/90 bg-[#f4f2ee]/85 backdrop-blur-md px-3.5 sm:px-5 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.05)] mt-1.5"
              : "max-w-6xl rounded-full border border-transparent bg-transparent px-1 sm:px-2 py-2.5 mt-0"
          }`}
        >
          <a
            href="#hero"
            className="min-w-0 font-mono text-xs sm:text-sm tracking-tight font-medium text-[#0a0a0a] flex items-center gap-2 shrink"
          >
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-[#0a0a0a] shrink-0"
            />
            <span className="truncate">{PROFILE.name}</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-0.5 lg:gap-1 shrink-0">
            {NAV.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative px-2.5 lg:px-3 py-1.5 text-[13px] lg:text-sm rounded-full transition-colors duration-200 whitespace-nowrap ${
                      isActive
                        ? "bg-[#0a0a0a] text-white font-medium"
                        : "text-neutral-600 hover:text-[#0a0a0a] hover:bg-neutral-100"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden shrink-0 inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white/90 px-3 py-1 font-mono text-[11px] text-[#0a0a0a] hover:border-[#0a0a0a] transition-colors cursor-pointer"
          >
            <span>{menuOpen ? "CLOSE" : "MENU"}</span>
            <span aria-hidden="true" className="text-[10px]">
              {menuOpen ? "✕" : "≡"}
            </span>
          </button>
        </nav>

        {/* Mobile frosted dropdown */}
        {menuOpen && (
          <div
            id="mobile-nav-menu"
            className="pointer-events-auto md:hidden w-full max-w-[calc(100vw-1.5rem)] sm:max-w-sm mt-2 rounded-2xl border border-neutral-200 bg-white/95 backdrop-blur-md p-2 shadow-[0_12px_36px_rgba(0,0,0,0.08)]"
          >
            <ul className="flex flex-col gap-1">
              {NAV.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeId === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm transition-colors ${
                        isActive
                          ? "bg-[#0a0a0a] text-white font-medium"
                          : "text-neutral-700 hover:bg-neutral-100"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] opacity-60">
                        ↗
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </header>
    </>
  );
}
