import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { Language } from '../types';
import { MATERIAL_STORIES } from '../data/istatiehData';
import { SmartImage } from './SmartImage';
import { ScrollTextReveal } from './MotionPrimitives';

interface MaterialStoriesProps {
  language: Language;
}

export const MaterialStories: React.FC<MaterialStoriesProps> = ({ language }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      ref={sectionRef}
      id="materials-gallery"
      className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#2A0B10] text-[#F5EFE4] relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl relative z-10">
        {/* Concise Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-[#B6975B]/20">
          <div className="space-y-2.5">
            <span className="font-serif-luxury text-xs ltr:tracking-[0.25em] rtl:tracking-normal text-[#B6975B] uppercase font-bold block">
              {language === 'ar' ? 'قصص الخامات والنسيج' : 'MATERIAL STORIES'}
            </span>
            <ScrollTextReveal
              as="h2"
              key={`materials-heading-${language}`}
              text={
                language === 'ar'
                  ? 'جمالية الملمس وعمق الألوان'
                  : 'The Tactile Poetry of Weave & Surface'
              }
              className={`font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold ltr:tracking-tight rtl:tracking-normal text-[#FFFDF8] ltr:leading-tight rtl:leading-[1.28] ${
                language === 'ar' ? 'font-arabic-luxury' : ''
              }`}
            />
          </div>

          <p className="text-xs sm:text-sm text-[#F5EFE4]/78 max-w-sm font-arabic-luxury leading-relaxed">
            {language === 'ar'
              ? 'نظرة مقربة على حياكة الأقمشة ونقوش ورق الجدران البارزة.'
              : 'Macro perspectives highlighting textile weaves and tactile wallcovering surfaces.'}
          </p>
        </div>

        {/* Dual Parallax Material Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {MATERIAL_STORIES.map((story) => (
            <article
              key={story.id}
              className="group rounded-2xl overflow-hidden bg-[#1C060B]/65 border border-[#B6975B]/20 hover:border-[#B6975B]/55 transition-colors duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-16/10 w-full overflow-hidden bg-[#1C060B]">
                <motion.div
                  style={{ y: prefersReducedMotion ? 0 : imageParallaxY }}
                  className="w-full h-[112%] -mt-[6%] will-change-transform"
                >
                  <SmartImage
                    src={story.image}
                    alt={language === 'ar' ? story.titleAr : story.titleEn}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1C060B]/70 via-transparent to-transparent"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-3">
                <div className="flex items-center gap-2 text-xs font-serif-luxury text-[#B6975B] uppercase ltr:tracking-wider rtl:tracking-normal font-semibold">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{language === 'ar' ? story.subtitleAr : story.subtitleEn}</span>
                </div>

                <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#FFFDF8] leading-snug">
                  {language === 'ar' ? story.titleAr : story.titleEn}
                </h3>

                <p className="text-xs sm:text-sm text-[#F5EFE4]/78 font-arabic-luxury leading-relaxed">
                  {language === 'ar' ? story.descAr : story.descEn}
                </p>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4 text-xs font-arabic-luxury text-[#B6975B]">
                  <span>{language === 'ar' ? 'متوفر لدى استيتيه للديكور' : 'Curated at Istatieh Decor'}</span>
                  <span className="text-[11px] text-[#F5EFE4]/65 whitespace-nowrap">
                    {language === 'ar' ? 'عمّان، الأردن' : 'AMMAN, JORDAN'}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
