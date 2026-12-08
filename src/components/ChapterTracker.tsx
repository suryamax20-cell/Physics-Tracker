import React, { useState } from 'react';
import { Check, ChevronDown, Pencil } from 'lucide-react';
import type { SubjectDef } from '../data/syllabus';
import {
  getChapterDisplayName,
  getSubtopicDisplayName,
  type TrackerMetrics,
  type TrackerState,
} from '../lib/tracker';

interface ChapterTrackerProps {
  syllabus: SubjectDef[];
  state: TrackerState;
  metrics: TrackerMetrics;
  onToggleSubtopic: (subtopicId: string, checked: boolean) => void;
  onEditChapter: (chapterId: string, currentName: string) => void;
  onEditSubtopic: (subtopicId: string, currentName: string) => void;
}

export const ChapterTracker: React.FC<ChapterTrackerProps> = ({
  syllabus,
  state,
  metrics,
  onToggleSubtopic,
  onEditChapter,
  onEditSubtopic,
}) => {
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({
    ch1: true,
  });

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  return (
    <section id="study" aria-labelledby="heading-chapter-tracker" className="scroll-mt-24 pt-10 sm:pt-12">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#a898eb]">Stage 1 · Learn</p>
          <h2 id="heading-chapter-tracker" className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
            Chapter Tracker
          </h2>
          <p className="mt-1 text-sm text-[#989db5]">
            Complete a subtopic to earn XP and add it automatically to your Revision Queue.
          </p>
        </div>
        <div className="font-mono text-xs tabular-nums text-[#c4b7f8]">
          {metrics.completedSubtopics} / {metrics.totalSubtopics} completed
        </div>
      </div>

      <div className="space-y-4">
        {syllabus.map((subject, sIdx) => {
          const subjectMetric = metrics.subjects[sIdx];
          return (
            <div
              key={subject.id}
              className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10121c]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.02] px-4 py-3.5 sm:px-5">
                <h3 className="text-sm font-semibold text-[#e6e8f2]">{subject.name}</h3>
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#212536]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#8b6eff] to-[#52b7ff] transition-all duration-300"
                      style={{ width: `${subjectMetric?.percent ?? 0}%` }}
                    />
                  </div>
                  <span className="min-w-[3rem] text-right font-mono text-xs tabular-nums text-[#989db5]">
                    {subjectMetric?.completed ?? 0}/{subjectMetric?.total ?? 0}
                  </span>
                </div>
              </div>

              <div className="divide-y divide-white/[0.06]">
                {subject.chapters.map((chapter, cIdx) => {
                  const chMetric = subjectMetric?.chapters[cIdx];
                  const isOpen = Boolean(expandedChapters[chapter.id]);
                  const chapterName = getChapterDisplayName(chapter, state);
                  const completed = chMetric?.completed ?? 0;
                  const total = chMetric?.total ?? chapter.subtopics.length;
                  const percent = chMetric?.percent ?? 0;
                  const isCompleted = chMetric?.isCompleted ?? false;

                  return (
                    <div key={chapter.id} data-testid={`chapter-${chapter.id}`}>
                      <div className="flex items-center gap-1 px-2 py-1 sm:px-3">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`chapter-panel-${chapter.id}`}
                          onClick={() => toggleChapter(chapter.id)}
                          className="flex min-h-[56px] flex-1 cursor-pointer items-center justify-between gap-3 rounded-xl px-2 py-2.5 text-left transition-colors duration-150 hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9a7bff]"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                              <span className="text-sm font-semibold text-[#eff1f8]">
                                {chapterName}
                              </span>
                              <span className="text-xs text-[#69708a]" aria-hidden="true">
                                ·
                              </span>
                              <span
                                className={`text-xs font-medium ${
                                  isCompleted
                                    ? 'text-[#6dd7b0]'
                                    : completed > 0
                                      ? 'text-[#a898eb]'
                                      : 'text-[#878da6]'
                                }`}
                              >
                                {isCompleted ? 'Completed' : completed > 0 ? 'In progress' : 'Not started'}
                              </span>
                            </div>

                            <div className="mt-2 flex items-center gap-3">
                              <div className="h-1.5 max-w-[180px] flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                                <div
                                  className={`h-full rounded-full transition-all duration-300 ${
                                    isCompleted
                                      ? 'bg-[#6dd7b0]'
                                      : 'bg-gradient-to-r from-[#8b6eff] to-[#52b7ff]'
                                  }`}
                                  style={{ width: `${percent}%` }}
                                />
                              </div>
                              <span className="font-mono text-xs tabular-nums text-[#989db5]">
                                {completed} / {total}
                              </span>
                            </div>
                          </div>

                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#888ea8] transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#c4b5fd]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => onEditChapter(chapter.id, chapterName)}
                          aria-label={`Edit chapter ${chapterName}`}
                          title="Edit chapter name"
                          className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#878da6] transition-colors duration-150 hover:bg-[#9a7bff]/10 hover:text-[#d5c8ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7bff]"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      {isOpen && (
                        <div
                          id={`chapter-panel-${chapter.id}`}
                          className="border-t border-white/[0.05] bg-[#0c0e16]/70 px-3 py-1.5 sm:px-5"
                        >
                          <ul className="divide-y divide-white/[0.05]">
                            {chapter.subtopics.map((subtopic) => {
                              const status = state.subtopics[subtopic.id];
                              const checked = Boolean(status?.studied);
                              const rewarded = Boolean(status?.rewarded);
                              const subtopicName = getSubtopicDisplayName(subtopic, state);

                              return (
                                <li
                                  key={subtopic.id}
                                  className="flex items-center justify-between gap-2 py-1"
                                >
                                  <label className="flex min-h-[44px] flex-1 cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 transition-colors duration-150 hover:bg-white/[0.025]">
                                    <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
                                      <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={(e) => onToggleSubtopic(subtopic.id, e.target.checked)}
                                        className="peer absolute inset-0 z-10 m-0 h-5 w-5 cursor-pointer opacity-0"
                                      />
                                      <span
                                        aria-hidden="true"
                                        className={`pointer-events-none flex h-5 w-5 items-center justify-center rounded-md border transition-all duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#52b7ff] ${
                                          checked
                                            ? 'border-[#9a7bff] bg-gradient-to-br from-[#9a7bff] to-[#52b7ff] text-white shadow-[0_0_12px_rgba(154,123,255,0.35)]'
                                            : 'border-[#4f556e] bg-[#141724] hover:border-[#858ca8]'
                                        }`}
                                      >
                                        {checked && <Check className="h-3.5 w-3.5 stroke-[2.75]" />}
                                      </span>
                                    </span>

                                    <span
                                      className={`flex-1 text-sm leading-snug transition-colors ${
                                        checked ? 'text-[#878ea8] line-through decoration-[#9a7bff]/60' : 'text-[#d8dceb]'
                                      }`}
                                    >
                                      {subtopicName}
                                    </span>

                                    <span className="hidden shrink-0 font-mono text-xs tabular-nums text-[#c4a66f] sm:inline">
                                      {rewarded ? 'Claimed' : '+10 XP'}
                                    </span>
                                  </label>

                                  <button
                                    type="button"
                                    onClick={() => onEditSubtopic(subtopic.id, subtopicName)}
                                    aria-label={`Edit subtopic ${subtopicName}`}
                                    title="Edit subtopic name"
                                    className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#7c829b] transition-colors duration-150 hover:bg-[#9a7bff]/10 hover:text-[#d5c8ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7bff]"
                                  >
                                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
