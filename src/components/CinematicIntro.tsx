import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { IstatiehLogo } from './IstatiehLogo';

interface CinematicIntroProps {
  language: Language;
  isOpen: boolean;
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  language,
  isOpen,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'reveal' | 'parting'>('reveal');

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const partTimer = window.setTimeout(() => {
      setPhase('parting');
    }, 950);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1700);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onComplete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(partTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onComplete]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cinematic-intro"
          data-testid="cinematic-intro"
          role="dialog"
          aria-modal="true"
          aria-label={language === 'ar' ? 'عرض افتتاحي لاستيتيه للديكور' : 'Istatieh Decor Showroom Intro'}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[70] overflow-hidden select-none pointer-events-auto"
        >
          {/* Left Draped Curtain Wing */}
          <motion.div
            aria-hidden="true"
            initial={{ x: '0%' }}
            animate={{ x: phase === 'parting' ? '-102%' : '0%' }}
            transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#2A0B10] border-r border-[#B6975B]/35 shadow-2xl"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(28,6,11,0.55) 0px, rgba(74,16,27,0.35) 32px, rgba(28,6,11,0.6) 64px)',
            }}
          />

          {/* Right Draped Curtain Wing */}
          <motion.div
            aria-hidden="true"
            initial={{ x: '0%' }}
            animate={{ x: phase === 'parting' ? '102%' : '0%' }}
            transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#2A0B10] border-l border-[#B6975B]/35 shadow-2xl"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(28,6,11,0.6) 0px, rgba(74,16,27,0.35) 32px, rgba(28,6,11,0.55) 64px)',
            }}
          />

          {/* Subtle Central Golden Light Sweep */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scaleY: 0.2 }}
            animate={{
              opacity: phase === 'parting' ? 0 : [0, 0.6, 0.25],
              scaleY: phase === 'parting' ? 1.15 : 1,
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#B6975B] to-transparent pointer-events-none"
          />

          {/* Centered Brand Mark Reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{
              opacity: phase === 'parting' ? 0 : 1,
              scale: phase === 'parting' ? 1.03 : 1,
              y: phase === 'parting' ? -10 : 0,
            }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center pointer-events-none"
          >
            <IstatiehLogo tone="dark-surface" size="lg" />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="w-28 h-[1px] bg-gradient-to-r from-transparent via-[#B6975B] to-transparent my-5"
            />
            <p className="font-arabic-luxury text-xs sm:text-sm text-[#F5EFE4]/80 ltr:tracking-[0.22em] rtl:tracking-normal uppercase">
              {language === 'ar' ? 'التفاصيل تصنع الفرق · عمّان' : 'BEAUTY LIVES IN THE DETAILS · AMMAN'}
            </p>
          </motion.div>

          {/* Immediate Accessible Skip Control */}
          <button
            type="button"
            onClick={onComplete}
            className="fixed bottom-6 end-6 z-20 min-h-[44px] px-5 py-2.5 rounded-full bg-[#1C060B]/85 hover:bg-[#B6975B] text-[#F5EFE4] hover:text-[#2A0B10] border border-[#B6975B]/45 text-xs font-arabic-luxury font-semibold transition-colors cursor-pointer backdrop-blur-md"
          >
            {language === 'ar' ? 'تخطي الدخول' : 'Skip Intro'}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
