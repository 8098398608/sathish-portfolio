"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { EDUCATION, EXPERIENCE } from "@/lib/data";

type TimelineEntry =
  | {
      kind: "Experience";
      year: string;
      title: string;
      place: string;
      details: string[];
      tech: string[];
    }
  | {
      kind: "Education";
      year: string;
      title: string;
      place: string;
      detail: string;
    };

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [spineProgress, setSpineProgress] = useState(0);
  const [visibleItems, setVisibleItems] = useState<Record<number, boolean>>({});

  const entries = useMemo<TimelineEntry[]>(() => {
    const expItems: TimelineEntry[] = EXPERIENCE.map((item) => ({
      kind: "Experience",
      year: item.year,
      title: item.title,
      place: item.place,
      details: item.details,
      tech: item.tech,
    }));

    const eduItems: TimelineEntry[] = EDUCATION.map((item) => ({
      kind: "Education",
      year: item.year,
      title: item.title,
      place: item.place,
      detail: item.detail,
    }));

    return [...expItems, ...eduItems];
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setSpineProgress(1);
      const allVisible: Record<number, boolean> = {};
      entries.forEach((_, i) => {
        allVisible[i] = true;
      });
      setVisibleItems(allVisible);
      return;
    }

    let rafId = 0;

    const updateSpine = () => {
      const container = timelineRef.current;
      if (!container) {
        rafId = 0;
        return;
      }

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const startY = viewportHeight * 0.72;
      const drawn = startY - rect.top;
      const progress =
        rect.height > 0 ? Math.min(1, Math.max(0, drawn / rect.height)) : 0;

      setSpineProgress(progress);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateSpine);
      }
    };

    updateSpine();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [entries]);

  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const nodes = Array.from(
      container.querySelectorAll<HTMLElement>("[data-timeline-index]")
    );

    const observer = new IntersectionObserver(
      (observed) => {
        observed.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(
              (entry.target as HTMLElement).dataset.timelineIndex
            );
            setVisibleItems((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="bg-[#f4f2ee] py-20 sm:py-28 px-4 sm:px-8 border-b border-neutral-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 sm:mb-16">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
            04 // Experience &amp; Education
          </div>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0a0a0a]">
            Path &amp;{" "}
            <span className="font-serif italic font-normal">milestones.</span>
          </h2>
        </div>

        {/* Vertical Timeline with scroll-drawn spine */}
        <div ref={timelineRef} className="relative pl-7 sm:pl-10">
          {/* Background track spine */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-[2px] bg-neutral-200"
          />
          {/* Scroll-drawn ink spine */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-[2px] bg-[#0a0a0a] origin-top will-change-transform"
            style={{ transform: `scaleY(${spineProgress})` }}
          />

          <div className="space-y-8 sm:space-y-10">
            {entries.map((entry, idx) => {
              const isReached =
                spineProgress >= idx / Math.max(1, entries.length - 0.35) ||
                visibleItems[idx];
              const isVisible = visibleItems[idx];

              return (
                <article
                  key={`${entry.kind}-${entry.title}-${entry.year}`}
                  data-timeline-index={idx}
                  className={`relative reveal-up ${isVisible ? "is-visible" : ""}`}
                >
                  {/* Milestone node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-7 sm:-left-10 top-6 h-4 w-4 sm:h-6 sm:w-6 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${
                      isReached
                        ? "border-[#0a0a0a] bg-[#0a0a0a]"
                        : "border-neutral-300 bg-white"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                        isReached ? "bg-white" : "bg-neutral-300"
                      }`}
                    />
                  </span>

                  <div className="rounded-2xl border border-neutral-200 bg-[#fafafa] p-5 sm:p-7 hover:border-neutral-400 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-200">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full border border-neutral-300 bg-white text-[#0a0a0a]">
                        {entry.kind}
                      </span>
                      <span className="font-mono text-xs text-neutral-500">
                        {entry.year}
                      </span>
                    </div>

                    <div className="mt-4">
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0a0a0a]">
                        {entry.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-serif italic text-neutral-600">
                        {entry.place}
                      </p>
                    </div>

                    {entry.kind === "Experience" ? (
                      <>
                        <ul className="mt-4 space-y-2">
                          {entry.details.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-600"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 rounded-full bg-[#0a0a0a] shrink-0"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {entry.tech.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-neutral-200 bg-white px-3 py-1 font-mono text-[11px] text-[#0a0a0a]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </>
                    ) : (
                      <p className="mt-3 font-mono text-xs sm:text-sm text-neutral-600">
                        {entry.detail}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
