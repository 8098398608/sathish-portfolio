"use client";

import { useState } from "react";
import { PROFILE } from "@/lib/data";

const HEADING_TEXT = "Let's build something together.";

export default function ContactSection() {
  const [hoppingMap, setHoppingMap] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const words = HEADING_TEXT.split(" ");

  const triggerHop = (key: string) => {
    setHoppingMap((prev) => ({ ...prev, [key]: false }));
    window.requestAnimationFrame(() => {
      setHoppingMap((prev) => ({ ...prev, [key]: true }));
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains directly clickable
    }
  };

  return (
    <footer id="contact" className="bg-[#f4f2ee] pt-20 sm:pt-28 pb-12 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
          05 // Contact
        </div>

        {/* Huge interactive letter-hop heading */}
        <h2
          aria-label={HEADING_TEXT}
          className="mt-5 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.035em] text-[#0a0a0a] leading-[1.03]"
        >
          {words.map((word, wordIdx) => (
            <span
              key={`${word}-${wordIdx}`}
              className="inline-block mr-[0.26em] whitespace-nowrap"
            >
              {word.split("").map((char, charIdx) => {
                const key = `${wordIdx}-${charIdx}`;
                const isHopping = Boolean(hoppingMap[key]);
                return (
                  <span
                    key={key}
                    aria-hidden="true"
                    onMouseEnter={() => triggerHop(key)}
                    onAnimationEnd={() =>
                      setHoppingMap((prev) => ({ ...prev, [key]: false }))
                    }
                    className={`hop-letter cursor-default ${
                      isHopping ? "is-hopping" : ""
                    }`}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>

        {/* Primary contact links */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 py-10 border-y border-neutral-200 items-start">
          <div className="md:col-span-7 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
              Email
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-lg sm:text-2xl font-medium tracking-tight text-[#0a0a0a] underline decoration-neutral-300 underline-offset-8 hover:decoration-[#0a0a0a] transition-colors break-all"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-full border border-neutral-300 bg-[#fafafa] px-3 py-1 font-mono text-[11px] text-[#0a0a0a] hover:border-[#0a0a0a] transition-colors cursor-pointer"
              >
                {copied ? "COPIED ✓" : "COPY"}
              </button>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-sm text-neutral-600">
              <a
                href={PROFILE.phoneHref}
                className="font-mono hover:text-[#0a0a0a] transition-colors"
              >
                {PROFILE.phone}
              </a>
              <span aria-hidden="true" className="text-neutral-300">
                /
              </span>
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-neutral-200 bg-[#fafafa] p-5 flex items-center justify-between hover:border-[#0a0a0a] hover:bg-white transition-colors"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                  Code
                </div>
                <div className="mt-1 text-base font-medium text-[#0a0a0a]">
                  GitHub
                </div>
              </div>
              <span
                aria-hidden="true"
                className="font-mono text-sm text-neutral-500 group-hover:text-[#0a0a0a] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-neutral-200 bg-[#fafafa] p-5 flex items-center justify-between hover:border-[#0a0a0a] hover:bg-white transition-colors"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                  Network
                </div>
                <div className="mt-1 text-base font-medium text-[#0a0a0a]">
                  LinkedIn
                </div>
              </div>
              <span
                aria-hidden="true"
                className="font-mono text-sm text-neutral-500 group-hover:text-[#0a0a0a] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
          </div>
        </div>

        {/* Footer bottom line */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-neutral-500">
          <span>
            {PROFILE.name} — {PROFILE.role}
          </span>
          <a
            href="#hero"
            className="hover:text-[#0a0a0a] transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
