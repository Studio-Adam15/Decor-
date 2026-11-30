import React, { useRef, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { Language } from '../types';
import sheerHeroImg from '../assets/images/istatieh_luxury_sheer_curtains_1793184061007.jpg';
import { SmartImage } from './SmartImage';
import { gsap } from '../utils/gsapSetup';

interface CurtainRevealSceneProps {
  language: Language;
  onExploreCurtains: () => void;
}

export const CurtainRevealScene: React.FC<CurtainRevealSceneProps> = ({
  language,
  onExploreCurtains,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const leftSheerRef = useRef<HTMLDivElement | null>(null);
  const rightSheerRef = useRef<HTMLDivElement | null>(null);
  const sunlightLayerRef = useRef<HTMLDivElement | null>(null);
  const foregroundFrameRef = useRef<HTMLDivElement | null>(null);
  const introHintRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const pctTextRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        let lastPct = -1;

        gsap.set(bgLayerRef.current, { scale: 1.16, yPercent: 2, force3D: true });
        gsap.set(leftSheerRef.current, {
          xPercent: 0,
          scaleX: 1,
          transformOrigin: 'left center',
          force3D: true,
        });
        gsap.set(rightSheerRef.current, {
          xPercent: 0,
          scaleX: 1,
          transformOrigin: 'right center',
          force3D: true,
        });
        gsap.set(sunlightLayerRef.current, { opacity: 0.1, xPercent: -16, force3D: true });
        gsap.set(introHintRef.current, { opacity: 1, y: 0, force3D: true });
        gsap.set(
          [badgeRef.current, headlineRef.current, descRef.current, ctaRef.current],
          { opacity: 0, y: 24, force3D: true }
        );
        gsap.set(foregroundFrameRef.current, { opacity: 0, y: 28, scale: 0.96, force3D: true });
        gsap.set(progressBarRef.current, { scaleX: 0, force3D: true });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=130%',
            pin: true,
            scrub: 1.15,
            anticipatePin: 1,
            onUpdate: (self) => {
              const nextPct = Math.round(self.progress * 100);
              if (nextPct !== lastPct && pctTextRef.current) {
                lastPct = nextPct;
                pctTextRef.current.textContent = `${nextPct}%`;
              }
            },
          },
        });

        tl.to(
          introHintRef.current,
          {
            opacity: 0,
            y: -16,
            duration: 0.14,
            ease: 'power2.out',
            force3D: true,
          },
          0
        )
          .to(
            leftSheerRef.current,
            { xPercent: -94, scaleX: 0.46, duration: 0.56, ease: 'power2.inOut', force3D: true },
            0.04
          )
          .to(
            rightSheerRef.current,
            { xPercent: 94, scaleX: 0.46, duration: 0.56, ease: 'power2.inOut', force3D: true },
            0.04
          )
          .to(
            bgLayerRef.current,
            { scale: 1, yPercent: 0, duration: 0.95, ease: 'power1.out', force3D: true },
            0.04
          )
          .to(
            sunlightLayerRef.current,
            { opacity: 0.82, xPercent: 18, duration: 0.88, ease: 'power1.out', force3D: true },
            0.06
          )
          .to(
            badgeRef.current,
            { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', force3D: true },
            0.28
          )
          .to(
            headlineRef.current,
            { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', force3D: true },
            0.36
          )
          .to(
            descRef.current,
            { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out', force3D: true },
            0.46
          )
          .to(
            ctaRef.current,
            { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', force3D: true },
            0.56
          )
          .to(
            foregroundFrameRef.current,
            { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power2.out', force3D: true },
            0.62
          )
          .to(
            progressBarRef.current,
            { scaleX: 1, duration: 1, ease: 'none', force3D: true },
            0
          );
      }, sectionRef);

      return () => ctx.revert();
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(leftSheerRef.current, { xPercent: -94, scaleX: 0.46, transformOrigin: 'left center' });
      gsap.set(rightSheerRef.current, { xPercent: 94, scaleX: 0.46, transformOrigin: 'right center' });
      gsap.set(introHintRef.current, { opacity: 0 });
      gsap.set(
        [badgeRef.current, headlineRef.current, descRef.current, ctaRef.current, foregroundFrameRef.current],
        { opacity: 1, y: 0, scale: 1 }
      );
      if (pctTextRef.current) {
        pctTextRef.current.textContent = '100%';
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="curtain-reveal"
      aria-label={language === 'ar' ? 'المشهد الثاني — انكشاف التصميم الداخلي' : 'Scene 2 — Interior Reveal'}
      className="relative min-h-[100svh] bg-[#1C060B] text-[#F5EFE4] overflow-hidden flex items-center pt-20 pb-8 sm:py-24"
    >
      {/* Layer 1: Zooming & Parallaxed Sunlit Interior Photography */}
      <div ref={bgLayerRef} className="absolute inset-0 z-0 will-change-transform">
        <SmartImage
          src={sheerHeroImg}
          loading="eager"
          alt={
            language === 'ar'
              ? 'صالة معيشة فاخرة بستائر شيفون منسدلة ونور طبيعي'
              : 'Sunlit luxury living room with flowing linen curtains'
          }
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Layer 2: Dynamic Warm Daylight Sweep */}
      <div
        ref={sunlightLayerRef}
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none will-change-[transform,opacity]"
        style={{
          background:
            'radial-gradient(circle at 46% 34%, rgba(235, 206, 146, 0.45) 0%, rgba(182, 151, 91, 0.18) 42%, transparent 74%)',
        }}
      />

      {/* Contrast Scrim Over Room Photography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[4] bg-gradient-to-t from-[#1C060B]/90 via-[#1C060B]/58 to-[#1C060B]/68 pointer-events-none"
      />

      {/* Layer 3: Editorial Content + Architectural Depth Frame */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center">
        <div className="lg:col-span-7 space-y-3.5 sm:space-y-5">
          <div
            ref={badgeRef}
            className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#1C060B]/75 backdrop-blur-md border border-[#B6975B]/40 will-change-[transform,opacity]"
          >
            <span className="font-serif-luxury text-[11px] sm:text-xs ltr:tracking-[0.2em] rtl:tracking-normal text-[#DFC487] uppercase font-bold">
              {language === 'ar' ? 'المشهد الثاني · انكشاف المساحة' : 'SCENE 02 · INTERIOR REVEAL'}
            </span>
            <span ref={pctTextRef} dir="ltr" className="font-mono text-[11px] tabular-nums text-[#F5EFE4]/85">
              0%
            </span>
          </div>

          <h2
            ref={headlineRef}
            className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-bold text-[#FFFDF8] ltr:leading-[1.12] rtl:leading-[1.28] drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)] will-change-[transform,opacity]"
          >
            {language === 'ar' ? 'الضوء ينساب، والمكان يتنفس.' : 'Daylight Filtered to Perfection.'}
          </h2>

          <p
            ref={descRef}
            className="text-sm sm:text-lg text-[#FFFDF8]/92 font-arabic-luxury max-w-xl leading-relaxed drop-shadow-sm will-change-[transform,opacity]"
          >
            {language === 'ar'
              ? 'مرّر لتنسدل الستائر وتكشف مساحات مصممة بتوازن بين النور الطبيعي والخامات الدافئة.'
              : 'Scroll to glide open the drapery and uncover natural Jordanian sunlight.'}
          </p>

          <div ref={ctaRef} className="pt-1 will-change-[transform,opacity]">
            <button
              type="button"
              onClick={onExploreCurtains}
              className="min-h-[44px] inline-flex items-center gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-[#B6975B] hover:bg-[#c9aa6d] text-[#2A0B10] font-arabic-luxury font-bold text-xs transition-colors shadow-xl cursor-pointer"
            >
              <span>{language === 'ar' ? 'تصفّح تحوّل الجدران' : 'Continue to Wall Craft'}</span>
              <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Layered Architectural Window Framing Vignette */}
        <div
          ref={foregroundFrameRef}
          className="lg:col-span-5 will-change-[transform,opacity]"
        >
          <div className="glass-panel-dark p-4 sm:p-6 rounded-2xl sm:rounded-3xl space-y-2 sm:space-y-3 border border-[#B6975B]/35 shadow-2xl">
            <span className="text-[11px] font-arabic-luxury text-[#B6975B] font-semibold block">
              {language === 'ar' ? 'عمق الإضاءة والملمس' : 'ARCHITECTURAL DEPTH'}
            </span>
            <p className="font-serif-luxury text-sm sm:text-xl font-bold text-[#FFFDF8] leading-snug">
              {language === 'ar'
                ? 'انسدال من السقف حتى الأرضية مع تحكم دقيق بالخصوصية.'
                : 'Floor-to-ceiling proportions balancing daylight clarity and warm acoustic softness.'}
            </p>
            <div className="pt-2 sm:pt-3 border-t border-white/10 flex items-center justify-between text-xs font-arabic-luxury text-[#F5EFE4]/75">
              <span>{language === 'ar' ? 'كتان طبيعي وشيفون' : 'Natural Linen & Sheer'}</span>
              <span className="text-[#B6975B] font-semibold">
                {language === 'ar' ? 'عمّان، الأردن' : 'Amman, Jordan'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Layer 4 (In Front of Room & Text at 0%): Scroll-Parted Sculpted Architectural Velvet Curtains */}
      <div
        ref={leftSheerRef}
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[52%] z-[16] pointer-events-none will-change-transform border-r-2 border-[#B6975B]/60 shadow-[24px_0_56px_rgba(0,0,0,0.8)]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #1A060A 0px, #46121D 20px, #6E2130 34px, #350C15 50px, #1A060A 68px), linear-gradient(180deg, rgba(0,0,0,0.28) 0%, transparent 25%, transparent 75%, rgba(0,0,0,0.42) 100%)',
        }}
      />
      <div
        ref={rightSheerRef}
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-[52%] z-[16] pointer-events-none will-change-transform border-l-2 border-[#B6975B]/60 shadow-[-24px_0_56px_rgba(0,0,0,0.8)]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #1A060A 0px, #350C15 18px, #6E2130 34px, #46121D 48px, #1A060A 68px), linear-gradient(180deg, rgba(0,0,0,0.28) 0%, transparent 25%, transparent 75%, rgba(0,0,0,0.42) 100%)',
        }}
      />

      {/* Minimal Centered Scroll Prompt Over Closed Curtains (Fades Out Immediately as Curtains Part) */}
      <div
        ref={introHintRef}
        aria-hidden="true"
        className="absolute inset-0 z-[22] flex flex-col items-center justify-center px-6 text-center pointer-events-none will-change-[transform,opacity]"
      >
        <div className="px-5 py-3 rounded-2xl bg-[#1C060B]/75 border border-[#B6975B]/45 shadow-2xl space-y-1.5">
          <span className="block font-serif-luxury text-[11px] ltr:tracking-[0.22em] rtl:tracking-normal text-[#DFC487] uppercase font-bold">
            {language === 'ar' ? 'المشهد الثاني · انكشاف المساحة' : 'SCENE 02 · INTERIOR REVEAL'}
          </span>
          <div className="inline-flex items-center gap-2 text-xs font-arabic-luxury text-[#FFFDF8]/90">
            <span>{language === 'ar' ? 'مرّر لفتح الستائر' : 'Scroll to Part Curtains'}</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#B6975B] animate-bounce" />
          </div>
        </div>
      </div>

      {/* Timeline Progress Hairline */}
      <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-[2px] bg-white/10 z-20">
        <div
          ref={progressBarRef}
          className="h-full bg-[#B6975B] origin-left rtl:origin-right will-change-transform"
        />
      </div>
    </section>
  );
};
