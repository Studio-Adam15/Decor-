import React, { useRef, useEffect, useState, useCallback } from 'react';
import { MessageCircle, MoveHorizontal, RotateCcw } from 'lucide-react';
import { Language } from '../types';
import { WALLPAPERS, BUSINESS_CONFIG } from '../data/istatiehData';
import { computeWallTransformMask } from '../utils/scrollScenes';
import { SmartImage } from './SmartImage';
import { gsap, ScrollTrigger } from '../utils/gsapSetup';

interface WallTransformSceneProps {
  language: Language;
}

const SCENE_3_IDS = ['wp-emerald-botanical', 'wp-3d-relief-finish', 'wp-geometric-arch'];
const SCENE_WALLPAPERS = WALLPAPERS.filter((wp) => SCENE_3_IDS.includes(wp.id));

export const WallTransformScene: React.FC<WallTransformSceneProps> = ({ language }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const maskLayerRef = useRef<HTMLDivElement | null>(null);
  const seamRef = useRef<HTMLDivElement | null>(null);
  const bareTagRef = useRef<HTMLDivElement | null>(null);
  const stageLabelRef = useRef<HTMLSpanElement | null>(null);
  const isDraggingRef = useRef(false);
  const sweepTweenRef = useRef<gsap.core.Tween | null>(null);
  const cycleTimerRef = useRef<gsap.core.Tween | null>(null);
  const manualOverrideRef = useRef(false);
  const progressRef = useRef(0);
  const activeIndexRef = useRef(0);

  const isRtl = language === 'ar';

  const [selectedWp, setSelectedWp] = useState(SCENE_WALLPAPERS[0]);
  const [activePreset, setActivePreset] = useState<'before' | 'split' | 'after'>('before');

  const applyProgressToDom = useCallback((nextVal: number, rtlMode: boolean, lang: Language) => {
    progressRef.current = nextVal;
    const state = computeWallTransformMask(nextVal, rtlMode);

    if (maskLayerRef.current) {
      maskLayerRef.current.style.clipPath = state.clipPathInset;
    }
    if (seamRef.current) {
      seamRef.current.style.left = `${state.seamPositionPercent}%`;
      seamRef.current.style.opacity =
        state.revealPercent > 3 && state.revealPercent < 98 ? '1' : '0';
    }
    if (bareTagRef.current) {
      bareTagRef.current.style.opacity = state.revealPercent < 78 ? '1' : '0';
    }
    if (stageLabelRef.current) {
      stageLabelRef.current.textContent =
        state.stageIndex === 0
          ? lang === 'ar'
            ? 'جدار صامت'
            : 'Bare Plaster'
          : state.stageIndex === 1
          ? lang === 'ar'
            ? 'تطبيق الكسوة'
            : 'Masking Sweep'
          : lang === 'ar'
          ? 'جدار مكتمل'
          : 'Completed Wall';
    }

    const nextBucket: 'before' | 'split' | 'after' =
      nextVal < 0.25 ? 'before' : nextVal > 0.8 ? 'after' : 'split';
    setActivePreset((prev) => (prev === nextBucket ? prev : nextBucket));
  }, []);

  const startReelCycle = useCallback(
    (startIndex: number) => {
      sweepTweenRef.current?.kill();
      cycleTimerRef.current?.kill();

      const safeIdx = startIndex % SCENE_WALLPAPERS.length;
      activeIndexRef.current = safeIdx;
      setSelectedWp(SCENE_WALLPAPERS[safeIdx]);

      const proxy = { val: 0 };
      applyProgressToDom(0, isRtl, language);

      sweepTweenRef.current = gsap.to(proxy, {
        val: 1,
        duration: 1.55,
        ease: 'power3.inOut',
        onUpdate: () => applyProgressToDom(proxy.val, isRtl, language),
        onComplete: () => {
          if (manualOverrideRef.current) return;
          cycleTimerRef.current = gsap.delayedCall(2.2, () => {
            if (!manualOverrideRef.current) {
              startReelCycle((safeIdx + 1) % SCENE_WALLPAPERS.length);
            }
          });
        },
      });
    },
    [applyProgressToDom, isRtl, language]
  );

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      applyProgressToDom(0, isRtl, language);
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 76%',
        once: true,
        onEnter: () => {
          if (!manualOverrideRef.current) {
            startReelCycle(activeIndexRef.current);
          }
        },
      });

      return () => {
        trigger.kill();
        sweepTweenRef.current?.kill();
        cycleTimerRef.current?.kill();
      };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      applyProgressToDom(1, isRtl, language);
    });

    return () => {
      sweepTweenRef.current?.kill();
      cycleTimerRef.current?.kill();
      mm.revert();
    };
  }, [language, isRtl, applyProgressToDom, startReelCycle]);

  const playOneShotSweep = (from = 0.06, to = 1) => {
    sweepTweenRef.current?.kill();
    cycleTimerRef.current?.kill();
    manualOverrideRef.current = true;
    const proxy = { val: from };
    applyProgressToDom(from, isRtl, language);
    sweepTweenRef.current = gsap.to(proxy, {
      val: to,
      duration: 1.05,
      ease: 'power3.inOut',
      onUpdate: () => applyProgressToDom(proxy.val, isRtl, language),
    });
  };

  const handleSelectPattern = (wp: (typeof SCENE_WALLPAPERS)[number], idx: number) => {
    activeIndexRef.current = idx;
    setSelectedWp(wp);
    playOneShotSweep(0.06, 1);
  };

  const handleReplayReel = () => {
    manualOverrideRef.current = false;
    startReelCycle(activeIndexRef.current);
  };

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;

    sweepTweenRef.current?.kill();
    cycleTimerRef.current?.kill();
    manualOverrideRef.current = true;
    const rawRatio = isRtl
      ? (rect.right - clientX) / rect.width
      : (clientX - rect.left) / rect.width;
    applyProgressToDom(Math.max(0.05, Math.min(0.97, rawRatio)), isRtl, language);
  };

  const initialState = computeWallTransformMask(progressRef.current, isRtl);

  const initialStageLabel =
    initialState.stageIndex === 0
      ? language === 'ar'
        ? 'جدار صامت'
        : 'Bare Plaster'
      : initialState.stageIndex === 1
      ? language === 'ar'
        ? 'تطبيق الكسوة'
        : 'Masking Sweep'
      : language === 'ar'
      ? 'جدار مكتمل'
      : 'Completed Wall';

  const whatsappHref = `https://wa.me/${BUSINESS_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    language === 'ar'
      ? `مرحباً استيتيه للديكور، أعجبني تصميم ورق الجدران "${selectedWp.nameAr}" وأود الاستفسار عن السعر والتركيب.`
      : `Hello Istatieh Decor, I would like to inquire about "${selectedWp.nameEn}" wallpaper.`
  )}`;

  return (
    <section
      ref={sectionRef}
      id="wall-transform"
      aria-label={language === 'ar' ? 'المشهد الثالث — تحوّل الجدار وورق الجدران' : 'Scene 3 — Wall Transformation'}
      className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#2A0B10] text-[#F5EFE4] border-b border-[#B6975B]/20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        {/* Editorial Narrative & Pattern Switcher (5 cols) */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-5 order-2 lg:order-1">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-xs font-arabic-luxury text-[#B6975B] font-semibold">
              <span className="uppercase ltr:tracking-[0.2em] rtl:tracking-normal">
                {language === 'ar' ? 'المشهد الثالث · تحوّل الجدار' : 'SCENE 03 · WALL TRANSFORMATION'}
              </span>
              <span aria-hidden="true" className="text-[#F5EFE4]/35">
                ·
              </span>
              <span ref={stageLabelRef} className="text-[#F5EFE4]/80 font-normal">
                {initialStageLabel}
              </span>
            </div>

            <h2 className="font-serif-luxury text-2xl sm:text-4xl lg:text-[2.7rem] font-bold text-[#FFFDF8] ltr:leading-[1.15] rtl:leading-[1.28]">
              {language === 'ar' ? 'من جدار صامت إلى لوحة حية.' : 'From Bare Plaster to Living Art.'}
            </h2>

            <p className="text-xs sm:text-sm text-[#F5EFE4]/80 font-arabic-luxury leading-relaxed">
              {language === 'ar'
                ? 'عرض تلقائي لتكسية ورق الجدران عبر الجدار، ويمكنك التبديل بين النقوش في أي لحظة.'
                : 'Watch each wallpaper glide smoothly across the bare wall, or pick any design below.'}
            </p>
          </div>

          {/* 3 Focused Wallpaper Swatches */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
            {SCENE_WALLPAPERS.map((wp, idx) => {
              const active = selectedWp.id === wp.id;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => handleSelectPattern(wp, idx)}
                  aria-pressed={active}
                  className={`text-start px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2.5 min-h-[42px] ${
                    active
                      ? 'bg-[#4A101B] border-[#B6975B] text-[#FFFDF8] shadow-md'
                      : 'bg-[#1C060B]/60 border-white/10 text-[#F5EFE4]/80 hover:border-[#B6975B]/50 hover:text-[#FFFDF8]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 rounded-md shrink-0 border border-white/25"
                      style={{ backgroundColor: wp.colorTone }}
                    />
                    <span className="text-xs font-arabic-luxury font-semibold truncate">
                      {language === 'ar' ? wp.categoryLabelAr : wp.categoryLabelEn}
                    </span>
                  </div>
                  <span className="text-[11px] font-arabic-luxury text-[#B6975B] hidden lg:inline truncate max-w-[140px]">
                    {language === 'ar' ? wp.roomSettingAr.split('،')[0] : wp.roomSettingEn.split('&')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#1C060B]/70 border border-white/10 text-xs font-arabic-luxury">
              {[
                { key: 'before' as const, labelAr: 'قبل', labelEn: 'Before', value: 0.05 },
                { key: 'split' as const, labelAr: 'مقارنة', labelEn: 'Split', value: 0.5 },
                { key: 'after' as const, labelAr: 'بعد', labelEn: 'After', value: 1 },
              ].map((preset) => (
                <button
                  key={preset.labelEn}
                  type="button"
                  onClick={() => playOneShotSweep(progressRef.current, preset.value)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    activePreset === preset.key
                      ? 'bg-[#B6975B] text-[#2A0B10] font-bold'
                      : 'text-[#F5EFE4]/80 hover:text-[#FFFDF8]'
                  }`}
                >
                  {language === 'ar' ? preset.labelAr : preset.labelEn}
                </button>
              ))}

              <button
                type="button"
                onClick={handleReplayReel}
                title={language === 'ar' ? 'إعادة العرض التلقائي' : 'Replay Showcase'}
                aria-label={language === 'ar' ? 'إعادة العرض التلقائي' : 'Replay Showcase'}
                className="min-w-[34px] min-h-[34px] flex items-center justify-center rounded-lg text-[#B6975B] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#B6975B] hover:bg-[#c9aa6d] text-[#2A0B10] font-arabic-luxury font-bold text-xs transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'ar' ? 'اطلب هذا التصميم' : 'Inquire Now'}</span>
            </a>
          </div>
        </div>

        {/* Auto-Playing Architectural Wall Stage (7 cols) */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div
            ref={stageRef}
            onPointerDown={(e) => {
              isDraggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (isDraggingRef.current) {
                updateFromClientX(e.clientX);
              }
            }}
            onPointerUp={() => {
              isDraggingRef.current = false;
            }}
            className="relative aspect-[16/10] sm:aspect-[5/4] rounded-3xl overflow-hidden border border-[#B6975B]/35 shadow-2xl bg-[#1C060B] select-none touch-pan-y cursor-ew-resize"
          >
            {/* Base Layer: Bare Architectural Wall */}
            <div className="absolute inset-0">
              <SmartImage
                src={selectedWp.beforeImage || selectedWp.image}
                loading="eager"
                alt={
                  language === 'ar'
                    ? `${selectedWp.nameAr} — قبل تركيب ورق الجدران`
                    : `${selectedWp.nameEn} — Bare wall before wallpaper`
                }
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Masked Wallpaper Layer */}
            <div
              ref={maskLayerRef}
              style={{ clipPath: initialState.clipPathInset }}
              className="absolute inset-0 will-change-[clip-path]"
            >
              <SmartImage
                src={selectedWp.image}
                loading="eager"
                alt={language === 'ar' ? selectedWp.nameAr : selectedWp.nameEn}
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C060B]/70 via-transparent to-transparent"
              />
            </div>

            {/* Golden Masking Seam */}
            <div
              ref={seamRef}
              aria-hidden="true"
              style={{
                left: `${initialState.seamPositionPercent}%`,
                opacity:
                  initialState.revealPercent > 3 && initialState.revealPercent < 98 ? 1 : 0,
              }}
              className="absolute inset-y-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#DFC487]/60 via-[#DFC487] to-[#DFC487]/60 shadow-[0_0_24px_4px_rgba(182,151,91,0.75)] pointer-events-none z-10"
            >
              <div className="hidden sm:flex absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#2A0B10]/90 border border-[#B6975B] text-[#B6975B] items-center justify-center shadow-xl">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Top Bare Wall Tag */}
            <div
              ref={bareTagRef}
              style={{ opacity: initialState.revealPercent < 78 ? 1 : 0 }}
              className="absolute top-3 end-3 z-20 px-2.5 py-1 rounded-full bg-[#2A0B10]/85 text-[#F5EFE4] text-[10px] font-arabic-luxury font-semibold backdrop-blur-sm border border-[#B6975B]/25 transition-opacity duration-200 pointer-events-none"
            >
              {language === 'ar' ? 'جدار قبل التكسية' : 'BARE WALL'}
            </div>

            {/* Caption */}
            <div className="absolute bottom-3 start-3 sm:bottom-5 sm:start-5 z-20 pointer-events-none">
              <div className="inline-block px-3 py-1.5 rounded-xl bg-[#1C060B]/80 backdrop-blur-md border border-[#B6975B]/30 text-[#FFFDF8]">
                <span className="text-[10px] font-arabic-luxury text-[#B6975B] font-semibold block">
                  {language === 'ar' ? selectedWp.categoryLabelAr : selectedWp.categoryLabelEn}
                </span>
                <h3 className="font-serif-luxury text-xs sm:text-base font-bold leading-snug">
                  {language === 'ar' ? selectedWp.nameAr : selectedWp.nameEn}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
