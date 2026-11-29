"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { EDUCATION, EXPERIENCE, PROFILE } from "@/lib/data";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pendulumRef = useRef<HTMLDivElement | null>(null);
  const impulseFnRef = useRef<((delta: number) => void) | null>(null);
  const [flipped, setFlipped] = useState(false);

  const primaryEducation = EDUCATION[0];
  const primaryExperience = EXPERIENCE[0];
  const cgpaPart =
    primaryEducation?.detail.split("|")[1]?.trim() ?? primaryEducation?.detail;

  // Split dense summary into scannable editorial paragraphs without altering data.ts
  const summarySentences = PROFILE.resumeSummary.split(". ");
  const summaryLead = summarySentences.slice(0, 2).join(". ") + ".";
  const summaryDetail = summarySentences.slice(2).join(". ");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const sectionEl = sectionRef.current;
    const cardEl = pendulumRef.current;
    if (!sectionEl || !cardEl) return;

    let angle = 0;
    let velocity = 0;
    let lastPointerX: number | null = null;
    let rafId = 0;

    const stiffness = 0.085;
    const damping = 0.9;

    const tick = () => {
      const accel = -stiffness * angle;
      velocity = (velocity + accel) * damping;
      angle += velocity;

      if (Math.abs(angle) < 0.01 && Math.abs(velocity) < 0.01) {
        angle = 0;
        velocity = 0;
        cardEl.style.transform = "rotate(0deg)";
        rafId = 0;
        return;
      }

      cardEl.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const startTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    impulseFnRef.current = (delta: number) => {
      velocity = Math.max(-5, Math.min(5, velocity + delta));
      startTick();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (lastPointerX === null) {
        lastPointerX = e.clientX;
        return;
      }
      const deltaX = e.clientX - lastPointerX;
      lastPointerX = e.clientX;

      // Impart gentle damped angular impulse from horizontal pointer motion
      const impulse = Math.max(-2.2, Math.min(2.2, deltaX * 0.065));
      velocity = Math.max(-5, Math.min(5, velocity + impulse));
      startTick();
    };

    const handlePointerLeave = () => {
      lastPointerX = null;
    };

    sectionEl.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    sectionEl.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      impulseFnRef.current = null;
      sectionEl.removeEventListener("pointermove", handlePointerMove);
      sectionEl.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
      cardEl.style.transform = "";
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-[#f4f2ee] py-20 sm:py-28 px-4 sm:px-8 border-b border-neutral-200"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left editorial bio column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
            01 // About
          </div>

          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0a0a0a] leading-[1.1] max-w-lg">
            Engineering clean interfaces &amp;{" "}
            <span className="font-serif italic font-normal block sm:inline">
              reliable backends.
            </span>
          </h2>

          <div className="space-y-4 max-w-xl text-[15px] sm:text-base leading-[1.7] text-neutral-700">
            <p>{summaryLead}</p>
            {summaryDetail && (
              <p className="text-neutral-600">{summaryDetail}</p>
            )}
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-5 border-t border-neutral-300/80 max-w-xl">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                Location
              </dt>
              <dd className="mt-1 text-sm sm:text-[15px] font-medium text-[#0a0a0a]">
                {PROFILE.location}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                Education
              </dt>
              <dd className="mt-1 text-sm sm:text-[15px] font-medium text-[#0a0a0a]">
                {primaryEducation?.title} ({primaryEducation?.year})
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                Recent Role
              </dt>
              <dd className="mt-1 text-sm sm:text-[15px] font-medium text-[#0a0a0a]">
                {primaryExperience?.title}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                Email
              </dt>
              <dd className="mt-1 text-sm sm:text-[15px] font-medium text-[#0a0a0a] break-all">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="underline decoration-neutral-400 underline-offset-4 hover:decoration-[#0a0a0a] transition-colors"
                >
                  {PROFILE.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Hanging ID Card */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center pt-2 pb-4">
          <div
            ref={pendulumRef}
            style={{ transformOrigin: "50% 0%" }}
            className="relative flex flex-col items-center will-change-transform"
          >
            {/* Lanyard Strap + Clip Assembly */}
            <div
              aria-hidden="true"
              className="relative flex flex-col items-center z-10"
            >
              {/* Top anchor pin */}
              <div className="h-2.5 w-2.5 rounded-full border border-neutral-400 bg-neutral-900 shadow-xs" />

              {/* Converging woven lanyard ribbon */}
              <svg
                width="108"
                height="64"
                viewBox="0 0 108 64"
                fill="none"
                className="-mt-1"
              >
                <path
                  d="M28 0 L50 56 L58 56 L80 0 L66 0 L54 40 L42 0 Z"
                  fill="#171717"
                />
                <path
                  d="M42 0 L54 40 L66 0"
                  stroke="#404040"
                  strokeWidth="1"
                />
              </svg>

              {/* Metal clasp & card slot */}
              <div className="-mt-2 flex flex-col items-center">
                <div className="h-4 w-7 rounded-sm border border-neutral-400 bg-neutral-200 flex items-center justify-center">
                  <div className="h-1.5 w-4 rounded-full bg-neutral-500" />
                </div>
                <div className="h-3 w-3 -mt-0.5 border-x border-b border-neutral-500 bg-neutral-300 rounded-b-sm" />
              </div>
            </div>

            {/* Flippable 3D Card */}
            <button
              type="button"
              onClick={() => {
                setFlipped((prev) => !prev);
                impulseFnRef.current?.(flipped ? -1.4 : 1.4);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  setFlipped(true);
                  impulseFnRef.current?.(1.4);
                } else if (e.key === "ArrowLeft" || e.key === "Escape") {
                  setFlipped(false);
                  impulseFnRef.current?.(-1.4);
                }
              }}
              aria-pressed={flipped}
              aria-label="Interactive developer ID card. Hover, tap, or press Enter to flip between front and back details."
              className="id-card-perspective id-card-flip-trigger -mt-1 w-[290px] sm:w-[320px] h-[440px] sm:h-[465px] cursor-pointer text-left focus-visible:rounded-2xl"
            >
              <div
                data-flipped={flipped ? "true" : "false"}
                className="id-card-inner relative w-full h-full"
              >
                {/* FRONT FACE */}
                <div className="id-card-face absolute inset-0 rounded-2xl border border-neutral-300 bg-white shadow-[0_22px_50px_rgba(0,0,0,0.08)] p-5 flex flex-col justify-between">
                  {/* Card lanyard punch hole */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                      ID // 2025
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-11 rounded-full border border-neutral-300 bg-neutral-100"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                      IN · TN
                    </span>
                  </div>

                  {/* Portrait photo */}
                  <div className="mt-3 relative w-full aspect-[4/4.2] rounded-xl overflow-hidden border border-neutral-200 bg-[#f4f2ee]">
                    <Image
                      src="/portrait.png"
                      alt={PROFILE.name}
                      fill
                      quality={95}
                      sizes="(max-width: 640px) 640px, 800px"
                      className="object-cover object-top scale-[1.85] origin-[50%_6%]"
                      priority
                    />
                  </div>

                  {/* Identity */}
                  <div className="mt-4">
                    <div className="text-xl font-semibold tracking-tight text-[#0a0a0a]">
                      {PROFILE.name}
                    </div>
                    <div className="font-serif italic text-base text-neutral-600">
                      {PROFILE.role}
                    </div>
                  </div>

                  {/* Footer metadata & barcode */}
                  <div className="mt-3 pt-3 border-t border-neutral-200 flex items-end justify-between gap-2">
                    <div className="font-mono text-[10px] leading-snug text-neutral-500">
                      <div>{PROFILE.location}</div>
                      <div>{primaryEducation?.year}</div>
                    </div>
                    <svg
                      aria-hidden="true"
                      width="68"
                      height="20"
                      viewBox="0 0 68 20"
                      className="shrink-0 text-[#0a0a0a]"
                    >
                      <rect x="0" y="0" width="2" height="20" fill="currentColor" />
                      <rect x="4" y="0" width="1" height="20" fill="currentColor" />
                      <rect x="7" y="0" width="3" height="20" fill="currentColor" />
                      <rect x="12" y="0" width="1" height="20" fill="currentColor" />
                      <rect x="15" y="0" width="2" height="20" fill="currentColor" />
                      <rect x="20" y="0" width="4" height="20" fill="currentColor" />
                      <rect x="26" y="0" width="1" height="20" fill="currentColor" />
                      <rect x="29" y="0" width="2" height="20" fill="currentColor" />
                      <rect x="33" y="0" width="3" height="20" fill="currentColor" />
                      <rect x="38" y="0" width="1" height="20" fill="currentColor" />
                      <rect x="42" y="0" width="2" height="20" fill="currentColor" />
                      <rect x="46" y="0" width="4" height="20" fill="currentColor" />
                      <rect x="52" y="0" width="1" height="20" fill="currentColor" />
                      <rect x="55" y="0" width="3" height="20" fill="currentColor" />
                      <rect x="60" y="0" width="2" height="20" fill="currentColor" />
                      <rect x="64" y="0" width="1" height="20" fill="currentColor" />
                      <rect x="67" y="0" width="1" height="20" fill="currentColor" />
                    </svg>
                  </div>
                </div>

                {/* BACK FACE */}
                <div className="id-card-face id-card-back absolute inset-0 rounded-2xl border border-neutral-300 bg-[#fafafa] shadow-[0_22px_50px_rgba(0,0,0,0.08)] p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                      SPEC // BACK
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-11 rounded-full border border-neutral-300 bg-white"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                      VERIFIED
                    </span>
                  </div>

                  <div className="my-auto space-y-4">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-400">
                        What I am
                      </div>
                      <div className="mt-1 text-base font-semibold tracking-tight text-[#0a0a0a]">
                        Vue.js + ASP.NET Core + SQL
                      </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-200">
                      <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-400">
                        Degree
                      </div>
                      <div className="mt-1 text-sm font-medium text-[#0a0a0a] leading-snug">
                        {primaryEducation?.title}
                      </div>
                      <div className="text-xs text-neutral-600 mt-0.5">
                        Computer Science and Design
                      </div>
                      <div className="text-[11px] text-neutral-500 mt-0.5">
                        {primaryEducation?.place}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-200 flex items-center justify-between">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-400">
                          CGPA
                        </div>
                        <div className="mt-0.5 font-mono text-sm font-semibold text-[#0a0a0a]">
                          {cgpaPart?.replace("CGPA:", "").trim()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-400">
                          Batch
                        </div>
                        <div className="mt-0.5 font-mono text-xs text-neutral-700">
                          {primaryEducation?.year}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-200">
                      <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-400">
                        Internship
                      </div>
                      <div className="mt-1 text-sm font-medium text-[#0a0a0a] leading-snug">
                        {primaryExperience?.title}
                      </div>
                      <div className="text-xs text-neutral-600 mt-0.5">
                        {primaryExperience?.place}
                      </div>
                      <div className="font-mono text-[10px] text-neutral-500 mt-1">
                        {primaryExperience?.year}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-200 flex items-center justify-between font-mono text-[10px] text-neutral-500">
                    <span>{PROFILE.phone}</span>
                    <span>TAP / HOVER ↻</span>
                  </div>
                </div>
              </div>
            </button>
          </div>

          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
            Hover or tap card to flip
          </p>
        </div>
      </div>
    </section>
  );
}
