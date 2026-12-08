import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialState,
  toggleSubtopicStudied,
  toggleSubtopicRevised,
  toggleSubtopicFinal,
  renameChapter,
  renameSubtopic,
  resetProgress,
  computeMetrics,
  normalizeState,
  XP_PER_SUBTOPIC,
} from './tracker';
import type { SubjectDef } from '../data/syllabus';

const MINI_SYLLABUS: SubjectDef[] = [
  {
    id: 's1',
    name: 'Physics',
    chapters: [
      {
        id: 'c1',
        name: 'Chapter 1',
        subtopics: [
          { id: 't1', name: 'Topic 1' },
          { id: 't2', name: 'Topic 2' },
        ],
      },
      {
        id: 'c2',
        name: 'Chapter 2',
        subtopics: Array.from({ length: 10 }, (_, idx) => ({
          id: `c2-t${idx + 1}`,
          name: `C2 Topic ${idx + 1}`,
        })),
      },
    ],
  },
];

test('initial state has 0% progress, 0 XP, level 1, empty revision stages', () => {
  const state = createInitialState(MINI_SYLLABUS);
  const metrics = computeMetrics(state, MINI_SYLLABUS);

  assert.equal(metrics.totalSubtopics, 12);
  assert.equal(metrics.completedSubtopics, 0);
  assert.equal(metrics.overallPercent, 0);
  assert.equal(metrics.xp, 0);
  assert.equal(metrics.level, 1);
  assert.equal(metrics.revisionQueueCount, 0);
  assert.equal(metrics.finalTotal, 0);
});

test('three-stage workflow moves subtopic from Chapter Tracker -> Revision Queue -> Final Revision', () => {
  let state = createInitialState(MINI_SYLLABUS);

  // Stage 1: complete t1
  const res1 = toggleSubtopicStudied(state, 't1', true);
  state = res1.state;
  assert.equal(res1.xpDelta, XP_PER_SUBTOPIC);
  assert.equal(res1.duplicatePrevented, false);

  let metrics = computeMetrics(state, MINI_SYLLABUS);
  assert.equal(metrics.completedSubtopics, 1);
  assert.equal(metrics.xp, 10);
  assert.equal(metrics.revisionQueueCount, 1);
  assert.equal(metrics.finalTotal, 0);
  assert.equal(metrics.subjects[0].chapters[0].isCompleted, false);

  // Complete t2 -> Chapter 1 marked completed
  state = toggleSubtopicStudied(state, 't2', true).state;
  metrics = computeMetrics(state, MINI_SYLLABUS);
  assert.equal(metrics.subjects[0].chapters[0].completed, 2);
  assert.equal(metrics.subjects[0].chapters[0].isCompleted, true);
  assert.equal(metrics.revisionQueueCount, 2);

  // Stage 2: mark t1 revised -> moves to Final Revision
  state = toggleSubtopicRevised(state, 't1', true);
  metrics = computeMetrics(state, MINI_SYLLABUS);
  assert.equal(metrics.revisionQueueCount, 1);
  assert.equal(metrics.finalTotal, 1);
  assert.equal(metrics.finalCompleted, 0);
  assert.equal(metrics.finalRemaining, 1);
  assert.equal(metrics.finalPercent, 0);

  // Stage 3: mark t1 finally revised
  state = toggleSubtopicFinal(state, 't1', true);
  metrics = computeMetrics(state, MINI_SYLLABUS);
  assert.equal(metrics.finalCompleted, 1);
  assert.equal(metrics.finalRemaining, 0);
  assert.equal(metrics.finalPercent, 100);
});

test('prevent duplicate XP rewards when unchecking and rechecking a subtopic', () => {
  let state = createInitialState(MINI_SYLLABUS);

  // Check t1 -> +10 XP
  const first = toggleSubtopicStudied(state, 't1', true);
  state = first.state;
  assert.equal(first.xpDelta, 10);

  // Move to final revision
  state = toggleSubtopicRevised(state, 't1', true);
  state = toggleSubtopicFinal(state, 't1', true);

  // Undo studied -> removes from revision queue & final revision
  const undo = toggleSubtopicStudied(state, 't1', false);
  state = undo.state;
  assert.equal(undo.xpDelta, 0);

  let metrics = computeMetrics(state, MINI_SYLLABUS);
  assert.equal(metrics.completedSubtopics, 0);
  assert.equal(metrics.revisionQueueCount, 0);
  assert.equal(metrics.finalTotal, 0);
  assert.equal(metrics.xp, 10);

  // Re-check t1 -> no duplicate XP awarded, enters Revision Queue again
  const recheck = toggleSubtopicStudied(state, 't1', true);
  state = recheck.state;
  assert.equal(recheck.xpDelta, 0);
  assert.equal(recheck.duplicatePrevented, true);

  metrics = computeMetrics(state, MINI_SYLLABUS);
  assert.equal(metrics.xp, 10);
  assert.equal(metrics.revisionQueueCount, 1);
  assert.equal(metrics.finalTotal, 0);
});

test('level up occurs when XP crosses 100 XP threshold', () => {
  let state = createInitialState(MINI_SYLLABUS);
  for (let i = 1; i <= 9; i++) {
    state = toggleSubtopicStudied(state, `c2-t${i}`, true).state;
  }
  assert.equal(computeMetrics(state, MINI_SYLLABUS).level, 1);

  const tenth = toggleSubtopicStudied(state, 'c2-t10', true);
  assert.equal(tenth.leveledUp, true);
  assert.equal(tenth.newLevel, 2);
  assert.equal(computeMetrics(tenth.state, MINI_SYLLABUS).xp, 100);
  assert.equal(computeMetrics(tenth.state, MINI_SYLLABUS).level, 2);
});

test('renaming chapter and subtopic reflects in tracker and revision stages, and persists across reset', () => {
  let state = createInitialState(MINI_SYLLABUS);
  state = renameChapter(state, 'c1', 'Renamed Electrostatics');
  state = renameSubtopic(state, 't1', 'Renamed Coulomb Law');
  state = toggleSubtopicStudied(state, 't1', true).state;

  let metrics = computeMetrics(state, MINI_SYLLABUS);
  assert.equal(metrics.subjects[0].chapters[0].name, 'Renamed Electrostatics');
  assert.equal(metrics.revisionQueueGroups[0].chapters[0].name, 'Renamed Electrostatics');
  assert.equal(metrics.revisionQueueGroups[0].chapters[0].items[0].name, 'Renamed Coulomb Law');

  state = resetProgress(state, true, MINI_SYLLABUS);
  metrics = computeMetrics(state, MINI_SYLLABUS);
  assert.equal(metrics.xp, 0);
  assert.equal(metrics.completedSubtopics, 0);
  assert.equal(metrics.subjects[0].chapters[0].name, 'Renamed Electrostatics');
});

test('normalizeState repairs inconsistent persisted state safely', () => {
  const repaired = normalizeState(
    {
      subtopics: {
        t1: { studied: false, revised: true, final: true, rewarded: false },
      },
      chapterNames: { c1: '  Updated Ch 1  ' },
    },
    MINI_SYLLABUS
  );

  assert.equal(repaired.subtopics.t1.studied, false);
  assert.equal(repaired.subtopics.t1.revised, false);
  assert.equal(repaired.subtopics.t1.final, false);
  assert.equal(repaired.chapterNames.c1, 'Updated Ch 1');
});
