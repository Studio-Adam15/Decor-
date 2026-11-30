export interface IntroVisibilityInput {
  search: string;
  prefersReducedMotion: boolean;
  alreadySeen: boolean;
}

export interface CurtainRevealState {
  /** Progress clamped to [0, 1] */
  progress: number;
  /** Horizontal translation percentage for left curtain panel (negative = moves left) */
  leftPanelXPercent: number;
  /** Horizontal translation percentage for right curtain panel (positive = moves right) */
  rightPanelXPercent: number;
  /** Subtle scale applied to the unveiled interior photograph */
  interiorScale: number;
  /** Opacity of the dark scrim covering the room before curtains part */
  scrimOpacity: number;
  /** Opacity of the revealed headline & CTA block */
  captionOpacity: number;
}

export interface WallTransformState {
  progress: number;
  /** Reveal percentage [0..100] of the wallpapered surface over the bare plaster wall */
  revealPercent: number;
  /** CSS clip-path inset string respecting RTL or LTR wipe direction */
  clipPathInset: string;
  /** Position percentage [0..100] of the golden light-sweep seam */
  seamPositionPercent: number;
  /** Opacity of the golden seam (fades in at start, fades out at completion) */
  seamOpacity: number;
  /** Active storytelling stage: 0 = bare plaster, 1 = transforming, 2 = complete */
  stageIndex: 0 | 1 | 2;
}

export interface RoomTransformStage {
  progress: number;
  stageIndex: 0 | 1 | 2;
  /** Percentage [0..100] of finished room visible */
  revealPercent: number;
  /** Subtle ambient warm glow intensity [0..1] */
  warmthOpacity: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function mapScrollRange(progress: number, start: number, end: number): number {
  if (end <= start) return progress >= end ? 1 : 0;
  const raw = clamp01((progress - start) / (end - start));
  return Math.round(raw * 1e6) / 1e6;
}

export function shouldShowIntro({
  search,
  prefersReducedMotion,
  alreadySeen,
}: IntroVisibilityInput): boolean {
  if (prefersReducedMotion || alreadySeen) {
    return false;
  }
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  if (params.get('autostart') === '1') {
    return false;
  }
  return true;
}

export function computeCurtainRevealTransforms(rawProgress: number): CurtainRevealState {
  const progress = clamp01(rawProgress);
  // Smooth ease-out curve so curtains start parting immediately on scroll and settle gracefully
  const eased = 1 - Math.pow(1 - progress, 2.2);
  const openFactor = mapScrollRange(eased, 0.05, 0.88);

  const leftPanelXPercent = -openFactor * 102;
  const rightPanelXPercent = openFactor * 102;
  const interiorScale = 1.1 - openFactor * 0.1;
  const scrimOpacity = 0.72 - openFactor * 0.52;
  const captionOpacity = mapScrollRange(progress, 0.22, 0.65);

  return {
    progress,
    leftPanelXPercent: Number(leftPanelXPercent.toFixed(3)),
    rightPanelXPercent: Number(rightPanelXPercent.toFixed(3)),
    interiorScale: Number(interiorScale.toFixed(4)),
    scrimOpacity: Number(scrimOpacity.toFixed(4)),
    captionOpacity: Number(captionOpacity.toFixed(4)),
  };
}

export function computeWallTransformMask(
  rawProgress: number,
  isRtl: boolean
): WallTransformState {
  const progress = clamp01(rawProgress);
  const revealFactor = mapScrollRange(progress, 0.08, 0.9);
  const revealPercent = Number((revealFactor * 100).toFixed(2));
  const hiddenPercent = Number((100 - revealPercent).toFixed(2));

  // In RTL wipe from right -> left (inset left hiddenPercent%); in LTR wipe left -> right (inset right hiddenPercent%)
  const clipPathInset = isRtl
    ? `inset(0% 0% 0% ${hiddenPercent}%)`
    : `inset(0% ${hiddenPercent}% 0% 0%)`;

  const seamPositionPercent = isRtl
    ? Number((100 - revealPercent).toFixed(2))
    : revealPercent;

  // Seam glows during active wipe and fades cleanly at 0% and 100%
  const seamOpacity =
    revealPercent <= 1 || revealPercent >= 99
      ? 0
      : Number(Math.sin(revealFactor * Math.PI).toFixed(3));

  const stageIndex: 0 | 1 | 2 =
    revealPercent < 15 ? 0 : revealPercent < 85 ? 1 : 2;

  return {
    progress,
    revealPercent,
    clipPathInset,
    seamPositionPercent,
    seamOpacity,
    stageIndex,
  };
}

export function computeRoomStage(rawProgress: number): RoomTransformStage {
  const progress = clamp01(rawProgress);
  const revealPercent = Number((progress * 100).toFixed(2));
  const stageIndex: 0 | 1 | 2 = progress < 0.34 ? 0 : progress < 0.72 ? 1 : 2;
  const warmthOpacity = Number((0.15 + progress * 0.85).toFixed(3));

  return {
    progress,
    stageIndex,
    revealPercent,
    warmthOpacity,
  };
}
