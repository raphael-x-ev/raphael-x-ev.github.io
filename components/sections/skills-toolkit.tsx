"use client";

import { useRef, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import { SectionHeading } from "@/components/ui/section-heading";
import {
  skillCategories,
  skillCategoryLabels,
  skills,
  type SkillCategory,
} from "@/data/skills";

type TabKey = "all" | SkillCategory;

const TABS: TabKey[] = ["all", ...skillCategories];

const COLLAPSED_COUNT = 8;

const TAB_LABELS: Record<TabKey, string> = {
  all: "All",
  ...skillCategoryLabels,
};

function countForTab(tab: TabKey) {
  if (tab === "all") return skills.length;
  return skills.filter((skill) => skill.category === tab).length;
}

export function SkillsToolkit() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [showAll, setShowAll] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleSkills =
    activeTab === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeTab);
  const canToggleAll =
    activeTab === "all" && visibleSkills.length > COLLAPSED_COUNT;
  const displayedSkills =
    canToggleAll && !showAll
      ? visibleSkills.slice(0, COLLAPSED_COUNT)
      : visibleSkills;

  function selectTab(tab: TabKey) {
    if (tab === activeTab) return;
    setActiveTab(tab);
    setShowAll(false);
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % TABS.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + TABS.length) % TABS.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = TABS.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectTab(TABS[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section className="flex flex-col gap-5 pb-12 sm:pb-16">
      <div className="flex flex-col gap-5 border-b border-white/10 pb-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="shrink-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aqua">
            02 / Toolkit
          </p>
          <SectionHeading className="mt-3">Skills &amp; Tools</SectionHeading>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-mist lg:pb-1.5">
          The stack I build with day to day — from React interfaces to the
          backend, AI-assisted workflow, and tooling behind them. Filter by
          category to explore.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="no-scrollbar flex w-full items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-white/[0.025] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:w-fit sm:flex-wrap sm:overflow-visible"
          >
            {TABS.map((tab, index) => {
              const isSelected = activeTab === tab;

              return (
                <button
                  key={tab}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`skills-tab-${tab}`}
                  aria-selected={isSelected}
                  aria-controls="skills-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectTab(tab)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] transition-all duration-300 active:scale-95 sm:px-3.5 sm:py-2 sm:text-[10px] sm:tracking-[0.16em] ${
                    isSelected
                      ? "bg-aqua text-void shadow-[0_0_22px_rgba(140,234,239,0.28)]"
                      : "text-mist hover:bg-white/[0.06] hover:text-cream"
                  }`}
                >
                  <span>{TAB_LABELS[tab]}</span>
                  <span
                    className={
                      isSelected ? "text-void/55" : "text-mist/50"
                    }
                  >
                    {countForTab(tab)}
                  </span>
                </button>
              );
            })}
          </div>

          <p
            className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist/70"
            aria-live="polite"
          >
            Showing <span className="text-aqua">{displayedSkills.length}</span>{" "}
            of {skills.length}
          </p>
        </div>

        <div
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`skills-tab-${activeTab}`}
          tabIndex={0}
          className="rounded-2xl focus-visible:outline-offset-4"
        >
          <ul
            key={activeTab}
            id="skills-grid"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4"
          >
            {displayedSkills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <li
                  key={skill.name}
                  style={{ animationDelay: `${Math.min(index, 8) * 22}ms` }}
                  className="skills-enter group relative flex flex-col items-center gap-2 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua/30 hover:bg-white/[0.04] sm:flex-row sm:gap-3.5 sm:p-4 sm:text-left"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-ultramarine/15 blur-2xl transition-colors duration-500 group-hover:bg-aqua/10"
                  />
                  <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-noctilucent-950/70 transition-all duration-300 group-hover:border-aqua/35 group-hover:shadow-[0_0_20px_rgba(140,234,239,0.16)] sm:h-11 sm:w-11 sm:rounded-xl">
                    <Icon
                      className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 sm:h-5 sm:w-5"
                      style={{ color: skill.color }}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="relative min-w-0">
                    <span className="block text-xs font-semibold leading-snug text-cream sm:text-sm">
                      {skill.name}
                    </span>
                    <span className="mt-0.5 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-mist/70 sm:block">
                      {skillCategoryLabels[skill.category]}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          {canToggleAll && (
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((expanded) => !expanded)}
                aria-expanded={showAll}
                aria-controls="skills-grid"
                className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-cream transition-all duration-300 hover:border-aqua/35 hover:bg-aqua/10 hover:text-aqua active:scale-[0.98] sm:w-auto"
              >
                <span>
                  {showAll ? "Show less" : `Show all ${visibleSkills.length}`}
                </span>
                <LuChevronDown
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    showAll ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
