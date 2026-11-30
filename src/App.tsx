import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { Language, PageView } from './types';
import { BUSINESS_CONFIG } from './data/istatiehData';
import { ScrollTrigger } from './utils/gsapSetup';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';

// Home 8-Scene Scroll-Driven Storytelling & Showroom Components
import { HeroSection } from './components/HeroSection';
import { CurtainRevealScene } from './components/CurtainRevealScene';
import { WallTransformScene } from './components/WallTransformScene';
import { PaintRevealScene } from './components/PaintRevealScene';
import { CurtainsSection } from './components/CurtainsSection';
import { InteriorTransformScene } from './components/InteriorTransformScene';
import { WallpaperShowroom } from './components/WallpaperShowroom';
import { WhyIstatieh } from './components/WhyIstatieh';
import { InspirationGallery } from './components/InspirationGallery';
import { ContactSection } from './components/ContactSection';

// Dedicated Full Pages
import { AboutPage } from './pages/AboutPage';
import { WallpapersPage } from './pages/WallpapersPage';
import { CurtainsPage } from './pages/CurtainsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageView[] = ['home', 'about', 'wallpapers', 'curtains', 'gallery', 'contact'];

function resolvePageFromHash(): PageView {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as PageView;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

const PAGE_META: Record<
  PageView,
  { titleAr: string; titleEn: string; descAr: string; descEn: string }
> = {
  home: {
    titleAr: 'استيتيه للديكور والستائر | ورق جدران وستائر أونلاين',
    titleEn: 'Istatieh Decor | Luxury Wallpaper & Curtains Online',
    descAr:
      'متجر استيتيه للديكور والستائر أونلاين في عمّان والأردن. تشكيلة راقية من ورق الجدران الأوروبي والستائر التفصيل مع استشارة وقياسات في موقعكم.',
    descEn:
      'Istatieh Decor online showroom in Amman, Jordan. Curated European wallpaper and custom luxury curtains with on-site measurement consultations.',
  },
  about: {
    titleAr: 'من نحن | استيتيه للديكور والستائر',
    titleEn: 'About Us | Istatieh Decor',
    descAr:
      'تعرفوا على رؤية استيتيه للديكور والستائر في عمّان، الأردن — شغف بتفاصيل المكان وأرقى خامات ورق الجدران والأقمشة.',
    descEn:
      'Discover the story behind Istatieh Decor in Amman, Jordan — bespoke wallcoverings, tailored curtains, and refined interior craftsmanship.',
  },
  wallpapers: {
    titleAr: 'تشكيلة ورق الجدران | استيتيه للديكور والستائر',
    titleEn: 'Premium Wallpapers | Istatieh Decor',
    descAr:
      'تصفحوا تشكيلة ورق الجدران الأوروبي الفاخر من نقوش نباتية وهندسية وجداريات فنية وتكسيات ثلاثية الأبعاد لدى استيتيه للديكور.',
    descEn:
      'Explore European luxury wallcoverings spanning botanical foliage, geometric patterns, mythic murals, and 3D sculptural wall finishes.',
  },
  curtains: {
    titleAr: 'الستائر الفاخرة والتفصيل | استيتيه للديكور والستائر',
    titleEn: 'Bespoke Curtains & Drapery | Istatieh Decor',
    descAr:
      'ستائر تفصيل فاخرة من الكتان والشيفون والمخمل الإيطالي مع أخذ المقاسات في موقعكم بعمان وتركيب احترافي متقن.',
    descEn:
      'Custom tailored linen sheers, Italian velvet blackout drapery, and jacquard curtains with on-site measurements in Amman.',
  },
  gallery: {
    titleAr: 'معرض التصاميم والإلهام | استيتيه للديكور والستائر',
    titleEn: 'Inspiration Gallery | Istatieh Decor',
    descAr:
      'استلهموا أفكار ديكور راقية من مشاريع استيتيه للديكور المنفذة في عمّان والأردن في ورق الجدران والستائر والتشطيبات.',
    descEn:
      'Browse completed Amman residential installations and interior design inspiration from Istatieh Decor.',
  },
  contact: {
    titleAr: 'تواصل معنا وحجز المعاينة | استيتيه للديكور والستائر',
    titleEn: 'Contact & Consultation | Istatieh Decor',
    descAr:
      'تواصلوا مع استيتيه للديكور والستائر عبر واتساب أو الهاتف لحجز زيارة معاينة وأخذ القياسات في عمّان وجميع محافظات الأردن.',
    descEn:
      'Contact Istatieh Decor in Amman, Jordan via WhatsApp, phone, or consultation form to book on-site measurements.',
  },
};

export default function App() {
  // Arabic is the primary default language on the first visit
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('istatieh_language');
    return saved === 'en' || saved === 'ar' ? saved : 'ar';
  });

  const [activePage, setActivePage] = useState<PageView>(() => resolvePageFromHash());

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(resolvePageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Recalculate GSAP ScrollTrigger positions cleanly on language switch or page transitions
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [language, activePage]);

  // Sync HTML document direction, language, page title, and social preview metadata
  useEffect(() => {
    localStorage.setItem('istatieh_language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';

    const meta = PAGE_META[activePage] ?? PAGE_META.home;
    const title = language === 'ar' ? meta.titleAr : meta.titleEn;
    const description = language === 'ar' ? meta.descAr : meta.descEn;

    const currentUrl =
      window.location.origin +
      window.location.pathname +
      (activePage !== 'home' ? `#${activePage}` : '');
    const ogImageUrl = `${window.location.origin}/images/og-istatieh-curtains.jpg`;

    document.title = title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', currentUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', language === 'ar' ? 'ar_JO' : 'en_US');
    setMeta('meta[name="twitter:url"]', 'name', 'twitter:url', currentUrl);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

    const canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonical) {
      canonical.href = window.location.origin + window.location.pathname;
    }
  }, [language, activePage]);

  const handleNavigate = (page: PageView) => {
    setActivePage(page);
    const targetHash = page === 'home' ? '' : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string, fallbackPage: PageView) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const anchor = (el.closest('.pin-spacer') as HTMLElement | null) || el;
      const targetTop = Math.max(0, anchor.getBoundingClientRect().top + window.scrollY);
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    } else {
      handleNavigate(fallbackPage);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={language === 'ar' ? 'rtl' : 'ltr'}
        className={`min-h-screen bg-[#2A0B10] text-[#F5EFE4] flex flex-col font-sans selection:bg-[#B6975B] selection:text-[#2A0B10] ${
          language === 'ar' ? 'font-arabic-luxury' : 'font-sans-editorial'
        }`}
      >
        {/* Accessible Skip-to-Main-Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#B6975B] focus:text-[#2A0B10] focus:font-bold focus:text-xs focus:shadow-xl"
        >
          {language === 'ar' ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
        </a>

        {/* Desktop Fine Pointer Custom Cursor */}
        <CustomCursor language={language} />

        {/* Persistent Global Luxury Navigation Header */}
        <Navbar
          language={language}
          setLanguage={setLanguage}
          activePage={activePage}
          setActivePage={handleNavigate}
        />

        {/* Main Content Router with Smooth Page Transitions */}
        <main id="main-content" tabIndex={-1} className="flex-1 w-full focus:outline-none">
          <AnimatePresence mode="wait">
            {activePage === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {/* Scene 1 — Full-Screen Curtain Opening */}
                <HeroSection
                  language={language}
                  onExplore={() => scrollToSection('curtain-reveal', 'curtains')}
                  onContact={() => scrollToSection('contact', 'contact')}
                />

                {/* Scene 2 — Sunlit Interior Reveal */}
                <CurtainRevealScene
                  language={language}
                  onExploreCurtains={() => scrollToSection('wall-transform', 'wallpapers')}
                />

                {/* Scene 3 — Wall & Wallpaper Masking Transformation */}
                <WallTransformScene language={language} />

                {/* Scene 4 — Paint & Finish Color Reveal */}
                <PaintRevealScene language={language} />

                {/* Scene 5 — Curtain & Fabric Movement Showcase */}
                <CurtainsSection language={language} />

                {/* Scene 6 — Full-Room Before & After Transformation */}
                <InteriorTransformScene language={language} />

                {/* Scene 7 — Product Showcase, Standards & Executed Spaces */}
                <WallpaperShowroom language={language} />
                <WhyIstatieh language={language} />
                <InspirationGallery
                  language={language}
                  homeCuration
                  onViewFullGallery={() => handleNavigate('gallery')}
                />

                {/* Scene 8 — Final Reveal & Consultation CTA */}
                <ContactSection
                  language={language}
                  onExploreCollection={() => scrollToSection('wallpaper-collection', 'wallpapers')}
                />
              </motion.div>
            )}

            {activePage === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <AboutPage language={language} onNavigate={handleNavigate} />
              </motion.div>
            )}

            {activePage === 'wallpapers' && (
              <motion.div
                key="wallpapers"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <WallpapersPage language={language} onNavigate={handleNavigate} />
              </motion.div>
            )}

            {activePage === 'curtains' && (
              <motion.div
                key="curtains"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <CurtainsPage language={language} onNavigate={handleNavigate} />
              </motion.div>
            )}

            {activePage === 'gallery' && (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <GalleryPage language={language} onNavigate={handleNavigate} />
              </motion.div>
            )}

            {activePage === 'contact' && (
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <ContactPage language={language} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Floating Direct WhatsApp Action Button */}
        <aside aria-label={language === 'ar' ? 'تواصل سريع عبر واتساب' : 'WhatsApp Quick Contact'} className="fixed bottom-4 end-4 sm:bottom-6 sm:end-6 z-40">
          <a
            href={BUSINESS_CONFIG.getWhatsAppUrl(language, 'general')}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366]/95 backdrop-blur-lg text-[#1C060B] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_12px_28px_rgba(0,0,0,0.45)] hover:bg-[#25D366] hover:scale-105 active:scale-95 transition-all duration-200 border border-white/40"
            title={language === 'ar' ? 'تواصل معنا مباشرة عبر واتساب' : 'Chat with Istatieh Decor on WhatsApp'}
            aria-label={language === 'ar' ? 'واتساب استيتيه للديكور' : 'WhatsApp Istatieh Decor'}
          >
            <MessageCircle className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
          </a>
        </aside>

        {/* Persistent Global Luxury Footer */}
        <Footer language={language} activePage={activePage} onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
