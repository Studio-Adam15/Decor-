import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  mapScrollRange,
  shouldShowIntro,
  computeCurtainRevealTransforms,
  computeWallTransformMask,
  computeRoomStage,
} from './scrollScenes';

test('clamp01 clamps out-of-range and non-finite inputs', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('mapScrollRange normalizes sub-intervals cleanly', () => {
  assert.equal(mapScrollRange(0.1, 0.2, 0.8), 0);
  assert.equal(mapScrollRange(0.5, 0.2, 0.8), 0.5);
  assert.equal(mapScrollRange(0.9, 0.2, 0.8), 1);
});

test('shouldShowIntro respects autostart=1, reduced motion, and session memory', () => {
  assert.equal(
    shouldShowIntro({ search: '', prefersReducedMotion: false, alreadySeen: false }),
    true
  );
  assert.equal(
    shouldShowIntro({ search: '?autostart=1', prefersReducedMotion: false, alreadySeen: false }),
    false
  );
  assert.equal(
    shouldShowIntro({ search: '', prefersReducedMotion: true, alreadySeen: false }),
    false
  );
  assert.equal(
    shouldShowIntro({ search: '', prefersReducedMotion: false, alreadySeen: true }),
    false
  );
});

test('computeCurtainRevealTransforms parts curtains symmetrically and unveils caption', () => {
  const closed = computeCurtainRevealTransforms(0);
  assert.equal(closed.leftPanelXPercent, 0);
  assert.equal(closed.rightPanelXPercent, 0);
  assert.equal(closed.captionOpacity, 0);
  assert.ok(closed.interiorScale > 1);

  const open = computeCurtainRevealTransforms(1);
  assert.equal(open.leftPanelXPercent, -102);
  assert.equal(open.rightPanelXPercent, 102);
  assert.equal(open.interiorScale, 1);
  assert.equal(open.captionOpacity, 1);
});

test('computeWallTransformMask supports both RTL and LTR wipe directions', () => {
  const startRtl = computeWallTransformMask(0, true);
  assert.equal(startRtl.revealPercent, 0);
  assert.equal(startRtl.clipPathInset, 'inset(0% 0% 0% 100%)');
  assert.equal(startRtl.stageIndex, 0);
  assert.equal(startRtl.seamOpacity, 0);

  const midLtr = computeWallTransformMask(0.5, false);
  assert.ok(midLtr.revealPercent > 40 && midLtr.revealPercent < 60);
  assert.equal(midLtr.stageIndex, 1);
  assert.ok(midLtr.seamOpacity > 0.8);

  const endRtl = computeWallTransformMask(1, true);
  assert.equal(endRtl.revealPercent, 100);
  assert.equal(endRtl.clipPathInset, 'inset(0% 0% 0% 0%)');
  assert.equal(endRtl.stageIndex, 2);
  assert.equal(endRtl.seamOpacity, 0);
});

test('computeRoomStage progresses from architectural shell to complete luxury interior', () => {
  assert.equal(computeRoomStage(0.1).stageIndex, 0);
  assert.equal(computeRoomStage(0.5).stageIndex, 1);
  assert.equal(computeRoomStage(0.9).stageIndex, 2);
});
