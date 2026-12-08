import { useEffect, useMemo, useRef, useState } from 'react';
import { SYLLABUS } from './data/syllabus';
import {
  computeMetrics,
  loadTrackerState,
  renameChapter,
  renameSubtopic,
  resetProgress,
  saveTrackerState,
  toggleSubtopicFinal,
  toggleSubtopicRevised,
  toggleSubtopicStudied,
  type TrackerState,
} from './lib/tracker';
import { TopBar } from './components/TopBar';
import { DashboardHero } from './components/DashboardHero';
import { ChapterTracker } from './components/ChapterTracker';
import { RevisionQueue } from './components/RevisionQueue';
import { FinalRevision } from './components/FinalRevision';
import { EditNameModal, ResetConfirmModal } from './components/Modals';
import { MobileNav } from './components/MobileNav';
import { Toast } from './components/Toast';

type EditTarget =
  | { type: 'chapter'; id: string; currentName: string }
  | { type: 'subtopic'; id: string; currentName: string }
  | null;

const SECTION_IDS = ['dashboard', 'study', 'revision', 'final'] as const;

export default function App() {
  const [state, setState] = useState<TrackerState>(() => loadTrackerState());
  const [activeSection, setActiveSection] = useState<string>('dashboard');
  const [editTarget, setEditTarget] = useState<EditTarget>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [xpAnimKey, setXpAnimKey] = useState(0);
  const [levelAnimKey, setLevelAnimKey] = useState(0);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const metrics = useMemo(() => computeMetrics(state, SYLLABUS), [state]);

  useEffect(() => {
    saveTrackerState(state);
  }, [state]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-18% 0px -60% 0px', threshold: [0, 0.15, 0.4, 0.7] }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2400);
  };

  const handleToggleSubtopic = (subtopicId: string, checked: boolean) => {
    const result = toggleSubtopicStudied(state, subtopicId, checked);
    setState(result.state);

    if (checked) {
      if (result.xpDelta > 0) {
        setXpAnimKey((k) => k + 1);
      }
      if (result.leveledUp) {
        setLevelAnimKey((k) => k + 1);
        showToast(`Level up! Reached Level ${result.newLevel} (+${result.xpDelta} XP)`);
      } else if (result.xpDelta > 0) {
        showToast(`+${result.xpDelta} XP earned · Added to Revision Queue`);
      } else if (result.duplicatePrevented) {
        showToast('Added back to Revision Queue · XP already claimed');
      }
    } else {
      showToast('Subtopic unchecked · Removed from revision stages');
    }
  };

  const handleMarkRevised = (subtopicId: string) => {
    setState((prev) => toggleSubtopicRevised(prev, subtopicId, true));
    showToast('Moved to Final Revision');
  };

  const handleReturnToQueue = (subtopicId: string) => {
    setState((prev) => toggleSubtopicRevised(prev, subtopicId, false));
    showToast('Moved back to Revision Queue');
  };

  const handleToggleFinal = (subtopicId: string, checked: boolean) => {
    setState((prev) => toggleSubtopicFinal(prev, subtopicId, checked));
    showToast(checked ? 'Final revision completed' : 'Final revision marked pending');
  };

  const handleSaveName = (newName: string) => {
    if (!editTarget) return;
    if (editTarget.type === 'chapter') {
      setState((prev) => renameChapter(prev, editTarget.id, newName));
      showToast('Chapter name updated');
    } else {
      setState((prev) => renameSubtopic(prev, editTarget.id, newName));
      showToast('Subtopic name updated');
    }
    setEditTarget(null);
  };

  const handleConfirmReset = () => {
    setState((prev) => resetProgress(prev, true, SYLLABUS));
    setResetOpen(false);
    showToast('Progress reset');
  };

  return (
    <div className="min-h-screen pb-20 md:pb-12">
      <TopBar activeSection={activeSection} onRequestReset={() => setResetOpen(true)} />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <DashboardHero metrics={metrics} xpAnimKey={xpAnimKey} levelAnimKey={levelAnimKey} />

        <ChapterTracker
          syllabus={SYLLABUS}
          state={state}
          metrics={metrics}
          onToggleSubtopic={handleToggleSubtopic}
          onEditChapter={(id, currentName) =>
            setEditTarget({ type: 'chapter', id, currentName })
          }
          onEditSubtopic={(id, currentName) =>
            setEditTarget({ type: 'subtopic', id, currentName })
          }
        />

        <RevisionQueue
          count={metrics.revisionQueueCount}
          groups={metrics.revisionQueueGroups}
          onMarkRevised={handleMarkRevised}
        />

        <FinalRevision
          metrics={metrics}
          onToggleFinal={handleToggleFinal}
          onReturnToQueue={handleReturnToQueue}
        />
      </main>

      <MobileNav activeSection={activeSection} />
      <Toast message={toastMsg} />

      <EditNameModal
        open={editTarget !== null}
        title={editTarget?.type === 'chapter' ? 'Edit chapter name' : 'Edit subtopic name'}
        initialValue={editTarget?.currentName ?? ''}
        onCancel={() => setEditTarget(null)}
        onSave={handleSaveName}
      />

      <ResetConfirmModal
        open={resetOpen}
        onCancel={() => setResetOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </div>
  );
}
