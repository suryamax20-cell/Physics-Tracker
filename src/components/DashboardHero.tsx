import React from 'react';
import { Crown } from 'lucide-react';
import type { TrackerMetrics } from '../lib/tracker';

interface DashboardHeroProps {
  metrics: TrackerMetrics;
  xpAnimKey: number;
  levelAnimKey: number;
}

export const DashboardHero: React.FC<DashboardHeroProps> = ({
  metrics,
  xpAnimKey,
  levelAnimKey,
}) => {
  return (
    <section id="dashboard" aria-label="Main dashboard" className="scroll-mt-24 pt-6 sm:pt-8">
      <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
        {/* Overall Syllabus Mastery Card */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#11131d] p-5 sm:p-7 lg:col-span-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#9a7bff]/10 blur-3xl"
          />

          <div>
            <p className="text-xs font-medium tracking-wide text-[#a898eb]">
              Syllabus Mastery Overview
            </p>
            <div className="mt-2 flex items-baseline justify-between gap-4">
              <h1 className="max-w-xl text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Track chapters, build momentum.
              </h1>
              <span
                data-testid="overall-percent"
                className="shrink-0 font-mono text-3xl font-bold tabular-nums tracking-tight text-[#d8ccff] sm:text-4xl"
              >
                {metrics.overallPercent}%
              </span>
            </div>

            <div className="mt-5">
              <div
                role="progressbar"
                aria-label="Overall syllabus completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={metrics.overallPercent}
                className="h-3 w-full overflow-hidden rounded-full bg-[#1e2233]"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8b6eff] to-[#52b7ff] shadow-[0_0_16px_rgba(139,110,255,0.45)] transition-all duration-300 ease-out"
                  style={{ width: `${metrics.overallPercent}%` }}
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#989db5]">
                <span className="tabular-nums">
                  <strong className="font-semibold text-[#e6e8f2]">
                    {metrics.completedSubtopics}
                  </strong>{' '}
                  of {metrics.totalSubtopics} subtopics completed
                </span>
                <span className="tabular-nums">{metrics.remainingSubtopics} remaining</span>
              </div>
            </div>
          </div>

          {/* Flat divided summary metrics (no nested card boxes) */}
          <dl className="mt-6 grid grid-cols-3 divide-x divide-white/[0.08] border-t border-white/[0.08] pt-5">
            <div className="pr-3 sm:pr-5">
              <dt className="text-xs text-[#989db5]">Completed Subtopics</dt>
              <dd
                data-testid="completed-subtopics"
                className="mt-1 font-mono text-xl font-bold tabular-nums text-white sm:text-2xl"
              >
                {metrics.completedSubtopics}
              </dd>
            </div>
            <div className="px-3 sm:px-5">
              <dt className="text-xs text-[#989db5]">Total XP Earned</dt>
              <dd
                key={`xp-${xpAnimKey}`}
                data-testid="total-xp"
                className={`mt-1 inline-block font-mono text-xl font-bold tabular-nums text-[#72c6ff] sm:text-2xl ${
                  xpAnimKey > 0 ? 'animate-xp-pulse' : ''
                }`}
              >
                {metrics.xp}
              </dd>
            </div>
            <div className="pl-3 sm:pl-5">
              <dt className="text-xs text-[#989db5]">Current Level</dt>
              <dd
                key={`lvl-stat-${levelAnimKey}`}
                data-testid="current-level"
                className={`mt-1 inline-block font-mono text-xl font-bold tabular-nums text-[#e7bd70] sm:text-2xl ${
                  levelAnimKey > 0 ? 'animate-level-glow' : ''
                }`}
              >
                {metrics.level}
              </dd>
            </div>
          </dl>
        </div>

        {/* Level & Rank Progress Card */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e7bd70]/20 bg-gradient-to-br from-[#191628] via-[#131521] to-[#10121c] p-5 sm:p-7 lg:col-span-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-12 h-40 w-40 rounded-full border border-[#e7bd70]/15"
          />

          <div className="flex items-center justify-between">
            <span className="text-xs font-medium tracking-wide text-[#cbbef6]">
              Scholar Rank
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e7bd70]/25 bg-[#e7bd70]/10 text-[#e7bd70]">
              <Crown className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <div
            key={`lvl-hero-${levelAnimKey}`}
            className={`my-4 ${levelAnimKey > 0 ? 'animate-level-glow' : ''}`}
          >
            <div className="font-mono text-4xl font-extrabold tabular-nums tracking-tight text-[#f6deb0] sm:text-5xl">
              Lv. {String(metrics.level).padStart(2, '0')}
            </div>
            <p className="mt-1 text-sm font-medium text-[#d1cde2]">{metrics.rankTitle}</p>
          </div>

          <div>
            <div
              role="progressbar"
              aria-label="Level XP progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={metrics.levelPercent}
              className="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#c79948] to-[#f4d799] shadow-[0_0_12px_rgba(231,189,112,0.35)] transition-all duration-300 ease-out"
                style={{ width: `${metrics.levelPercent}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-xs tabular-nums text-[#aba7be]">
              <span>{metrics.levelXp} / 100 XP</span>
              <span>{metrics.xpToNextLevel} XP to next</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
