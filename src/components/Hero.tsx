"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";

// Crop region from 1280x720 source video to frame the full-body character cleanly
const CROP_X = 400;
const CROP_Y = 0;
const CROP_W = 480;
const CROP_H = 720;

/**
 * Removes the embedded cream/beige studio backdrop from each video frame via a
 * border-seeded flood fill + interior-pocket pass, outputting true alpha
 * transparency while preserving hair, face, ears, clothing, and sneakers.
 */
function keyCreamBackground(
  ctx: CanvasRenderingContext2D,
  visited: Uint8Array,
  isBg: Uint8Array,
  queue: Int32Array
) {
  const img = ctx.getImageData(0, 0, CROP_W, CROP_H);
  const d = img.data;

  visited.fill(0);
  isBg.fill(0);

  let head = 0;
  let tail = 0;

  const push = (idx: number) => {
    if (!visited[idx]) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < CROP_W; x++) {
    push(x);
    push((CROP_H - 1) * CROP_W + x);
  }
  for (let y = 0; y < CROP_H; y++) {
    push(y * CROP_W);
    push(y * CROP_W + (CROP_W - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const y = (idx / CROP_W) | 0;
    const p = idx * 4;
    const r = d[p];
    const g = d[p + 1];
    const b = d[p + 2];

    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    if (luma < 175) continue;

    const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
    const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
    const sat = maxC - minC;
    const warm = r - b;

    const isBackdrop =
      y > 590
        ? warm >= 5 && sat <= 48 && r >= g - 2
        : warm >= 3 && sat <= 55 && r >= g - 3;

    if (!isBackdrop) continue;

    isBg[idx] = 1;
    const x = idx - y * CROP_W;
    if (x > 0) push(idx - 1);
    if (x < CROP_W - 1) push(idx + 1);
    if (y > 0) push(idx - CROP_W);
    if (y < CROP_H - 1) push(idx + CROP_W);
  }

  // Clear enclosed cream pockets (e.g. inside bent arm or between legs)
  for (let y = 1; y < 610; y++) {
    const rowOffset = y * CROP_W;
    for (let x = 1; x < CROP_W - 1; x++) {
      const idx = rowOffset + x;
      if (isBg[idx]) continue;
      const p = idx * 4;
      const r = d[p];
      const g = d[p + 1];
      const b = d[p + 2];
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
      const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
      if (luma > 212 && r - b >= 6 && maxC - minC <= 45 && r >= g - 1) {
        isBg[idx] = 1;
      }
    }
  }

  for (let y = 1; y < CROP_H - 1; y++) {
    const rowOffset = y * CROP_W;
    for (let x = 1; x < CROP_W - 1; x++) {
      const idx = rowOffset + x;
      if (isBg[idx]) {
        d[idx * 4 + 3] = 0;
      } else {
        const bgNeighbors =
          isBg[idx - 1] +
          isBg[idx + 1] +
          isBg[idx - CROP_W] +
          isBg[idx + CROP_W];
        if (bgNeighbors > 0) {
          d[idx * 4 + 3] = Math.round(255 * (1 - bgNeighbors * 0.18));
        }
      }
    }
  }

  for (let x = 0; x < CROP_W; x++) {
    d[x * 4 + 3] = 0;
    d[((CROP_H - 1) * CROP_W + x) * 4 + 3] = 0;
  }
  for (let y = 0; y < CROP_H; y++) {
    d[y * CROP_W * 4 + 3] = 0;
    d[(y * CROP_W + CROP_W - 1) * 4 + 3] = 0;
  }

  ctx.putImageData(img, 0, 0);
}

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [frameReady, setFrameReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const introLead =
    PROFILE.resumeSummary.split(". ").slice(0, 1).join(". ") + ".";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches && videoRef.current) {
        videoRef.current.pause();
        videoRef.current.muted = true;
        setIsPlaying(false);
        setIsMuted(true);
      }
    };

    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || reducedMotion) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const n = CROP_W * CROP_H;
    const visited = new Uint8Array(n);
    const isBg = new Uint8Array(n);
    const queue = new Int32Array(n);

    let rafId = 0;
    let lastTime = -1;
    let active = true;

    const processFrame = () => {
      if (!active) return;

      if (video.readyState >= 2 && video.currentTime !== lastTime) {
        lastTime = video.currentTime;
        ctx.drawImage(
          video,
          CROP_X,
          CROP_Y,
          CROP_W,
          CROP_H,
          0,
          0,
          CROP_W,
          CROP_H
        );
        keyCreamBackground(ctx, visited, isBg, queue);
        setFrameReady((prev) => (prev ? prev : true));
      }

      if (!video.paused && !video.ended) {
        rafId = window.requestAnimationFrame(processFrame);
      }
    };

    const handleLoadedData = () => {
      processFrame();
    };

    const handlePlay = () => {
      setIsPlaying(true);
      if (!rafId) {
        rafId = window.requestAnimationFrame(processFrame);
      }
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleVolumeChange = () => {
      setIsMuted(video.muted);
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("volumechange", handleVolumeChange);

    if (video.readyState >= 2) {
      processFrame();
    }
    if (!video.paused) {
      rafId = window.requestAnimationFrame(processFrame);
    }

    return () => {
      active = false;
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("volumechange", handleVolumeChange);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted) {
      video.volume = 1;
      if (video.paused) {
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.volume = 1;
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#f4f2ee] pt-20 pb-6 sm:pt-24 sm:pb-10 px-4 sm:px-8 overflow-x-clip border-b border-neutral-200"
    >
      {/* Top editorial metadata bar */}
      <div className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-neutral-500">
        <span>00 // Intro</span>
        <span>{PROFILE.location}</span>
      </div>

      {/* Main 2-column Hero layout */}
      <div className="max-w-6xl w-full mx-auto my-auto py-6 lg:py-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* LEFT SIDE: Vertically centered intro text, heading, CTAs */}
        <div className="lg:col-span-6 relative z-20 flex flex-col items-start justify-center text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-300/80 bg-white/70 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-600">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#0a0a0a]"
            />
            <span>{PROFILE.name}</span>
          </div>

          <h1 className="mt-5 text-[2.75rem] sm:text-6xl xl:text-[4.75rem] font-semibold tracking-[-0.035em] text-[#0a0a0a] leading-[1.01]">
            Full-Stack{" "}
            <span className="font-serif italic font-normal block sm:inline">
              Developer.
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-neutral-600 max-w-xl">
            {introLead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-3.5">
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full bg-[#0a0a0a] text-white px-6 py-3 text-sm font-medium tracking-tight hover:bg-neutral-800 transition-colors"
            >
              Explore work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white/80 text-[#0a0a0a] px-6 py-3 text-sm font-medium tracking-tight hover:border-[#0a0a0a] hover:bg-white transition-colors"
            >
              Let&apos;s talk
            </a>
            <a
              href={PROFILE.resumePath}
              download="Sathishkumar_S_Resume.pdf"
              className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white/60 text-[#0a0a0a] px-6 py-3 text-sm font-mono tracking-tight hover:border-[#0a0a0a] hover:bg-white transition-colors"
            >
              Résumé ↓
            </a>
          </div>
        </div>

        {/* RIGHT SIDE: Independent S (left) + K (right) muted rose letters + ~75% height transparent character */}
        <div className="lg:col-span-6 relative flex items-end justify-center lg:justify-end lg:pr-2 h-[460px] sm:h-[580px] lg:h-[75svh] lg:min-h-[540px] lg:max-h-[760px] overflow-hidden">
          {/* Independent S (left) and K (right) muted rose outlined typography behind character */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 pointer-events-none select-none flex items-center justify-between px-1 sm:px-6 lg:px-2"
          >
            <span className="hero-ghost-word font-sans font-extrabold uppercase leading-none text-[11.5rem] sm:text-[15.5rem] lg:text-[14.5rem] xl:text-[17.5rem]">
              S
            </span>
            <span className="hero-ghost-word font-sans font-extrabold uppercase leading-none text-[11.5rem] sm:text-[15.5rem] lg:text-[14.5rem] xl:text-[17.5rem]">
              K
            </span>
          </div>

          {/* Character stage */}
          <div className="relative z-10 h-full w-full flex items-end justify-center lg:justify-end lg:pr-6">
            {/* Hidden source video for real-time alpha-matted canvas & audio playback */}
            {!reducedMotion && (
              <video
                ref={videoRef}
                src="/intro.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                className="absolute w-px h-px opacity-0 pointer-events-none"
              />
            )}

            {/* Reduced-motion / initial-frame fallback */}
            {(!frameReady || reducedMotion) && (
              <div className="relative h-full aspect-[2/3] max-w-full overflow-hidden flex items-end justify-center">
                <Image
                  src="/portrait.png"
                  alt={`${PROFILE.name} — ${PROFILE.role}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover object-top"
                  style={{ mixBlendMode: "multiply" }}
                />
              </div>
            )}

            {/* Live transparent-background character canvas with subtle breathing float */}
            {!reducedMotion && (
              <div
                className={`hero-float relative h-full flex items-end justify-center transition-opacity duration-300 ${
                  frameReady
                    ? "opacity-100"
                    : "opacity-0 absolute inset-0 pointer-events-none"
                }`}
              >
                <canvas
                  ref={canvasRef}
                  width={CROP_W}
                  height={CROP_H}
                  role="img"
                  aria-label={`${PROFILE.name} 3D character introduction`}
                  className="h-full w-auto max-w-full object-contain"
                />
              </div>
            )}

            {/* Playback & audio controls */}
            {!reducedMotion && (
              <div
                role="group"
                aria-label="Introduction video and audio controls"
                className="absolute bottom-3 right-2 sm:bottom-4 sm:right-3 z-20 flex flex-wrap items-center justify-end gap-1.5"
              >
                <button
                  type="button"
                  onClick={handleToggleSound}
                  aria-pressed={!isMuted}
                  aria-label={
                    isMuted
                      ? "Turn introduction sound on"
                      : "Turn introduction sound off"
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-wider transition-colors cursor-pointer shadow-xs backdrop-blur-sm ${
                    isMuted
                      ? "border-neutral-300 bg-white/90 text-[#0a0a0a] hover:border-[#0a0a0a]"
                      : "border-[#0a0a0a] bg-[#0a0a0a] text-white hover:bg-neutral-800"
                  }`}
                >
                  <span aria-hidden="true" className="text-[11px] leading-none">
                    {isMuted ? "🔇" : "🔊"}
                  </span>
                  <span>{isMuted ? "SOUND OFF" : "SOUND ON"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-pressed={!isPlaying}
                  aria-label={
                    isPlaying
                      ? "Pause introduction video"
                      : "Play introduction video"
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white/90 backdrop-blur-sm px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#0a0a0a] hover:border-[#0a0a0a] transition-colors cursor-pointer shadow-xs"
                >
                  <span aria-hidden="true" className="text-[10px] leading-none">
                    {isPlaying ? "❚❚" : "▶"}
                  </span>
                  <span>{isPlaying ? "PAUSE" : "PLAY"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Replay introduction from start"
                  className="inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-white/90 backdrop-blur-sm px-2.5 py-1.5 font-mono text-[11px] tracking-wider text-[#0a0a0a] hover:border-[#0a0a0a] transition-colors cursor-pointer shadow-xs"
                >
                  <span aria-hidden="true" className="text-[11px] leading-none">
                    ↺
                  </span>
                  <span className="sr-only sm:not-sr-only">REPLAY</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom quiet scroll cue */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
        <span>{PROFILE.role}</span>
        <a href="#about" className="hover:text-[#0a0a0a] transition-colors">
          Scroll ↓
        </a>
      </div>
    </section>
  );
}
