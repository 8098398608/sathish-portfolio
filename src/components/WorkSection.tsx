"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/data";

export default function WorkSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="work"
      className="bg-[#f4f2ee] py-20 sm:py-28 px-4 sm:px-8 border-b border-neutral-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              {"03 // Work"}
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0a0a0a]">
              Selected{" "}
              <span className="font-serif italic font-normal">projects.</span>
            </h2>
          </div>

          <p className="font-mono text-xs text-neutral-500">
            Hover or focus a panel to expand
          </p>
        </div>

        {/* Accordion Gallery */}
        <div className="flex flex-col md:flex-row gap-3 sm:gap-4 md:h-[500px]">
          {PROJECTS.map((project, idx) => {
            const isExpanded = activeIndex === idx;
            const hasGithub = project.github.trim().length > 0;

            return (
              <article
                key={project.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-2xl border overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between ${
                  isExpanded
                    ? "md:flex-[8] border-[#0a0a0a] bg-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
                    : "md:flex-[1] md:min-w-[92px] border-neutral-200 bg-[#fafafa] p-5 hover:border-neutral-400 cursor-pointer"
                }`}
              >
                {isExpanded ? (
                  <>
                    {/* Expanded Header */}
                    <div className="flex items-center justify-between gap-4 border-b border-neutral-200 pb-4">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">
                        {`${project.index} // ${project.kicker}`}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                        Expanded
                      </span>
                    </div>

                    {/* Expanded Content */}
                    <div className="my-6 space-y-5">
                      <h3 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0a0a0a]">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base leading-relaxed text-neutral-600 max-w-2xl">
                        {project.description}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0a0a0a] shrink-0"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Expanded Footer: Tech chips + GitHub button */}
                    <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-neutral-200 bg-[#fafafa] px-3 py-1 font-mono text-[11px] text-[#0a0a0a]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {hasGithub ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0a0a0a] text-white px-5 py-2.5 text-xs sm:text-sm font-medium hover:bg-neutral-800 transition-colors shrink-0"
                        >
                          <span>View on GitHub</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          title="GitHub repository link will be added soon"
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 text-neutral-500 px-5 py-2.5 text-xs sm:text-sm font-medium cursor-not-allowed shrink-0"
                        >
                          <span>View on GitHub</span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                            (Soon)
                          </span>
                        </button>
                      )}
                    </div>
                  </>
                ) : (
                  /* Folded Spine View */
                  <button
                    type="button"
                    aria-expanded={false}
                    aria-label={`Expand ${project.title} project details`}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className="w-full h-full flex md:flex-col items-center justify-between gap-3 cursor-pointer text-left"
                  >
                    <span className="font-mono text-xs text-neutral-500">
                      {project.index}
                    </span>

                    <span className="md:[writing-mode:vertical-rl] md:rotate-180 text-base sm:text-lg font-medium tracking-tight text-[#0a0a0a] whitespace-nowrap">
                      {project.title}
                    </span>

                    <span className="font-mono text-[11px] text-neutral-400 whitespace-nowrap">
                      {project.kicker}
                    </span>
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
