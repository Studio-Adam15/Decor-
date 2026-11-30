import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Paintbrush, RotateCcw } from 'lucide-react';
import { Language } from '../types';
import { WALLPAPERS } from '../data/istatiehData';
import { SmartImage } from './SmartImage';
import { gsap, ScrollTrigger } from '../utils/gsapSetup';

interface PaintRevealSceneProps {
  language: Language;
}

const FINISH_PALETTES = [
  {
    id: 'rose-velvet',
    labelAr: 'وردي عتيق ناعم',
    labelEn: 'Antique Rose',
    swatch: '#C28285',
    overlayTint: 'rgba(194, 130, 133, 0.22)',
  },
  {
    id: 'burgundy-silk',
    labelAr: 'عنابي ملكي دافئ',
    labelEn: 'Royal Burgundy',
    swatch: '#5E1826',
    overlayTint: 'rgba(74, 16, 27, 0.28)',
  },
  {
    id: 'travertine-ivory',
    labelAr: 'بيج حجري كريمي',
    labelEn: 'Warm Ivory Stone',
    swatch: '#D4BFA4',
    overlayTint: 'rgba(212, 191, 164, 0.2)',
  },
];

export const PaintRevealScene: React.FC<PaintRevealSceneProps> = ({ language }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const paintLayerRef = useRef<HTMLDivElement | null>(null);
  const rollerGlowRef = useRef<HTMLDivElement | null>(null);
  const pctTextRef = useRef<HTMLSpanElement | null>(null);
  const sweepTweenRef = useRef<gsap.core.Tween | null>(null);
  const cycleTimerRef = useRef<gsap.core.Tween | null>(null);
  const manualOverrideRef = useRef(false);
  const activeIdxRef = useRef(0);
  const lastPctRef = useRef(-1);

  const [activeFinish, setActiveFinish] = useState(FINISH_PALETTES[0]);

  const rosePair = WALLPAPERS.find((w) => w.id === 'wp-rose-damask') || WALLPAPERS[WALLPAPERS.length - 1];
  const isRtl = language === 'ar';

  const applyPaintProgress = useCallback(
    (progress: number) => {
      const sweepPct = Math.round(progress * 100);
      const lead = Math.min(108, progress * 115);
      const trail = Math.max(-8, lead - 18);

      if (paintLayerRef.current) {
        paintLayerRef.current.style.clipPath = isRtl
          ? `polygon(${100 - lead}% 0%, 100% 0%, 100% 100%, ${100 - trail}% 100%)`
          : `polygon(0% 0%, ${lead}% 0%, ${trail}% 100%, 0% 100%)`;
      }
      if (rollerGlowRef.current) {
        const brushLeftPct = isRtl
          ? Math.max(2, Math.min(98, 100 - sweepPct))
          : Math.max(2, Math.min(98, sweepPct));
        rollerGlowRef.current.style.left = `${brushLeftPct}%`;
        rollerGlowRef.current.style.opacity = sweepPct > 2 && sweepPct < 96 ? '1' : '0';
      }
      if (sweepPct !== lastPctRef.current && pctTextRef.current) {
        lastPctRef.current = sweepPct;
        pctTextRef.current.textContent = `${sweepPct}%`;
      }
    },
    [isRtl]
  );

  const runFinishSweep = useCallback(
    (idx: number, autoContinue: boolean) => {
      sweepTweenRef.current?.kill();
      cycleTimerRef.current?.kill();

      const safeIdx = idx % FINISH_PALETTES.length;
      activeIdxRef.current = safeIdx;
      setActiveFinish(FINISH_PALETTES[safeIdx]);

      const proxy = { val: 0 };
      applyPaintProgress(0);

      sweepTweenRef.current = gsap.to(proxy, {
        val: 1,
        duration: 1.5,
        ease: 'power2.inOut',
        onUpdate: () => applyPaintProgress(proxy.val),
        onComplete: () => {
          if (!autoContinue || manualOverrideRef.current) return;
          cycleTimerRef.current = gsap.delayedCall(2.3, () => {
            if (!manualOverrideRef.current) {
              runFinishSweep((safeIdx + 1) % FINISH_PALETTES.length, true);
            }
          });
        },
      });
    },
    [applyPaintProgress]
  );

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      applyPaintProgress(0);
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 76%',
        once: true,
        onEnter: () => {
          if (!manualOverrideRef.current) {
            runFinishSweep(activeIdxRef.current, true);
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
      applyPaintProgress(1);
    });

    return () => {
      sweepTweenRef.current?.kill();
      cycleTimerRef.current?.kill();
      mm.revert();
    };
  }, [language, isRtl, applyPaintProgress, runFinishSweep]);

  const handleSelectFinish = (palette: (typeof FINISH_PALETTES)[number], idx: number) => {
    manualOverrideRef.current = true;
    activeIdxRef.current = idx;
    setActiveFinish(palette);
    runFinishSweep(idx, false);
  };

  const handleReplay = () => {
    manualOverrideRef.current = false;
    runFinishSweep(activeIdxRef.current, true);
  };

  const initialClipPath = isRtl
    ? 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)'
    : 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)';

  return (
    <section
      ref={sectionRef}
      id="paint-reveal"
      aria-label={language === 'ar' ? 'المشهد الرابع — إكساء الألوان والتشطيبات' : 'Scene 4 — Paint & Finish Reveal'}
      className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F5EFE4] text-[#2A0B10] border-b border-[#B6975B]/30 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        {/* Visual Paint Sweep Canvas (7 cols on desktop, top on mobile) */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] sm:aspect-[5/4] rounded-3xl overflow-hidden border border-[#B6975B]/45 shadow-2xl bg-[#D8CFC2]">
            {/* Bare Neutral Plaster Base Wall */}
            <SmartImage
              src={rosePair.beforeImage || rosePair.image}
              loading="eager"
              alt={
                language === 'ar'
                  ? 'جدار محايد قبل طلاء وتكسية اللون'
                  : 'Bare architectural wall prior to surface color application'
              }
              className="w-full h-full object-cover object-center"
            />

            {/* Spreading Color / Textured Damask Finish Layer */}
            <div
              ref={paintLayerRef}
              style={{ clipPath: initialClipPath }}
              className="absolute inset-0 will-change-[clip-path]"
            >
              <SmartImage
                src={rosePair.image}
                loading="eager"
                alt={language === 'ar' ? rosePair.nameAr : rosePair.nameEn}
                className="w-full h-full object-cover object-center"
              />
              {/* Atmospheric Finish Tint Layer */}
              <div
                aria-hidden="true"
                style={{ backgroundColor: activeFinish.overlayTint }}
                className="absolute inset-0 mix-blend-multiply transition-colors duration-500"
              />
            </div>

            {/* Subtle Diagonal Brush Light Edge */}
            <div
              ref={rollerGlowRef}
              aria-hidden="true"
              style={{
                left: isRtl ? '98%' : '2%',
                opacity: 0,
              }}
              className="absolute inset-y-0 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#FFFDF8]/40 to-transparent blur-sm pointer-events-none transition-opacity duration-200"
            />

            {/* Finish Caption Badge */}
            <div className="absolute bottom-3 start-3 sm:bottom-5 sm:start-5 z-10 px-3.5 py-2 rounded-xl bg-[#2A0B10]/85 backdrop-blur-md border border-[#B6975B]/35 text-[#FFFDF8] pointer-events-none">
              <div className="flex items-center gap-2 text-[11px] font-arabic-luxury text-[#B6975B] font-semibold">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full border border-white/40"
                  style={{ backgroundColor: activeFinish.swatch }}
                />
                <span>{language === 'ar' ? activeFinish.labelAr : activeFinish.labelEn}</span>
              </div>
              <span className="font-serif-luxury text-xs sm:text-sm font-bold block mt-0.5">
                {language === 'ar' ? 'تدرج لوني بملمس ناعم' : 'Textured Architectural Finish'}
              </span>
            </div>
          </div>
        </div>

        {/* Narrative & Finish Palette Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5 text-xs font-arabic-luxury text-[#4A101B] font-bold">
              <Paintbrush className="w-3.5 h-3.5 text-[#9c7b3c] shrink-0" aria-hidden="true" />
              <span className="uppercase ltr:tracking-[0.2em] rtl:tracking-normal">
                {language === 'ar' ? 'المشهد الرابع · انسياب الألوان' : 'SCENE 04 · COLOR & FINISH REVEAL'}
              </span>
            </div>

            <h2 className="font-serif-luxury text-2xl sm:text-4xl lg:text-[2.7rem] font-bold text-[#4A101B] ltr:leading-[1.15] rtl:leading-[1.28]">
              {language === 'ar' ? 'لون دافئ يكسو الجدار بهدوء.' : 'Pigment & Texture Unfolding.'}
            </h2>

            <p className="text-xs sm:text-sm text-[#2A0B10]/80 font-arabic-luxury leading-relaxed">
              {language === 'ar'
                ? 'ينتشر اللون والملمس المخملي تلقائياً عبر الجدار ليمنح الغرفة دفئاً متوازناً.'
                : 'Watch color and tactile relief unfold automatically across the bare architectural wall.'}
            </p>
          </div>

          {/* Interactive Finish Swatch Selector */}
          <div className="space-y-2">
            <span className="text-[11px] font-arabic-luxury text-[#4A101B]/75 font-semibold block">
              {language === 'ar' ? 'اختر درجة التشطيب:' : 'Select Finish Tone:'}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {FINISH_PALETTES.map((palette, idx) => {
                const isSelected = activeFinish.id === palette.id;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectFinish(palette, idx)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 min-h-[44px] ${
                      isSelected
                        ? 'bg-[#4A101B] border-[#4A101B] text-[#FFFDF8] shadow-md'
                        : 'bg-white/60 border-[#4A101B]/15 text-[#2A0B10] hover:border-[#4A101B]/45'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-5 h-5 rounded-full border border-white/50 shadow-inner"
                      style={{ backgroundColor: palette.swatch }}
                    />
                    <span className="text-[11px] font-arabic-luxury font-semibold leading-tight">
                      {language === 'ar' ? palette.labelAr : palette.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Coverage Readout & Replay */}
          <div className="pt-3 border-t border-[#4A101B]/15 flex items-center justify-between text-xs font-arabic-luxury text-[#4A101B]/80">
            <span>{language === 'ar' ? 'اكتمال الإكساء اللوني' : 'Finish Coverage'}</span>
            <div className="flex items-center gap-2.5">
              <span ref={pctTextRef} dir="ltr" className="font-mono tabular-nums font-bold text-[#4A101B]">
                0%
              </span>
              <button
                type="button"
                onClick={handleReplay}
                title={language === 'ar' ? 'إعادة العرض التلقائي' : 'Replay Finish Reel'}
                aria-label={language === 'ar' ? 'إعادة العرض التلقائي' : 'Replay Finish Reel'}
                className="w-7 h-7 rounded-lg bg-[#4A101B]/10 hover:bg-[#4A101B] text-[#4A101B] hover:text-[#FFFDF8] flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
