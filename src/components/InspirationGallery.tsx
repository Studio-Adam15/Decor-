import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, ArrowLeft, Maximize2, ArrowUpRight } from 'lucide-react';
import { Language, InspirationItem } from '../types';
import { INSPIRATION_ITEMS } from '../data/istatiehData';
import { SmartImage } from './SmartImage';
import { ScrollTextReveal } from './MotionPrimitives';
import { gsap } from '../utils/gsapSetup';

interface InspirationGalleryProps {
  language: Language;
  homeCuration?: boolean;
  onViewFullGallery?: () => void;
}

const HOME_CURATED_IDS = ['insp-7', 'insp-3', 'insp-5', 'insp-6'];

export const InspirationGallery: React.FC<InspirationGalleryProps> = ({
  language,
  homeCuration = false,
  onViewFullGallery,
}) => {
  const displayedItems = homeCuration
    ? INSPIRATION_ITEMS.filter((item) => HOME_CURATED_IDS.includes(item.id))
    : INSPIRATION_ITEMS;

  const [selectedItem, setSelectedItem] = useState<InspirationItem | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>('.insp-gallery-card');
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.1,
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
  }, [language, homeCuration]);

  const selectedIndex = selectedItem
    ? displayedItems.findIndex((i) => i.id === selectedItem.id)
    : -1;

  const closeModal = () => {
    setSelectedItem(null);
    requestAnimationFrame(() => {
      openerRef.current?.focus();
    });
  };

  const handleNext = () => {
    if (!selectedItem) return;
    const currentIndex = displayedItems.findIndex((i) => i.id === selectedItem.id);
    const nextIndex = (currentIndex + 1) % displayedItems.length;
    setSelectedItem(displayedItems[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedItem) return;
    const currentIndex = displayedItems.findIndex((i) => i.id === selectedItem.id);
    const prevIndex = (currentIndex - 1 + displayedItems.length) % displayedItems.length;
    setSelectedItem(displayedItems[prevIndex]);
  };

  useEffect(() => {
    if (!selectedItem) return;

    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (language === 'ar') {
          handlePrev();
        } else {
          handleNext();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (language === 'ar') {
          handleNext();
        } else {
          handlePrev();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem, language]);

  return (
    <section
      ref={sectionRef}
      id="interior-inspiration"
      className="py-18 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#2A0B10] text-[#F5EFE4] relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl relative z-10">
        {/* Concise Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 pb-7 border-b border-[#B6975B]/20">
          <div className="space-y-2">
            <span className="font-serif-luxury text-xs ltr:tracking-[0.25em] rtl:tracking-normal text-[#B6975B] uppercase font-bold block">
              {language === 'ar' ? 'مشاريع منفذة وإلهام' : 'EXECUTED SPACES'}
            </span>
            <ScrollTextReveal
              as="h2"
              key={`inspiration-heading-${language}`}
              text={
                language === 'ar'
                  ? 'مساحات تلهمكم لأجمل ديكور'
                  : 'Living Spaces of Distinction'
              }
              className={`font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold ltr:tracking-tight rtl:tracking-normal text-[#FFFDF8] ltr:leading-tight rtl:leading-[1.28] ${
                language === 'ar' ? 'font-arabic-luxury' : ''
              }`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-xs sm:text-sm text-[#F5EFE4]/78 max-w-xs font-arabic-luxury leading-relaxed">
              {language === 'ar'
                ? 'اضغط على أي مساحة لعرض تفاصيل التنفيذ بالكامل.'
                : 'Select any interior to inspect details in full view.'}
            </p>
            {homeCuration && onViewFullGallery && (
              <button
                type="button"
                onClick={onViewFullGallery}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#B6975B]/45 hover:bg-[#B6975B] text-[#B6975B] hover:text-[#2A0B10] text-xs font-arabic-luxury font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{language === 'ar' ? 'المعرض الكامل' : 'Full Gallery'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Clean Responsive Grid (2 cols for Home Lookbook, 3 cols for Full Gallery) */}
        <div
          ref={gridRef}
          className={`grid grid-cols-1 gap-6 sm:gap-8 ${
            homeCuration ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {displayedItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setSelectedItem(item);
              }}
              data-cursor="explore"
              aria-label={
                language === 'ar' ? `عرض صورة ${item.titleAr}` : `Inspect ${item.titleEn}`
              }
              className="insp-gallery-card group relative aspect-[16/10] w-full text-start cursor-pointer rounded-2xl overflow-hidden border border-[#B6975B]/25 hover:border-[#B6975B]/70 bg-[#1C060B] transition-all duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#B6975B]"
            >
              <SmartImage
                src={item.image}
                alt={language === 'ar' ? item.titleAr : item.titleEn}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C060B]/90 via-[#1C060B]/25 to-transparent"
              />

              {/* Inspect Icon */}
              <span
                aria-hidden="true"
                className="glass-chip-dark absolute top-3.5 end-3.5 w-9 h-9 rounded-full flex items-center justify-center text-[#B6975B] group-hover:bg-[#B6975B] group-hover:text-[#2A0B10] transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </span>

              {/* Clean Bottom Metadata Overlay */}
              <div className="absolute bottom-4 start-4 end-4 sm:bottom-5 sm:start-6 sm:end-6 space-y-1">
                <div className="flex items-center gap-2 text-[11px] font-arabic-luxury text-[#B6975B] font-semibold">
                  <span>{language === 'ar' ? item.categoryLabelAr : item.categoryLabelEn}</span>
                  <span aria-hidden="true" className="text-[#F5EFE4]/40">
                    ·
                  </span>
                  <span className="text-[#F5EFE4]/80 font-normal">
                    {language === 'ar' ? item.spaceAr : item.spaceEn}
                  </span>
                </div>
                <h3 className="font-serif-luxury text-base sm:text-lg font-bold text-[#FFFDF8] group-hover:text-[#B6975B] transition-colors leading-snug">
                  {language === 'ar' ? item.titleAr : item.titleEn}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Spatial Frosted Glass Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 lg:p-8"
          >
            <div className="fixed inset-0" onClick={closeModal} aria-hidden="true" />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#2A0B10]/90 backdrop-blur-2xl backdrop-saturate-150 border border-white/20 rounded-3xl overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_32px_64px_rgba(0,0,0,0.75)] z-10 text-[#F5EFE4]"
            >
              {/* Glass Header */}
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-white/15 bg-white/[0.05] shrink-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-arabic-luxury min-w-0">
                  <span className="text-[#B6975B] font-bold">
                    {language === 'ar' ? selectedItem.categoryLabelAr : selectedItem.categoryLabelEn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{language === 'ar' ? selectedItem.spaceAr : selectedItem.spaceEn}</span>
                  <span aria-hidden="true" className="text-[#F5EFE4]/35">
                    ·
                  </span>
                  <span dir="ltr" className="font-mono tabular-nums text-[11px] text-[#F5EFE4]/75">
                    {selectedIndex + 1} / {displayedItems.length}
                  </span>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  className="glass-chip-dark min-w-[44px] min-h-[44px] -me-1 rounded-full flex items-center justify-center text-[#F5EFE4] hover:bg-[#B6975B] hover:text-[#2A0B10] transition-colors cursor-pointer shrink-0"
                  aria-label={language === 'ar' ? 'إغلاق معرض الصور' : 'Close gallery lightbox'}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Main Full Image */}
              <div className="relative flex-1 min-h-0 w-full bg-black/55 flex items-center justify-center overflow-hidden">
                <SmartImage
                  src={selectedItem.image}
                  alt={language === 'ar' ? selectedItem.titleAr : selectedItem.titleEn}
                  className="w-full max-h-[56vh] object-contain"
                />
              </div>

              {/* Glass Footer */}
              <div className="p-4 sm:p-6 border-t border-white/15 bg-white/[0.04] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
                <div className="min-w-0">
                  <h3 id="lightbox-title" className="font-serif-luxury text-lg sm:text-xl font-bold text-[#FFFDF8] leading-snug">
                    {language === 'ar' ? selectedItem.titleAr : selectedItem.titleEn}
                  </h3>
                  <p className="text-xs text-[#F5EFE4]/85 font-arabic-luxury mt-1 leading-relaxed">
                    {language === 'ar' ? selectedItem.captionAr : selectedItem.captionEn}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="glass-chip-dark min-h-[44px] px-3.5 py-2 rounded-xl hover:border-[#B6975B] hover:bg-white/10 text-[#F5EFE4] flex items-center justify-center gap-1.5 text-xs font-arabic-luxury transition-colors cursor-pointer whitespace-nowrap"
                    aria-label={language === 'ar' ? 'الصورة السابقة' : 'Previous image'}
                  >
                    <ArrowRight className="w-4 h-4 ltr:rotate-180 shrink-0" aria-hidden="true" />
                    <span>{language === 'ar' ? 'السابق' : 'Prev'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="glass-chip-dark min-h-[44px] px-3.5 py-2 rounded-xl hover:border-[#B6975B] hover:bg-white/10 text-[#F5EFE4] flex items-center justify-center gap-1.5 text-xs font-arabic-luxury transition-colors cursor-pointer whitespace-nowrap"
                    aria-label={language === 'ar' ? 'الصورة التالية' : 'Next image'}
                  >
                    <span>{language === 'ar' ? 'التالي' : 'Next'}</span>
                    <ArrowLeft className="w-4 h-4 ltr:rotate-180 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
