import React, { useRef, useEffect } from 'react';
import { Language } from '../types';
import { BRAND_VALUES } from '../data/istatiehData';
import { ScrollTextReveal } from './MotionPrimitives';
import { gsap } from '../utils/gsapSetup';

interface WhyIstatiehProps {
  language: Language;
}

export const WhyIstatieh: React.FC<WhyIstatiehProps> = ({ language }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>('.brand-value-card');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 85%',
                once: true,
              },
            }
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [language]);

  return (
    <section
      ref={sectionRef}
      id="why-istatieh"
      className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#4A101B] text-[#F5EFE4] relative overflow-hidden border-y border-[#B6975B]/25"
    >
      <div className="mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-2.5">
          <span className="font-serif-luxury text-xs ltr:tracking-[0.25em] rtl:tracking-normal text-[#B6975B] uppercase font-bold block">
            {language === 'ar' ? 'قيم العمل والجودة' : 'WHY ISTATIEH DECOR?'}
          </span>
          <ScrollTextReveal
            as="h2"
            key={`why-heading-${language}`}
            text={language === 'ar' ? 'معايير الدقة والذوق الرفيع' : 'Craftsmanship & Personalized Care'}
            className={`font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold ltr:tracking-tight rtl:tracking-normal text-[#FFFDF8] ltr:leading-tight rtl:leading-[1.28] ${
              language === 'ar' ? 'font-arabic-luxury' : ''
            }`}
          />
        </div>

        {/* Clean 4-Column Architectural Hairline Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-s border-[#B6975B]/25 rounded-2xl overflow-hidden bg-[#2A0B10]/35"
        >
          {BRAND_VALUES.map((val) => (
            <article
              key={val.number}
              className="brand-value-card h-full p-6 sm:p-7 border-b border-e border-[#B6975B]/25 flex flex-col justify-between gap-6 hover:bg-[#2A0B10]/55 transition-colors duration-300"
            >
              <span
                dir="ltr"
                style={{ unicodeBidi: 'isolate' }}
                className="font-mono tabular-nums text-2xl font-bold text-[#B6975B]"
              >
                {val.number}
              </span>

              <div className="space-y-2">
                <h3 className="font-serif-luxury text-lg font-bold text-[#FFFDF8] leading-snug">
                  {language === 'ar' ? val.titleAr : val.titleEn}
                </h3>
                <p className="text-xs text-[#F5EFE4]/78 font-arabic-luxury leading-relaxed">
                  {language === 'ar' ? val.descAr : val.descEn}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
