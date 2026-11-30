import React from 'react';
import { Phone, MessageCircle, MapPin, Instagram, ArrowUp } from 'lucide-react';
import { Language, PageView } from '../types';
import { BUSINESS_CONFIG } from '../data/istatiehData';
import { IstatiehLogo } from './IstatiehLogo';

interface FooterProps {
  language: Language;
  activePage?: PageView;
  onNavigate: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, activePage = 'home', onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks: Array<{ page: PageView; labelAr: string; labelEn: string }> = [
    { page: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { page: 'wallpapers', labelAr: 'ورق الجدران', labelEn: 'Wallpapers' },
    { page: 'curtains', labelAr: 'الستائر', labelEn: 'Curtains' },
    { page: 'gallery', labelAr: 'معرض التصاميم', labelEn: 'Gallery' },
    { page: 'about', labelAr: 'من نحن', labelEn: 'About' },
    { page: 'contact', labelAr: 'تواصل معنا', labelEn: 'Contact' },
  ];

  return (
    <footer className="bg-[#1C060B] text-[#F5EFE4] pt-14 sm:pt-16 pb-24 sm:pb-10 px-4 sm:px-6 lg:px-8 border-t border-[#B6975B]/20">
      <div className="mx-auto max-w-7xl">
        {/* Balanced 3-Zone Architectural Footer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#B6975B]/15 items-start">
          {/* Brand Summary (5 cols) */}
          <div className="md:col-span-5 space-y-3.5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center rounded-lg p-1 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#B6975B]"
              aria-label={language === 'ar' ? 'العودة إلى الصفحة الرئيسية' : 'Return to home page'}
            >
              <IstatiehLogo tone="dark-surface" size="md" />
            </button>

            <p className="text-xs sm:text-sm text-[#F5EFE4]/75 max-w-sm font-arabic-luxury leading-relaxed">
              {language === 'ar'
                ? 'ورق جدران أوروبي وستائر تفصيل بأعلى معايير الدقة في عمّان والأردن.'
                : 'European wallcoverings and tailored drapery crafted with precision in Amman, Jordan.'}
            </p>

            <div className="flex items-center gap-5 text-xs font-arabic-luxury text-[#B6975B] pt-1">
              <a
                href={BUSINESS_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[36px] hover:text-[#FFFDF8] transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Instagram</span>
              </a>

              <a
                href={BUSINESS_CONFIG.getWhatsAppUrl(language, 'general')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[36px] hover:text-[#FFFDF8] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* 2-Column Compact Links (4 cols) */}
          <div className="md:col-span-4 space-y-3 text-xs font-arabic-luxury">
            <span className="font-serif-luxury text-[11px] text-[#B6975B] uppercase ltr:tracking-[0.2em] rtl:tracking-normal font-bold block">
              {language === 'ar' ? 'الأقسام' : 'NAVIGATION'}
            </span>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-[#F5EFE4]/85">
              {footerLinks.map((link) => {
                const isActive = activePage === link.page;
                return (
                  <li key={link.page}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.page)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`min-h-[36px] inline-flex items-center transition-colors cursor-pointer ${
                        isActive ? 'text-[#B6975B] font-bold' : 'hover:text-[#B6975B]'
                      }`}
                    >
                      {language === 'ar' ? link.labelAr : link.labelEn}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Location, Direct Phone & Back to Top (3 cols) */}
          <div className="md:col-span-3 space-y-3 text-xs font-arabic-luxury">
            <span className="font-serif-luxury text-[11px] text-[#B6975B] uppercase ltr:tracking-[0.2em] rtl:tracking-normal font-bold block">
              {language === 'ar' ? 'التواصل' : 'CONTACT'}
            </span>

            <div className="space-y-2 text-[#F5EFE4]/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B6975B] shrink-0" aria-hidden="true" />
                <span>{language === 'ar' ? 'عمّان، الأردن' : 'Amman, Jordan'}</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#B6975B] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_CONFIG.telUrl}
                  dir="ltr"
                  style={{ unicodeBidi: 'isolate' }}
                  className="hover:text-[#B6975B] font-mono tabular-nums text-xs inline-block py-0.5"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToTop}
                className="glass-chip-dark min-h-[38px] px-4 py-1.5 rounded-xl inline-flex items-center gap-2 text-xs font-arabic-luxury text-[#B6975B] hover:text-[#FFFDF8] hover:border-[#B6975B] transition-colors cursor-pointer"
              >
                <span>{language === 'ar' ? 'للأعلى' : 'Back to Top'}</span>
                <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-arabic-luxury text-[#F5EFE4]/60 text-center sm:text-start">
          <div>
            © <span className="tabular-nums">{new Date().getFullYear()}</span>{' '}
            {language === 'ar'
              ? 'استيتيه للديكور والستائر. جميع الحقوق محفوظة.'
              : 'ISTATIEH DECOR. All Rights Reserved.'}
          </div>

          <span className="text-[#B6975B]">
            {language === 'ar' ? 'الجمال يبدأ من التفاصيل' : 'Beauty Begins with Details'}
          </span>
        </div>
      </div>
    </footer>
  );
};
