"use client";

import { useMemo, useState } from "react";
import { EXPERIENCE, PROJECTS, SKILL_GROUPS } from "@/lib/data";
import SkillIcon from "./SkillIcon";

interface PeriodicSkill {
  number: string;
  symbol: string;
  name: string;
  family: string;
  usedIn: string[];
}

const SYMBOL_MAP: Record<string, string> = {
  C: "C",
  Java: "Jv",
  Python: "Py",
  "C#": "Cs",
  HTML: "Ht",
  CSS: "Css",
  JavaScript: "Js",
  "Vue.js": "Vu",
  PrimeVue: "Pv",
  "ASP.NET Core": "As",
  "ADO.NET": "Ad",
  "Entity Framework Core": "Ef",
  "REST API Development": "Api",
  MySQL: "My",
  "SQL Server": "Sq",
  Git: "Gt",
  GitHub: "Gh",
  Swagger: "Sw",
  Postman: "Pm",
  "Visual Studio": "Vs",
  "VS Code": "Vc",
  "IntelliJ IDEA": "Ij",
  PyCharm: "Pc",
  Eclipse: "Ec",
};

function getSkillUsage(skill: string): string[] {
  const refs: string[] = [];

  for (const project of PROJECTS) {
    const matched = project.tech.some(
      (tech) => tech.toLowerCase() === skill.toLowerCase()
    );
    if (matched) {
      refs.push(project.title);
    }
  }

  for (const exp of EXPERIENCE) {
    const matched = exp.tech.some((tech) => {
      const normalizedTech = tech.toLowerCase();
      const normalizedSkill = skill.toLowerCase();
      if (normalizedTech === normalizedSkill) return true;
      if (normalizedSkill === "vue.js" && normalizedTech.startsWith("vue")) {
        return true;
      }
      return false;
    });
    if (matched) {
      refs.push("Mocero Health Intern");
    }
  }

  return refs;
}

export default function SkillsSection() {
  const [selectedFamily, setSelectedFamily] = useState<string>("All");
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const elements = useMemo<PeriodicSkill[]>(() => {
    let index = 1;
    return SKILL_GROUPS.flatMap((group) =>
      group.skills.map((skill) => {
        const number = String(index).padStart(2, "0");
        index += 1;
        return {
          number,
          symbol: SYMBOL_MAP[skill] ?? skill.slice(0, 2),
          name: skill,
          family: group.family,
          usedIn: getSkillUsage(skill),
        };
      })
    );
  }, []);

  const families = ["All", ...SKILL_GROUPS.map((g) => g.family)];

  return (
    <section
      id="skills"
      className="bg-[#f4f2ee] py-20 sm:py-28 px-4 sm:px-8 border-b border-neutral-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              02 // Skills
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0a0a0a]">
              Periodic table of{" "}
              <span className="font-serif italic font-normal">craft.</span>
            </h2>
          </div>

          {/* Family filter bar */}
          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5"
          >
            {families.map((family) => {
              const active = selectedFamily === family;
              return (
                <button
                  key={family}
                  type="button"
                  onClick={() => setSelectedFamily(family)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0a0a0a] text-white"
                      : "border border-neutral-200 bg-[#fafafa] text-neutral-600 hover:border-neutral-400 hover:text-[#0a0a0a]"
                  }`}
                >
                  {family}
                </button>
              );
            })}
          </div>
        </div>

        {/* Periodic Table Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {elements.map((item) => {
            const dimmed =
              selectedFamily !== "All" && item.family !== selectedFamily;
            const isActive = activeSkill === item.name;

            return (
              <div
                key={item.name}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                aria-label={`${item.name} (${item.family})${
                  item.usedIn.length > 0
                    ? `. Used in: ${item.usedIn.join(", ")}`
                    : ""
                }`}
                onMouseEnter={() => setActiveSkill(item.name)}
                onMouseLeave={() =>
                  setActiveSkill((curr) => (curr === item.name ? null : curr))
                }
                onFocus={() => setActiveSkill(item.name)}
                onBlur={() =>
                  setActiveSkill((curr) => (curr === item.name ? null : curr))
                }
                onClick={() =>
                  setActiveSkill((curr) => (curr === item.name ? null : item.name))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveSkill((curr) =>
                      curr === item.name ? null : item.name
                    );
                  }
                }}
                className={`group relative min-h-[144px] sm:min-h-[154px] rounded-xl border p-3.5 flex flex-col justify-between transition-all duration-300 cursor-pointer select-none ${
                  dimmed
                    ? "border-neutral-200 bg-neutral-50/50 opacity-35"
                    : isActive
                    ? "border-[#0a0a0a] bg-white shadow-[0_14px_30px_rgba(0,0,0,0.06)] -translate-y-0.5"
                    : "border-neutral-200 bg-[#fafafa] hover:border-[#0a0a0a] hover:bg-white"
                }`}
              >
                {/* Top Row: Atomic number + Family */}
                <div className="flex items-start justify-between gap-1 font-mono text-[10px] text-neutral-400">
                  <span>{item.number}</span>
                  <span className="truncate uppercase tracking-wider text-[9px]">
                    {item.family}
                  </span>
                </div>

                {/* Middle: Symbol by default, official colored logo on hover/focus */}
                <div className="my-2 flex items-center justify-start h-10">
                  {isActive ? (
                    <div className="flex items-center gap-2.5 animate-[fadeIn_0.2s_ease-out]">
                      <SkillIcon skill={item.name} className="w-8 h-8 shrink-0" />
                    </div>
                  ) : (
                    <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0a0a0a] transition-transform duration-200 group-hover:scale-95">
                      {item.symbol}
                    </span>
                  )}
                </div>

                {/* Bottom: Skill Name & Project Reveal */}
                <div>
                  <div className="text-xs sm:text-[13px] font-medium text-[#0a0a0a] leading-tight">
                    {item.name}
                  </div>
                  <div
                    className={`mt-1 font-mono text-[10px] leading-tight transition-opacity duration-200 ${
                      isActive ? "opacity-100 text-neutral-600" : "opacity-0 h-0 overflow-hidden"
                    }`}
                  >
                    {item.usedIn.length > 0
                      ? `Used in: ${item.usedIn.join(", ")}`
                      : `Stack: ${item.family}`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 font-mono text-[11px] text-neutral-400">
          Hover, focus, or tap any element to reveal its logo and project usage.
        </p>
      </div>
    </section>
  );
}
