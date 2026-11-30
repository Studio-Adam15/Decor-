import React, { useRef, useEffect, useCallback } from 'react';
import { MoveHorizontal, MapPin, RotateCcw } from 'lucide-react';
import { Language } from '../types';
import { WALLPAPERS } from '../data/istatiehData';
import { computeWallTransformMask } from '../utils/scrollScenes';
import { SmartImage } from './SmartImage';
import { gsap, ScrollTrigger } from '../utils/gsapSetup';

interface InteriorTransformSceneProps {
  language: Language;
}

export const InteriorTransformScene: React.FC<InteriorTransformSceneProps> = ({ language }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const roomZoomRef = useRef<HTMLDivElement | null>(null);
  const afterLayerRef = useRef<HTMLDivElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const pctTextRef = useRef<HTMLSpanElement | null>(null);
  const isDraggingRef = useRef(false);
  const manualOverrideRef = useRef(false);
  const reelTlRef = useRef<gsap.core.Timeline | null>(null);

  const isRtl = language === 'ar';

  const classicSalonPair =
    WALLPAPERS.find((w) => w.id === 'wp-rustic-atelier') || WALLPAPERS[0];

  const applyRoomProgress = useCallback(
    (val: number) => {
      const state = computeWallTransformMask(val, isRtl);
      if (afterLayerRef.current) {
        afterLayerRef.current.style.clipPath = state.clipPathInset;
      }
      if (dividerRef.current) {
        dividerRef.current.style.left = `${state.seamPositionPercent}%`;
        dividerRef.current.style.opacity =
          state.revealPercent > 2 && state.revealPercent < 98 ? '1' : '0';
      }
      if (pctTextRef.current) {
        pctTextRef.current.textContent = `${Math.round(state.revealPercent)}%`;
      }
    },
    [isRtl]
  );

  const startTransformationReel = useCallback(() => {
    reelTlRef.current?.kill();

    const proxy = { val: 0 };
    applyRoomProgress(0);
    if (roomZoomRef.current) {
      gsap.set(roomZoomRef.current, { scale: 1.06, force3D: true });
    }

    const tl = gsap.timeline({
      repeat: -1,
      repeatDelay: 0.9,
    });

    tl.to(proxy, {
      val: 1,
      duration: 2.0,
      ease: 'power2.inOut',
      onUpdate: () => applyRoomProgress(proxy.val),
    })
      .to(
        roomZoomRef.current,
        { scale: 1, duration: 2.2, ease: 'power2.out', force3D: true },
        0
      )
      .to(proxy, {
        val: 0,
        duration: 1.45,
        delay: 2.2,
        ease: 'power2.inOut',
        onUpdate: () => applyRoomProgress(proxy.val),
      })
      .to(
        roomZoomRef.current,
        { scale: 1.06, duration: 1.45, ease: 'power2.inOut', force3D: true },
        '<'
      );

    reelTlRef.current = tl;
  }, [applyRoomProgress]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      applyRoomProgress(0);
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 76%',
        once: true,
        onEnter: () => {
          if (!manualOverrideRef.current) {
            startTransformationReel();
          }
        },
      });

      return () => {
        trigger.kill();
        reelTlRef.current?.kill();
      };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      applyRoomProgress(1);
    });

    return () => {
      reelTlRef.current?.kill();
      mm.revert();
    };
  }, [language, isRtl, applyRoomProgress, startTransformationReel]);

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;

    manualOverrideRef.current = true;
    reelTlRef.current?.kill();
    const rawRatio = isRtl
      ? (rect.right - clientX) / rect.width
      : (clientX - rect.left) / rect.width;
    applyRoomProgress(Math.max(0.05, Math.min(0.96, rawRatio)));
  };

  const handleReplay = () => {
    manualOverrideRef.current = false;
    startTransformationReel();
  };

  const initialState = computeWallTransformMask(0, isRtl);

  return (
    <section
      ref={sectionRef}
      id="brand-intro"
      aria-label={language === 'ar' ? 'المشهد السادس — مقارنة قبل وبعد للغرفة الكاملة' : 'Scene 6 — Before & After Luxury Interior'}
      className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F5EFE4] text-[#2A0B10] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full space-y-5 sm:space-y-7">
        {/* Concise Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#4A101B]/15">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-8 h-[1.5px] bg-[#B6975B]" />
              <span className="font-serif-luxury text-xs ltr:tracking-[0.22em] rtl:tracking-normal text-[#4A101B] uppercase font-bold">
                {language === 'ar' ? 'المشهد السادس · قبل وبعد' : 'SCENE 06 · BEFORE & AFTER'}
              </span>
            </div>

            <h2 className="font-serif-luxury text-2xl sm:text-4xl lg:text-5xl font-bold text-[#4A101B] ltr:leading-[1.15] rtl:leading-[1.28]">
              {language === 'ar'
                ? 'من جدار فارغ إلى مساحة متكاملة.'
                : 'From Plain Space to Curated Luxury.'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-arabic-luxury text-[#4A101B]/85">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#9c7b3c] shrink-0" aria-hidden="true" />
              <span>{language === 'ar' ? 'معاينة وتركيب في عمّان' : 'Amman On-Site Execution'}</span>
            </span>
            <span aria-hidden="true" className="text-[#4A101B]/30">
              ·
            </span>
            <span ref={pctTextRef} dir="ltr" className="font-mono tabular-nums font-bold text-[#4A101B]">
              0%
            </span>
            <button
              type="button"
              onClick={handleReplay}
              title={language === 'ar' ? 'إعادة العرض التلقائي' : 'Replay Transformation Reel'}
              aria-label={language === 'ar' ? 'إعادة العرض التلقائي' : 'Replay Transformation Reel'}
              className="w-7 h-7 rounded-lg bg-[#4A101B]/10 hover:bg-[#4A101B] text-[#4A101B] hover:text-[#FFFDF8] flex items-center justify-center transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Full-Room Auto-Playing Transformation Stage */}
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
          className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/8.2] w-full rounded-3xl overflow-hidden border border-[#B6975B]/45 shadow-2xl select-none touch-pan-y cursor-ew-resize bg-[#D8CFC2]"
        >
          <div ref={roomZoomRef} className="w-full h-full relative will-change-transform">
            {/* BEFORE: Bare Unfinished White Wall Classic Salon */}
            <div className="absolute inset-0">
              <SmartImage
                src={classicSalonPair.beforeImage || classicSalonPair.image}
                loading="eager"
                alt={
                  language === 'ar'
                    ? `${classicSalonPair.nameAr} — قبل التحول`
                    : `${classicSalonPair.nameEn} — Before transformation`
                }
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute top-4 end-4 sm:top-5 sm:end-5 px-3 py-1 rounded-full bg-[#2A0B10]/85 text-[#F5EFE4] text-[11px] font-arabic-luxury font-semibold backdrop-blur-sm">
                {language === 'ar' ? 'قبل · جدران بيضاء' : 'BEFORE'}
              </span>
            </div>

            {/* AFTER: Fully Styled Luxury Interior */}
            <div
              ref={afterLayerRef}
              style={{ clipPath: initialState.clipPathInset }}
              className="absolute inset-0 will-change-[clip-path]"
            >
              <SmartImage
                src={classicSalonPair.image}
                loading="eager"
                alt={language === 'ar' ? classicSalonPair.nameAr : classicSalonPair.nameEn}
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute top-4 start-4 sm:top-5 sm:start-5 px-3 py-1 rounded-full bg-[#B6975B] text-[#2A0B10] text-[11px] font-arabic-luxury font-bold shadow-md">
                {language === 'ar' ? 'بعد · لمسة استيتيه' : 'AFTER'}
              </span>
            </div>

            {/* Golden Divider & Handle */}
            <div
              ref={dividerRef}
              aria-hidden="true"
              style={{
                left: `${initialState.seamPositionPercent}%`,
                opacity: 0,
              }}
              className="absolute inset-y-0 w-[2px] bg-[#DFC487] shadow-[0_0_20px_rgba(182,151,91,0.9)] -translate-x-1/2 pointer-events-none z-10"
            >
              <div className="hidden sm:flex absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#2A0B10] border-2 border-[#B6975B] text-[#B6975B] items-center justify-center shadow-xl">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
