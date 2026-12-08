import React from 'react';
import { Award, Check, Undo2 } from 'lucide-react';
import type { TrackerMetrics } from '../lib/tracker';

interface FinalRevisionProps {
  metrics: TrackerMetrics;
  onToggleFinal: (subtopicId: string, checked: boolean) => void;
  onReturnToQueue: (subtopicId: string) => void;
}

export const FinalRevision: React.FC<FinalRevisionProps> = ({
  metrics,
  onToggleFinal,
  onReturnToQueue,
}) => {
  return (
    <section id="final" aria-labelledby="heading-final-revision" className="scroll-mt-24 pt-10 pb-8 sm:pt-12">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#e7bd70]">Stage 3 · Master</p>
          <h2 id="heading-final-revision" className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
            Final Revision
          </h2>
          <p className="mt-1 text-sm text-[#989db5]">
            Topics studied and revised once, organized by subject and chapter for your final pass.
          </p>
        </div>
        <div data-testid="final-revision-count" className="font-mono text-xs tabular-nums text-[#f0cf8c]">
          {metrics.finalTotal} {metrics.finalTotal === 1 ? 'topic' : 'topics'}
        </div>
      </div>

      {/* Summary Bar */}
      <div className="mb-4 rounded-2xl border border-white/[0.09] bg-[#10121c] p-4 sm:p-5">
        <dl className="grid grid-cols-3 divide-x divide-white/[0.08]">
          <div className="pr-3 sm:pr-4">
            <dt className="text-xs text-[#989db5]">Total Topics</dt>
            <dd
              data-testid="final-total"
              className="mt-1 font-mono text-lg font-bold tabular-nums text-white sm:text-xl"
            >
              {metrics.finalTotal}
            </dd>
          </div>
          <div className="px-3 sm:px-4">
            <dt className="text-xs text-[#989db5]">Completed</dt>
            <dd
              data-testid="final-completed"
              className="mt-1 font-mono text-lg font-bold tabular-nums text-[#6dd7b0] sm:text-xl"
            >
              {metrics.finalCompleted}
            </dd>
          </div>
          <div className="pl-3 sm:pl-4">
            <dt className="text-xs text-[#989db5]">Remaining</dt>
            <dd
              data-testid="final-remaining"
              className="mt-1 font-mono text-lg font-bold tabular-nums text-[#f0cf8c] sm:text-xl"
            >
              {metrics.finalRemaining}
            </dd>
          </div>
        </dl>

        <div className="mt-4 border-t border-white/[0.07] pt-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-[#989db5]">Final revision progress</span>
            <span className="font-mono font-semibold tabular-nums text-[#f0cf8c]">
              {metrics.finalPercent}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Final revision completion"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={metrics.finalPercent}
            className="h-2 w-full overflow-hidden rounded-full bg-[#202436]"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#c79948] to-[#f4d799] shadow-[0_0_12px_rgba(231,189,112,0.3)] transition-all duration-300 ease-out"
              style={{ width: `${metrics.finalPercent}%` }}
            />
          </div>
        </div>
      </div>

      {metrics.finalTotal === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#10121c]/60 px-6 py-10 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#e7bd70]">
            <Award className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-[#e2e4f0]">No topics in final revision yet</p>
          <p className="mx-auto mt-1 max-w-sm text-xs text-[#9196ae]">
            Complete a first revision in the Revision Queue to move topics here.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {metrics.finalGroups.map((subject) => (
            <div
              key={subject.id}
              className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10121c]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.02] px-4 py-3 sm:px-5">
                <h3 className="text-sm font-semibold text-[#e6e8f2]">{subject.name}</h3>
                <span className="font-mono text-xs tabular-nums text-[#989db5]">
                  {subject.count} {subject.count === 1 ? 'topic' : 'topics'}
                </span>
              </div>

              <div className="divide-y divide-white/[0.06]">
                {subject.chapters.map((chapter) => (
                  <div key={chapter.id} className="px-4 py-2.5 sm:px-5">
                    <h4 className="mb-1 text-xs font-semibold text-[#a5abbe]">{chapter.name}</h4>
                    <ul className="divide-y divide-white/[0.04]">
                      {chapter.items.map((item) => {
                        const isDone = item.status.final;
                        return (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-2 py-1"
                          >
                            <label className="flex min-h-[44px] flex-1 cursor-pointer items-center gap-3 rounded-lg px-1.5 py-1.5 transition-colors hover:bg-white/[0.025]">
                              <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
                                <input
                                  type="checkbox"
                                  checked={isDone}
                                  onChange={(e) => onToggleFinal(item.id, e.target.checked)}
                                  aria-label={`Mark final revision complete for ${item.name}`}
                                  className="peer absolute inset-0 z-10 m-0 h-5 w-5 cursor-pointer opacity-0"
                                />
                                <span
                                  aria-hidden="true"
                                  className={`pointer-events-none flex h-5 w-5 items-center justify-center rounded-md border transition-all duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#e7bd70] ${
                                    isDone
                                      ? 'border-[#e7bd70] bg-gradient-to-br from-[#d9a852] to-[#f4d799] text-[#15120a] shadow-[0_0_12px_rgba(231,189,112,0.35)]'
                                      : 'border-[#4f556e] bg-[#141724] hover:border-[#e7bd70]/70'
                                  }`}
                                >
                                  {isDone && <Check className="h-3.5 w-3.5 stroke-[2.75]" />}
                                </span>
                              </span>

                              <span
                                className={`flex-1 text-sm ${
                                  isDone
                                    ? 'text-[#878ea8] line-through decoration-[#e7bd70]/60'
                                    : 'text-[#e3e5f2]'
                                }`}
                              >
                                {item.name}
                              </span>
                            </label>

                            <button
                              type="button"
                              onClick={() => onReturnToQueue(item.id)}
                              aria-label={`Move ${item.name} back to Revision Queue`}
                              title="Move back to Revision Queue"
                              className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#7c829b] transition-colors hover:bg-white/[0.05] hover:text-[#8fd1ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7bff]"
                            >
                              <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
