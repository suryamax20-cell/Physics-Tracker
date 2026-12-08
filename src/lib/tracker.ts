import { SYLLABUS, type SubjectDef, type ChapterDef, type SubtopicDef } from '../data/syllabus';

export const STORAGE_KEY = 'studyQuestTracker.v1';
export const XP_PER_SUBTOPIC = 10;
export const XP_PER_LEVEL = 100;

export interface SubtopicStatus {
  studied: boolean;
  revised: boolean;
  final: boolean;
  rewarded: boolean;
}

export interface TrackerState {
  subtopics: Record<string, SubtopicStatus>;
  chapterNames: Record<string, string>;
  subtopicNames: Record<string, string>;
}

export interface FlatSubtopic {
  id: string;
  name: string;
  subjectId: string;
  subjectName: string;
  chapterId: string;
  chapterName: string;
}

export interface ChapterMetrics {
  id: string;
  name: string;
  completed: number;
  total: number;
  percent: number;
  isCompleted: boolean;
}

export interface SubjectMetrics {
  id: string;
  name: string;
  completed: number;
  total: number;
  percent: number;
  chapters: ChapterMetrics[];
}

export interface GroupedStageSubject {
  id: string;
  name: string;
  count: number;
  chapters: {
    id: string;
    name: string;
    items: {
      id: string;
      name: string;
      subjectName: string;
      chapterName: string;
      status: SubtopicStatus;
    }[];
  }[];
}

export interface TrackerMetrics {
  totalSubtopics: number;
  completedSubtopics: number;
  remainingSubtopics: number;
  overallPercent: number;
  xp: number;
  level: number;
  levelXp: number;
  xpToNextLevel: number;
  levelPercent: number;
  rankTitle: string;
  subjects: SubjectMetrics[];
  revisionQueueCount: number;
  revisionQueueGroups: GroupedStageSubject[];
  finalTotal: number;
  finalCompleted: number;
  finalRemaining: number;
  finalPercent: number;
  finalGroups: GroupedStageSubject[];
}

const RANK_TITLES = [
  'Initiate',
  'Apprentice',
  'Scholar',
  'Adept',
  'Master',
  'Archon',
  'Grandmaster',
];

export function flattenSyllabus(syllabus: SubjectDef[] = SYLLABUS): FlatSubtopic[] {
  const result: FlatSubtopic[] = [];
  for (const subject of syllabus) {
    for (const chapter of subject.chapters) {
      for (const subtopic of chapter.subtopics) {
        result.push({
          id: subtopic.id,
          name: subtopic.name,
          subjectId: subject.id,
          subjectName: subject.name,
          chapterId: chapter.id,
          chapterName: chapter.name,
        });
      }
    }
  }
  return result;
}

export function createInitialState(syllabus: SubjectDef[] = SYLLABUS): TrackerState {
  const subtopics: Record<string, SubtopicStatus> = {};
  for (const item of flattenSyllabus(syllabus)) {
    subtopics[item.id] = {
      studied: false,
      revised: false,
      final: false,
      rewarded: false,
    };
  }
  return {
    subtopics,
    chapterNames: {},
    subtopicNames: {},
  };
}

export function normalizeState(raw: unknown, syllabus: SubjectDef[] = SYLLABUS): TrackerState {
  const base = createInitialState(syllabus);
  if (!raw || typeof raw !== 'object') {
    return base;
  }
  const candidate = raw as Partial<TrackerState>;
  if (candidate.subtopics && typeof candidate.subtopics === 'object') {
    for (const id of Object.keys(base.subtopics)) {
      const saved = candidate.subtopics[id];
      if (saved && typeof saved === 'object') {
        const studied = Boolean(saved.studied);
        const revised = studied && Boolean(saved.revised);
        const finalDone = revised && Boolean(saved.final);
        const rewarded = Boolean(saved.rewarded) || studied;
        base.subtopics[id] = {
          studied,
          revised,
          final: finalDone,
          rewarded,
        };
      }
    }
  }
  if (candidate.chapterNames && typeof candidate.chapterNames === 'object') {
    for (const [k, v] of Object.entries(candidate.chapterNames)) {
      if (typeof v === 'string' && v.trim()) {
        base.chapterNames[k] = v.trim();
      }
    }
  }
  if (candidate.subtopicNames && typeof candidate.subtopicNames === 'object') {
    for (const [k, v] of Object.entries(candidate.subtopicNames)) {
      if (typeof v === 'string' && v.trim()) {
        base.subtopicNames[k] = v.trim();
      }
    }
  }
  return base;
}

export function loadTrackerState(storage?: Pick<Storage, 'getItem'>): TrackerState {
  try {
    const store = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (!store) return createInitialState();
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return createInitialState();
  }
}

export function saveTrackerState(state: TrackerState, storage?: Pick<Storage, 'setItem'>): void {
  try {
    const store = storage ?? (typeof localStorage !== 'undefined' ? localStorage : undefined);
    if (!store) return;
    store.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export interface ToggleStudyResult {
  state: TrackerState;
  xpDelta: number;
  leveledUp: boolean;
  newLevel: number;
  duplicatePrevented: boolean;
}

export function getXpTotal(state: TrackerState): number {
  let count = 0;
  for (const status of Object.values(state.subtopics)) {
    if (status.rewarded) count++;
  }
  return count * XP_PER_SUBTOPIC;
}

export function getLevelFromXp(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

export function getRankTitle(level: number): string {
  const index = Math.min(Math.max(0, level - 1), RANK_TITLES.length - 1);
  return RANK_TITLES[index];
}

export function toggleSubtopicStudied(
  state: TrackerState,
  subtopicId: string,
  checked: boolean
): ToggleStudyResult {
  const current = state.subtopics[subtopicId];
  if (!current) {
    const xp = getXpTotal(state);
    return {
      state,
      xpDelta: 0,
      leveledUp: false,
      newLevel: getLevelFromXp(xp),
      duplicatePrevented: false,
    };
  }

  const oldXp = getXpTotal(state);
  const oldLevel = getLevelFromXp(oldXp);

  if (checked) {
    const alreadyRewarded = current.rewarded;
    const nextStatus: SubtopicStatus = {
      ...current,
      studied: true,
      rewarded: true,
    };
    const nextState: TrackerState = {
      ...state,
      subtopics: {
        ...state.subtopics,
        [subtopicId]: nextStatus,
      },
    };
    const newXp = getXpTotal(nextState);
    const newLevel = getLevelFromXp(newXp);
    return {
      state: nextState,
      xpDelta: newXp - oldXp,
      leveledUp: newLevel > oldLevel,
      newLevel,
      duplicatePrevented: alreadyRewarded && !current.studied,
    };
  }

  // Undoing studied removes it from revision queue and final revision,
  // while preserving `rewarded` so re-checking never awards duplicate XP.
  const nextStatus: SubtopicStatus = {
    ...current,
    studied: false,
    revised: false,
    final: false,
  };
  const nextState: TrackerState = {
    ...state,
    subtopics: {
      ...state.subtopics,
      [subtopicId]: nextStatus,
    },
  };
  return {
    state: nextState,
    xpDelta: 0,
    leveledUp: false,
    newLevel: oldLevel,
    duplicatePrevented: false,
  };
}

export function toggleSubtopicRevised(
  state: TrackerState,
  subtopicId: string,
  checked: boolean
): TrackerState {
  const current = state.subtopics[subtopicId];
  if (!current || !current.studied) return state;

  return {
    ...state,
    subtopics: {
      ...state.subtopics,
      [subtopicId]: {
        ...current,
        revised: checked,
        final: checked ? current.final : false,
      },
    },
  };
}

export function toggleSubtopicFinal(
  state: TrackerState,
  subtopicId: string,
  checked: boolean
): TrackerState {
  const current = state.subtopics[subtopicId];
  if (!current || !current.studied || !current.revised) return state;

  return {
    ...state,
    subtopics: {
      ...state.subtopics,
      [subtopicId]: {
        ...current,
        final: checked,
      },
    },
  };
}

export function renameChapter(state: TrackerState, chapterId: string, newName: string): TrackerState {
  const trimmed = newName.trim();
  if (!trimmed) return state;
  return {
    ...state,
    chapterNames: {
      ...state.chapterNames,
      [chapterId]: trimmed,
    },
  };
}

export function renameSubtopic(state: TrackerState, subtopicId: string, newName: string): TrackerState {
  const trimmed = newName.trim();
  if (!trimmed) return state;
  return {
    ...state,
    subtopicNames: {
      ...state.subtopicNames,
      [subtopicId]: trimmed,
    },
  };
}

export function resetProgress(
  state: TrackerState,
  keepCustomNames = true,
  syllabus: SubjectDef[] = SYLLABUS
): TrackerState {
  const fresh = createInitialState(syllabus);
  if (!keepCustomNames) return fresh;
  return {
    ...fresh,
    chapterNames: { ...state.chapterNames },
    subtopicNames: { ...state.subtopicNames },
  };
}

export function getChapterDisplayName(chapter: ChapterDef, state: TrackerState): string {
  return state.chapterNames[chapter.id] || chapter.name;
}

export function getSubtopicDisplayName(subtopic: SubtopicDef, state: TrackerState): string {
  return state.subtopicNames[subtopic.id] || subtopic.name;
}

function buildGroupedStage(
  syllabus: SubjectDef[],
  state: TrackerState,
  predicate: (status: SubtopicStatus) => boolean
): { count: number; groups: GroupedStageSubject[] } {
  let count = 0;
  const groups: GroupedStageSubject[] = [];

  for (const subject of syllabus) {
    const chapters: GroupedStageSubject['chapters'] = [];
    let subjectCount = 0;

    for (const chapter of subject.chapters) {
      const chapterName = getChapterDisplayName(chapter, state);
      const items: GroupedStageSubject['chapters'][number]['items'] = [];

      for (const subtopic of chapter.subtopics) {
        const status = state.subtopics[subtopic.id];
        if (status && predicate(status)) {
          items.push({
            id: subtopic.id,
            name: getSubtopicDisplayName(subtopic, state),
            subjectName: subject.name,
            chapterName,
            status,
          });
        }
      }

      if (items.length > 0) {
        subjectCount += items.length;
        chapters.push({
          id: chapter.id,
          name: chapterName,
          items,
        });
      }
    }

    if (chapters.length > 0) {
      count += subjectCount;
      groups.push({
        id: subject.id,
        name: subject.name,
        count: subjectCount,
        chapters,
      });
    }
  }

  return { count, groups };
}

export function computeMetrics(
  state: TrackerState,
  syllabus: SubjectDef[] = SYLLABUS
): TrackerMetrics {
  let totalSubtopics = 0;
  let completedSubtopics = 0;
  const subjects: SubjectMetrics[] = [];

  for (const subject of syllabus) {
    let subjCompleted = 0;
    let subjTotal = 0;
    const chapters: ChapterMetrics[] = [];

    for (const chapter of subject.chapters) {
      const total = chapter.subtopics.length;
      let completed = 0;
      for (const sub of chapter.subtopics) {
        if (state.subtopics[sub.id]?.studied) {
          completed++;
        }
      }
      subjTotal += total;
      subjCompleted += completed;

      chapters.push({
        id: chapter.id,
        name: getChapterDisplayName(chapter, state),
        completed,
        total,
        percent: total > 0 ? Math.round((completed / total) * 100) : 0,
        isCompleted: total > 0 && completed === total,
      });
    }

    totalSubtopics += subjTotal;
    completedSubtopics += subjCompleted;

    subjects.push({
      id: subject.id,
      name: subject.name,
      completed: subjCompleted,
      total: subjTotal,
      percent: subjTotal > 0 ? Math.round((subjCompleted / subjTotal) * 100) : 0,
      chapters,
    });
  }

  const overallPercent = totalSubtopics > 0 ? Math.round((completedSubtopics / totalSubtopics) * 100) : 0;
  const xp = getXpTotal(state);
  const level = getLevelFromXp(xp);
  const levelXp = xp % XP_PER_LEVEL;
  const xpToNextLevel = XP_PER_LEVEL - levelXp;
  const levelPercent = Math.round((levelXp / XP_PER_LEVEL) * 100);

  const revisionQueue = buildGroupedStage(
    syllabus,
    state,
    (s) => s.studied && !s.revised
  );
  const finalStage = buildGroupedStage(
    syllabus,
    state,
    (s) => s.studied && s.revised
  );

  let finalCompleted = 0;
  for (const group of finalStage.groups) {
    for (const ch of group.chapters) {
      for (const item of ch.items) {
        if (item.status.final) finalCompleted++;
      }
    }
  }
  const finalTotal = finalStage.count;
  const finalRemaining = finalTotal - finalCompleted;
  const finalPercent = finalTotal > 0 ? Math.round((finalCompleted / finalTotal) * 100) : 0;

  return {
    totalSubtopics,
    completedSubtopics,
    remainingSubtopics: totalSubtopics - completedSubtopics,
    overallPercent,
    xp,
    level,
    levelXp,
    xpToNextLevel,
    levelPercent,
    rankTitle: getRankTitle(level),
    subjects,
    revisionQueueCount: revisionQueue.count,
    revisionQueueGroups: revisionQueue.groups,
    finalTotal,
    finalCompleted,
    finalRemaining,
    finalPercent,
    finalGroups: finalStage.groups,
  };
}
