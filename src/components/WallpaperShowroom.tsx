import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { Language, WallpaperItem } from '../types';
import { WALLPAPERS, BUSINESS_CONFIG } from '../data/istatiehData';
import { SmartImage } from './SmartImage';
import { ScrollTextReveal } from './MotionPrimitives';
import { gsap, ScrollTrigger } from '../utils/gsapSetup';

interface WallpaperShowroomProps {
  language: Language;
}

export const WallpaperShowroom: React.FC<WallpaperShowroomProps> = ({ language }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const categories = [
    { id: 'all', labelAr: 'الكل', labelEn: 'All' },
    { id: 'botanical', labelAr: 'نباتي فاخر', labelEn: 'Botanical' },
    { id: 'statement', labelAr: 'جداريات فنية', labelEn: 'Statement Murals' },
    { id: 'geometric', labelAr: 'هندسي معاصر', labelEn: 'Geometric' },
    { id: 'classic', labelAr: 'كلاسيكي راقي', labelEn: 'Classic' },
    { id: 'modern', labelAr: 'تكسيات ثلاثية الأبعاد', labelEn: '3D Finishes' },
  ];

  const filteredWallpapers =
    selectedCategory === 'all'
      ? WALLPAPERS
      : WALLPAPERS.filter((w) => w.category === selectedCategory);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>('.wp-showcase-card');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 84%',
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

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 280);
    return () => window.clearTimeout(timer);
  }, [selectedCategory]);

  const getWallpaperWhatsAppHref = (wp: WallpaperItem) => {
    const text =
      language === 'ar'
        ? `مرحباً استيتيه للديكور، أود الاستفسار عن توفر وسعر ورق الجدران: "${wp.nameAr}".`
        : `Hello Istatieh Decor, I would like to inquire about availability and pricing for wallpaper: "${wp.nameEn}".`;
    return `https://wa.me/${BUSINESS_CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`;
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const isRtl = language === 'ar';
    let nextIndex = index;

    if (e.key === 'ArrowRight') {
      nextIndex = isRtl
        ? (index - 1 + categories.length) % categories.length
        : (index + 1) % categories.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = isRtl
        ? (index + 1) % categories.length
        : (index - 1 + categories.length) % categories.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = categories.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    setSelectedCategory(categories[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      ref={sectionRef}
      id="wallpaper-collection"
      aria-label={language === 'ar' ? 'المشهد السابع — تشكيلة ورق الجدران' : 'Scene 7 — Product Showcase'}
      className="relative py-18 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#2A0B10] text-[#F5EFE4] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl relative z-10">
        {/* Concise Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 pb-7 border-b border-[#B6975B]/20">
          <div className="space-y-2">
            <span className="font-serif-luxury text-xs ltr:tracking-[0.25em] rtl:tracking-normal text-[#B6975B] uppercase font-bold block">
              {language === 'ar' ? 'المشهد السابع · تشكيلة ورق الجدران' : 'SCENE 07 · SIGNATURE WALLPAPERS'}
            </span>
            <ScrollTextReveal
              as="h2"
              key={`wallpaper-heading-${language}`}
              text={
                language === 'ar'
                  ? 'تألق الجدران ولمسات الفخامة'
                  : 'Tactile Textures & Architectural Murals'
              }
              className={`font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold ltr:tracking-tight rtl:tracking-normal text-[#FFFDF8] ltr:leading-tight rtl:leading-[1.28] ${
                language === 'ar' ? 'font-arabic-luxury' : ''
              }`}
            />
          </div>

          <p className="text-xs sm:text-sm text-[#F5EFE4]/78 max-w-sm font-arabic-luxury leading-relaxed">
            {language === 'ar'
              ? 'تشكيلة مختارة من ورق الجدران الأوروبي بتصاميم نباتية وهندسية وثلاثية الأبعاد.'
              : 'European wallcoverings spanning botanical, geometric, and 3D sculptural murals.'}
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={language === 'ar' ? 'تصفية تصنيفات ورق الجدران' : 'Filter wallpaper categories'}
          className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-[#1C060B]/70 border border-[#B6975B]/20 mb-10 text-xs font-arabic-luxury max-w-full"
        >
          {categories.map((cat, idx) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setSelectedCategory(cat.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative min-h-[40px] px-3.5 sm:px-4 py-2 rounded-xl transition-colors duration-200 cursor-pointer font-medium whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#2A0B10] font-bold'
                    : 'text-[#F5EFE4]/85 hover:text-[#FFFDF8] hover:bg-white/[0.05]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="wallpaper-category-active"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#B6975B]"
                  />
                )}
                <span className="relative z-10">{language === 'ar' ? cat.labelAr : cat.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Clean Gallery-Grade Product Grid (No Overlays or Before Buttons) */}
        <div
          ref={gridRef}
          role="tabpanel"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredWallpapers.map((wp) => (
              <motion.article
                key={wp.id}
                layout="position"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="wp-showcase-card group h-full rounded-2xl overflow-hidden bg-[#1C060B]/65 border border-[#B6975B]/20 hover:border-[#B6975B]/60 transition-all duration-300 flex flex-col justify-between min-w-0 hover:-translate-y-1"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C060B]">
                    <SmartImage
                      src={wp.image}
                      alt={language === 'ar' ? wp.nameAr : wp.nameEn}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5 sm:p-6 space-y-2">
                    <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-arabic-luxury text-[#B6975B] font-semibold">
                      <span>{language === 'ar' ? wp.categoryLabelAr : wp.categoryLabelEn}</span>
                      <span aria-hidden="true" className="text-[#F5EFE4]/35">
                        ·
                      </span>
                      <span className="text-[#F5EFE4]/70 font-normal">
                        {language === 'ar' ? wp.roomSettingAr : wp.roomSettingEn}
                      </span>
                    </div>

                    <h3 className="font-serif-luxury text-lg font-bold text-[#FFFDF8] group-hover:text-[#B6975B] transition-colors leading-snug">
                      {language === 'ar' ? wp.nameAr : wp.nameEn}
                    </h3>

                    <p className="text-xs text-[#F5EFE4]/75 font-arabic-luxury leading-relaxed line-clamp-1">
                      {language === 'ar' ? wp.descriptionAr : wp.descriptionEn}
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0">
                  <a
                    href={getWallpaperWhatsAppHref(wp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-white/[0.06] hover:bg-[#B6975B] text-[#FFFDF8] hover:text-[#2A0B10] font-arabic-luxury font-bold text-xs flex items-center justify-center gap-2 transition-colors duration-200 border border-white/12 hover:border-[#B6975B]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{language === 'ar' ? 'استفسار عبر واتساب' : 'Inquire on WhatsApp'}</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
