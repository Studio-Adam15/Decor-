import React, { useRef, useEffect, useState } from 'react';
import { ArrowDown, MessageCircle, Phone, MapPin } from 'lucide-react';
import { Language } from '../types';
import { BUSINESS_CONFIG } from '../data/istatiehData';
import burgundyDraperyImg from '../assets/images/istatieh_burgundy_drapery_1793184079157.jpg';
import { SmartImage } from './SmartImage';
import { IstatiehLogo } from './IstatiehLogo';
import { gsap } from '../utils/gsapSetup';

interface HeroSectionProps {
  language: Language;
  onExplore: () => void;
  onContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onExplore,
  onContact,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftCurtainRef = useRef<HTMLDivElement | null>(null);
  const rightCurtainRef = useRef<HTMLDivElement | null>(null);
  const curtainCrestRef = useRef<HTMLDivElement | null>(null);
  const bgImageRef = useRef<HTMLDivElement | null>(null);
  const parallaxContentRef = useRef<HTMLDivElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);
  const hasPlayedIntroRef = useRef(false);
  const [curtainOpened, setCurtainOpened] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (!hasPlayedIntroRef.current) {
          hasPlayedIntroRef.current = true;
          gsap.set(leftCurtainRef.current, { xPercent: 0, scaleX: 1, transformOrigin: 'left center', force3D: true });
          gsap.set(rightCurtainRef.current, { xPercent: 0, scaleX: 1, transformOrigin: 'right center', force3D: true });
          gsap.set(curtainCrestRef.current, { opacity: 1, y: 0, scale: 1, force3D: true });
          gsap.set(heroContentRef.current, { opacity: 0, y: 18, force3D: true });
          gsap.set(bgImageRef.current, { scale: 1.1, yPercent: 0, force3D: true });

          const introTl = gsap.timeline({
            onComplete: () => {
              setCurtainOpened(true);
            },
          });
          introTlRef.current = introTl;

          introTl
            .to(curtainCrestRef.current, {
              scale: 1.03,
              duration: 0.3,
              ease: 'power2.out',
            })
            .to(
              curtainCrestRef.current,
              {
                opacity: 0,
                y: -22,
                duration: 0.42,
                ease: 'power2.inOut',
              },
              0.3
            )
            .to(
              leftCurtainRef.current,
              {
                xPercent: -102,
                scaleX: 0.72,
                duration: 1.32,
                ease: 'power4.inOut',
                force3D: true,
                onStart: () => setCurtainOpened(true),
              },
              0.36
            )
            .to(
              rightCurtainRef.current,
              {
                xPercent: 102,
                scaleX: 0.72,
                duration: 1.32,
                ease: 'power4.inOut',
                force3D: true,
              },
              0.36
            )
            .to(
              bgImageRef.current,
              {
                scale: 1.01,
                duration: 1.4,
                ease: 'power3.out',
                force3D: true,
              },
              0.38
            )
            .to(
              heroContentRef.current,
              {
                opacity: 1,
                y: 0,
                duration: 0.9,
                ease: 'power3.out',
                force3D: true,
              },
              0.68
            );
        } else {
          gsap.set([leftCurtainRef.current, rightCurtainRef.current], {
            xPercent: (i) => (i === 0 ? -102 : 102),
            scaleX: 0.72,
          });
          gsap.set(curtainCrestRef.current, { opacity: 0 });
          gsap.set(heroContentRef.current, { opacity: 1, y: 0 });
          setCurtainOpened(true);
        }

        // Continuous Scroll-Driven Parallax Depth into Scene 2 (isolated on outer wrapper)
        gsap.fromTo(
          bgImageRef.current,
          { yPercent: 0 },
          {
            yPercent: 12,
            scale: 1.08,
            ease: 'none',
            force3D: true,
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );

        gsap.fromTo(
          parallaxContentRef.current,
          { y: 0, opacity: 1 },
          {
            y: -30,
            opacity: 0.25,
            ease: 'none',
            force3D: true,
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: '25% top',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      hasPlayedIntroRef.current = true;
      gsap.set([leftCurtainRef.current, rightCurtainRef.current], {
        xPercent: (i) => (i === 0 ? -104 : 104),
      });
      gsap.set(curtainCrestRef.current, { opacity: 0 });
      gsap.set(heroContentRef.current, { opacity: 1, y: 0 });
      gsap.set(parallaxContentRef.current, { opacity: 1, y: 0 });
      setCurtainOpened(true);
    });

    return () => {
      introTlRef.current?.kill();
      mm.revert();
    };
  }, []);

  const handleSkipIntro = () => {
    if (introTlRef.current) {
      introTlRef.current.progress(1);
    }
    setCurtainOpened(true);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label={language === 'ar' ? 'المشهد الأول — افتتاح الستائر' : 'Scene 1 — Curtain Opening'}
      className="relative h-screen min-h-[600px] flex flex-col justify-between pt-20 sm:pt-24 pb-6 sm:pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#2A0B10] text-[#F5EFE4]"
    >
      {/* Revealed Architectural Hero Interior Backdrop */}
      <div ref={bgImageRef} className="absolute inset-0 z-0 overflow-hidden will-change-transform">
        <SmartImage
          src={burgundyDraperyImg}
          alt={
            language === 'ar'
              ? 'ستائر مخمل عنابي فاخرة وورق جدران من استيتيه للديكور'
              : 'Istatieh Decor Royal Burgundy Drapery & Interior Finishes'
          }
          loading="eager"
          className="w-full h-full object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2A0B10] via-[#2A0B10]/55 to-[#2A0B10]/70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 rtl:bg-gradient-to-l ltr:bg-gradient-to-r from-[#2A0B10]/90 via-[#2A0B10]/50 to-transparent"
        />
      </div>

      {/* Main Unveiled Editorial Centerpiece */}
      <div
        ref={parallaxContentRef}
        className="mx-auto max-w-7xl w-full flex-1 flex flex-col justify-center relative z-10 py-6 will-change-[transform,opacity]"
      >
        <div ref={heroContentRef} className="max-w-3xl space-y-5 will-change-[transform,opacity]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-arabic-luxury text-[#B6975B]">
            <span className="uppercase ltr:tracking-[0.24em] rtl:tracking-normal font-bold">
              {language === 'ar' ? 'استيتيه للديكور والستائر' : 'ISTATIEH DECOR'}
            </span>
            <span aria-hidden="true" className="text-[#F5EFE4]/40">
              ·
            </span>
            <span className="text-[#F5EFE4]/85">
              {language === 'ar' ? 'عمّان، الأردن' : 'Amman, Jordan'}
            </span>
          </div>

          <h1
            className={`font-serif-luxury text-4xl sm:text-6xl lg:text-[4.4rem] font-bold ltr:tracking-tight rtl:tracking-normal text-[#FFFDF8] ltr:leading-[1.08] rtl:leading-[1.24] drop-shadow-md ${
              language === 'ar' ? 'font-arabic-luxury' : ''
            }`}
          >
            {language === 'ar' ? (
              <>
                الجمال يبدأ من <span className="text-[#B6975B]">التفاصيل.</span>
              </>
            ) : (
              <>
                BEAUTY LIVES IN THE <span className="text-[#B6975B]">DETAILS.</span>
              </>
            )}
          </h1>

          <p
            className={`text-base sm:text-xl text-[#F5EFE4]/90 max-w-xl font-light leading-relaxed ${
              language === 'ar' ? 'font-arabic-luxury' : 'font-sans-editorial'
            }`}
          >
            {language === 'ar'
              ? 'ورق جدران أوروبي وستائر تفصيل تمنح مساحتكم حضوراً استثنائياً.'
              : 'European wallcoverings and tailored drapery crafted for spaces of quiet distinction.'}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 py-3 rounded-xl bg-[#B6975B] hover:bg-[#c9aa6d] text-[#2A0B10] font-arabic-luxury font-bold text-xs transition-all duration-200 shadow-xl active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              <span>{language === 'ar' ? 'ابدأ الرحلة' : 'Explore Showroom'}</span>
              <ArrowDown className="w-4 h-4 stroke-[2.2] shrink-0" aria-hidden="true" />
            </button>

            <a
              href={BUSINESS_CONFIG.getWhatsAppUrl(language, 'general')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 rounded-xl bg-[#1C060B]/80 hover:bg-[#1C060B] border border-[#B6975B]/45 hover:border-[#B6975B] text-[#FFFDF8] font-arabic-luxury font-medium text-xs transition-all duration-200 backdrop-blur-sm active:scale-[0.98] whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
              <span>{language === 'ar' ? 'استشارة عبر واتساب' : 'WhatsApp Consultation'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Contact Strip */}
      <div className="mx-auto max-w-7xl w-full relative z-10 pt-4 pe-14 sm:pe-16 border-t border-[#B6975B]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-arabic-luxury text-[#F5EFE4]/85">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={BUSINESS_CONFIG.telUrl}
            className="inline-flex items-center gap-2 hover:text-[#B6975B] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#B6975B] shrink-0" aria-hidden="true" />
            <span
              dir="ltr"
              style={{ unicodeBidi: 'isolate' }}
              className="font-mono font-semibold tabular-nums"
            >
              {BUSINESS_CONFIG.phoneDisplay}
            </span>
          </a>

          <button
            type="button"
            onClick={onContact}
            className="inline-flex items-center gap-2 hover:text-[#B6975B] transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#B6975B] shrink-0" aria-hidden="true" />
            <span>
              {language === 'ar' ? 'حجز معاينة في موقعكم بعمان' : 'Book On-Site Visit in Amman'}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={onExplore}
          className="inline-flex items-center gap-2 text-[#B6975B] hover:text-[#FFFDF8] transition-colors cursor-pointer text-[11px] whitespace-nowrap"
        >
          <span>{language === 'ar' ? 'مرّر للمشهد التالي' : 'Scroll to Scene 02'}</span>
          <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>

      {/* SCENE 1 AUTOMATIC INTRO: Left & Right Sculpted Royal Burgundy Velvet Curtains */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[51%] z-20 bg-[#23070D] border-r-2 border-[#B6975B]/55 shadow-[24px_0_64px_rgba(0,0,0,0.85)] will-change-transform pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #160408 0px, #4A101B 22px, #681B2B 36px, #350B14 52px, #160408 70px), linear-gradient(180deg, rgba(0,0,0,0.28) 0%, transparent 25%, transparent 75%, rgba(0,0,0,0.45) 100%)',
        }}
      />

      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-[51%] z-20 bg-[#23070D] border-l-2 border-[#B6975B]/55 shadow-[-24px_0_64px_rgba(0,0,0,0.85)] will-change-transform pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #160408 0px, #350B14 18px, #681B2B 34px, #4A101B 48px, #160408 70px), linear-gradient(180deg, rgba(0,0,0,0.28) 0%, transparent 25%, transparent 75%, rgba(0,0,0,0.45) 100%)',
        }}
      />

      {/* Automatic Intro Crest (Clickable to Skip Immediately) */}
      <div
        ref={curtainCrestRef}
        onClick={handleSkipIntro}
        className={`absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center ${
          curtainOpened ? 'pointer-events-none' : 'pointer-events-auto cursor-pointer'
        }`}
      >
        <div className="space-y-4 max-w-md">
          <div className="mx-auto flex justify-center">
            <IstatiehLogo tone="dark-surface" size="lg" />
          </div>
          <div
            aria-hidden="true"
            className="w-24 h-[1px] mx-auto bg-gradient-to-r from-transparent via-[#B6975B] to-transparent"
          />
          <span className="block font-arabic-luxury text-xs text-[#F5EFE4]/75">
            {language === 'ar' ? 'عمّان · صالة العرض التفاعلية' : 'Amman · Interactive Showroom'}
          </span>
        </div>
      </div>
    </section>
  );
};
