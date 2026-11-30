import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Sun, Shield, MessageCircle } from 'lucide-react';
import { Language, CurtainItem } from '../types';
import { CURTAINS, BUSINESS_CONFIG } from '../data/istatiehData';
import { SmartImage } from './SmartImage';
import { gsap, ScrollTrigger } from '../utils/gsapSetup';

interface CurtainsSectionProps {
  language: Language;
  disablePin?: boolean;
}

const LIGHT_BLOCK_PERCENT: Record<string, number> = {
  sheer: 40,
  blackout: 100,
  classic: 85,
};

export const CurtainsSection: React.FC<CurtainsSectionProps> = ({ language }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const fabricStageRef = useRef<HTMLDivElement | null>(null);
  const panTweenRef = useRef<gsap.core.Tween | null>(null);
  const cycleTimerRef = useRef<gsap.core.Tween | null>(null);
  const manualPickRef = useRef(false);
  const activeIdxRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activeCurtain = CURTAINS[activeIndex] ?? CURTAINS[0];

  const animateSlideMotion = useCallback((idx: number, autoContinue: boolean) => {
    panTweenRef.current?.kill();
    cycleTimerRef.current?.kill();

    const safeIdx = idx % CURTAINS.length;
    activeIdxRef.current = safeIdx;
    setActiveIndex(safeIdx);

    if (fabricStageRef.current) {
      panTweenRef.current = gsap.fromTo(
        fabricStageRef.current,
        { opacity: 0.55, scale: 1.07, xPercent: -2.2, force3D: true },
        { opacity: 1, scale: 1, xPercent: 1.8, duration: 3.6, ease: 'sine.inOut', force3D: true }
      );
    }

    if (autoContinue && !manualPickRef.current) {
      cycleTimerRef.current = gsap.delayedCall(3.9, () => {
        if (!manualPickRef.current) {
          animateSlideMotion((safeIdx + 1) % CURTAINS.length, true);
        }
      });
    }
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 76%',
        once: true,
        onEnter: () => {
          if (!manualPickRef.current) {
            animateSlideMotion(activeIdxRef.current, true);
          }
        },
      });

      return () => {
        trigger.kill();
        panTweenRef.current?.kill();
        cycleTimerRef.current?.kill();
      };
    });

    return () => {
      panTweenRef.current?.kill();
      cycleTimerRef.current?.kill();
      mm.revert();
    };
  }, [language, animateSlideMotion]);

  const handleSelectCurtain = (idx: number) => {
    manualPickRef.current = true;
    panTweenRef.current?.kill();
    cycleTimerRef.current?.kill();
    activeIdxRef.current = idx;
    setActiveIndex(idx);

    if (fabricStageRef.current) {
      panTweenRef.current = gsap.fromTo(
        fabricStageRef.current,
        { opacity: 0.6, scale: 1.04, xPercent: 0, force3D: true },
        { opacity: 1, scale: 1, xPercent: 0, duration: 0.65, ease: 'power2.out', force3D: true }
      );
    }
  };

  const getCurtainsWhatsAppHref = (curt: CurtainItem) => {
    const text =
      language === 'ar'
        ? `مرحباً استيتيه للديكور، أود الاستفسار عن تفصيل وقياس ستائر: "${curt.nameAr}".`
        : `Hello Istatieh Decor, I would like to inquire about bespoke tailoring for: "${curt.nameEn}".`;
    return `https://wa.me/${BUSINESS_CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`;
  };

  const lightPercent = LIGHT_BLOCK_PERCENT[activeCurtain.type] ?? 75;

  return (
    <section
      ref={sectionRef}
      id="curtain-collection"
      aria-label={language === 'ar' ? 'المشهد الخامس — عرض الستائر والأقمشة' : 'Scene 5 — Curtain & Fabric Showcase'}
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#1C060B] text-[#F5EFE4] relative overflow-hidden border-y border-[#B6975B]/20"
    >
      <div className="mx-auto max-w-7xl w-full relative z-10">
        {/* Concise Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-8 pb-4 sm:pb-5 border-b border-[#B6975B]/20">
          <div className="space-y-1">
            <span className="font-serif-luxury text-xs ltr:tracking-[0.25em] rtl:tracking-normal text-[#B6975B] uppercase font-bold block">
              {language === 'ar' ? 'المشهد الخامس · الستائر والأقمشة' : 'SCENE 05 · CURTAINS & TEXTILES'}
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-4xl lg:text-5xl font-bold text-[#FFFDF8] ltr:leading-tight rtl:leading-[1.28]">
              {language === 'ar'
                ? 'حركة القماش وانسيابية التفاصيل'
                : 'Drapery Movement & Tactile Weaves'}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#F5EFE4]/78 max-w-sm font-arabic-luxury leading-relaxed">
            {language === 'ar'
              ? 'عرض تلقائي ينساب بين الشيفون الخفيف والمخمل المعتم والجاكار المطرز.'
              : 'Continuous showcase gliding across sheer linen, blackout velvet, and embroidered jacquard.'}
          </p>
        </div>

        {/* Interactive Split Drapery Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-stretch">
          {/* Interactive Fabric Tabs & Live Telemetry (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3 sm:gap-4 order-2 lg:order-1">
            <div className="space-y-2">
              {CURTAINS.map((curt, idx) => {
                const isSelected = activeIndex === idx;
                return (
                  <button
                    key={curt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectCurtain(idx)}
                    className={`relative w-full text-start px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#2A0B10] border-[#B6975B] shadow-xl'
                        : 'bg-[#2A0B10]/45 border-white/10 hover:border-[#B6975B]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-0.5">
                      <span className="text-[11px] font-arabic-luxury text-[#B6975B] font-semibold">
                        {language === 'ar' ? curt.typeLabelAr : curt.typeLabelEn}
                      </span>
                      <span
                        dir="ltr"
                        className="font-mono tabular-nums text-[11px] text-[#F5EFE4]/70"
                      >
                        {LIGHT_BLOCK_PERCENT[curt.type] ?? 75}%
                      </span>
                    </div>
                    <h3 className="font-serif-luxury text-sm sm:text-lg font-bold text-[#FFFDF8] leading-snug">
                      {language === 'ar' ? curt.nameAr : curt.nameEn}
                    </h3>
                  </button>
                );
              })}
            </div>

            {/* Light Control & Direct WhatsApp */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#2A0B10]/85 border border-[#B6975B]/25 space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-arabic-luxury">
                  <span className="inline-flex items-center gap-1.5 text-[#F5EFE4]/85">
                    <Sun className="w-3.5 h-3.5 text-[#B6975B] shrink-0" aria-hidden="true" />
                    <span>{language === 'ar' ? 'نسبة العزل والخصوصية' : 'Light & Privacy'}</span>
                  </span>
                  <span dir="ltr" className="font-mono tabular-nums font-bold text-[#B6975B]">
                    {lightPercent}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    style={{ width: `${lightPercent}%` }}
                    className="h-full bg-[#B6975B] rounded-full transition-all duration-500 ease-out"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-arabic-luxury text-[#F5EFE4]/80 pt-1 border-t border-white/10">
                <Shield className="w-3.5 h-3.5 text-[#B6975B] shrink-0" aria-hidden="true" />
                <span className="truncate">{language === 'ar' ? activeCurtain.fabricAr : activeCurtain.fabricEn}</span>
              </div>

              <a
                href={getCurtainsWhatsAppHref(activeCurtain)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[#B6975B] hover:bg-[#c9aa6d] text-[#2A0B10] font-arabic-luxury font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'ar'
                    ? `حجز معاينة وقياس: ${activeCurtain.typeLabelAr}`
                    : `Book Measurement: ${activeCurtain.typeLabelEn}`}
                </span>
              </a>
            </div>
          </div>

          {/* Flowing Curtain Photography Stage (7 cols) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex">
            <div className="relative w-full aspect-[16/10] sm:aspect-[5/4] lg:min-h-[440px] rounded-3xl overflow-hidden border border-[#B6975B]/35 shadow-2xl bg-[#2A0B10]">
              <div ref={fabricStageRef} className="w-full h-full will-change-transform">
                <SmartImage
                  src={activeCurtain.image}
                  loading="eager"
                  alt={language === 'ar' ? activeCurtain.nameAr : activeCurtain.nameEn}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C060B]/80 via-transparent to-transparent pointer-events-none"
              />

              <div className="absolute bottom-3 start-3 sm:bottom-5 sm:start-5 z-10 pointer-events-none">
                <div className="px-3.5 py-2 rounded-xl bg-[#1C060B]/82 backdrop-blur-md border border-[#B6975B]/30 text-[#FFFDF8]">
                  <span className="text-[10px] font-arabic-luxury text-[#B6975B] font-semibold block">
                    {language === 'ar' ? activeCurtain.lightFilteringAr : activeCurtain.lightFilteringEn}
                  </span>
                  <span className="font-serif-luxury text-xs sm:text-base font-bold">
                    {language === 'ar' ? activeCurtain.nameAr : activeCurtain.nameEn}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
