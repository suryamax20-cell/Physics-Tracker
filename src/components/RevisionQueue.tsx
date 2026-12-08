import React from 'react';
import { Check, RotateCcw } from 'lucide-react';
import type { GroupedStageSubject } from '../lib/tracker';

interface RevisionQueueProps {
  count: number;
  groups: GroupedStageSubject[];
  onMarkRevised: (subtopicId: string) => void;
}

export const RevisionQueue: React.FC<RevisionQueueProps> = ({
  count,
  groups,
  onMarkRevised,
}) => {
  return (
    <section id="revision" aria-labelledby="heading-revision-queue" className="scroll-mt-24 pt-10 sm:pt-12">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#52b7ff]">Stage 2 · Reinforce</p>
          <h2 id="heading-revision-queue" className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
            Revision Queue
          </h2>
          <p className="mt-1 text-sm text-[#989db5]">
            Completed subtopics awaiting their first revision before entering Final Revision.
          </p>
        </div>
        <div data-testid="revision-queue-count" className="font-mono text-xs tabular-nums text-[#8fd1ff]">
          {count} pending
        </div>
      </div>

      {count === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#10121c]/60 px-6 py-10 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#8fd1ff]">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-[#e2e4f0]">Your revision queue is clear</p>
          <p className="mx-auto mt-1 max-w-sm text-xs text-[#9196ae]">
            Tick a subtopic in the Chapter Tracker and it will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10121c]">
          <ul className="divide-y divide-white/[0.06]">
            {groups.flatMap((subject) =>
              subject.chapters.flatMap((chapter) =>
                chapter.items.map((item) => (
                  <li key={item.id}>
                    <label className="flex min-h-[56px] cursor-pointer items-center justify-between gap-3 px-4 py-3 transition-colors duration-150 hover:bg-white/[0.025] sm:px-5">
                      <div className="flex min-w-0 flex-1 items-center gap-3.5">
                        <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
                          <input
                            type="checkbox"
                            checked={false}
                            onChange={() => onMarkRevised(item.id)}
                            aria-label={`Mark ${item.name} as revised`}
                            className="peer absolute inset-0 z-10 m-0 h-5 w-5 cursor-pointer opacity-0"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none flex h-5 w-5 items-center justify-center rounded-md border border-[#4f556e] bg-[#141724] transition-colors peer-hover:border-[#52b7ff] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#52b7ff]"
                          >
                            <Check className="h-3.5 w-3.5 opacity-0" />
                          </span>
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-medium text-[#e7e9f4]">{item.name}</div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#8f95ae]">
                            <span>{item.subjectName}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.chapterName}</span>
                          </div>
                        </div>
                      </div>

                      <span className="hidden shrink-0 text-xs font-medium text-[#72c6ff] sm:inline">
                        Mark revised
                      </span>
                    </label>
                  </li>
                ))
              )
            )}
          </ul>
        </div>
      )}
    </section>
  );
};
