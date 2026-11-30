import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { Language, PageView } from '../types';
import { BUSINESS_CONFIG } from '../data/istatiehData';
import { PhilosophySection } from '../components/PhilosophySection';
import { WhyIstatieh } from '../components/WhyIstatieh';

interface AboutPageProps {
  language: Language;
  onNavigate: (page: PageView) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ language, onNavigate }) => {
  return (
    <div>
      {/* Editorial Header flowing seamlessly under Navbar */}
      <div className="bg-[#4A101B] text-[#F5EFE4] pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#B6975B]/25">
        <div className="mx-auto max-w-5xl text-center space-y-4">
          <span className="font-serif-luxury text-xs ltr:tracking-[0.25em] rtl:tracking-normal text-[#B6975B] uppercase font-bold block">
            {language === 'ar' ? 'من نحن' : 'ABOUT ISTATIEH DECOR'}
          </span>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-bold ltr:tracking-tight rtl:tracking-normal text-[#FFFDF8] ltr:leading-tight rtl:leading-[1.28]">
            {language === 'ar' ? (
              <span className="font-arabic-luxury">قصة شغف بتفاصيل المكان</span>
            ) : (
              <span>Elevating Amman Interiors</span>
            )}
          </h1>
          <p className="text-sm sm:text-base text-[#F5EFE4]/85 font-arabic-luxury max-w-2xl mx-auto leading-relaxed">
            {language === 'ar'
              ? 'من قلب عمان، نقدم حلول الديكور المتكاملة التي تجمع بين جمال ورق الجدران وانسيابية الستائر لإضفاء طابع فريد يعكس شخصيتكم.'
              : 'From the heart of Amman, we deliver integrated interior finishing solutions uniting wallpaper textures and custom drapery.'}
          </p>
        </div>
      </div>

      {/* Main Philosophy Section */}
      <PhilosophySection language={language} />

      {/* Craft Values Section */}
      <WhyIstatieh language={language} />

      {/* Online & On-Site Consultation CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#2A0B10] text-[#F5EFE4] text-center">
        <div className="mx-auto max-w-4xl space-y-5">
          <span className="font-serif-luxury text-xs ltr:tracking-[0.25em] rtl:tracking-normal text-[#B6975B] uppercase font-bold block">
            {language === 'ar' ? 'الطلب والاستشارة أونلاين' : 'ONLINE CONSULTATION'}
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#FFFDF8] leading-snug">
            {language === 'ar' ? (
              <span className="font-arabic-luxury">نصل إليكم أينما كنتم في عمّان والأردن</span>
            ) : (
              <span>Experience Our Textures in Your Space</span>
            )}
          </h2>
          <p className="text-xs sm:text-sm text-[#F5EFE4]/80 font-arabic-luxury max-w-xl mx-auto leading-relaxed">
            {language === 'ar'
              ? 'نستقبل طلباتكم أونلاين ونرسل لكم العينات والكتالوجات، مع خدمة زيارة الموقع لأخذ المقاسات الدقيقة ومناقشة تفاصيل مشروعكم.'
              : 'We serve you completely online with digital catalogs and home visits for live texture previews and exact measurements.'}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BUSINESS_CONFIG.getWhatsAppUrl(language, 'general')}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#B6975B] text-[#2A0B10] font-arabic-luxury font-bold text-xs uppercase ltr:tracking-wider rtl:tracking-normal hover:bg-[#c9aa6d] transition-all"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{language === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#B6975B]/45 text-[#F5EFE4] hover:border-[#B6975B] text-xs font-arabic-luxury font-bold transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#B6975B] shrink-0" aria-hidden="true" />
              <span>{language === 'ar' ? 'تواصل معنا لحجز موعد' : 'Schedule a Consultation'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
