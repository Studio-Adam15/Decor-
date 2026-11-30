import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle,
  MapPin,
  Instagram,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import { Language, InquiryFormState } from '../types';
import { BUSINESS_CONFIG, WALLPAPERS } from '../data/istatiehData';
import { ScrollTextReveal } from './MotionPrimitives';
import { SmartImage } from './SmartImage';
import { gsap } from '../utils/gsapSetup';

interface ContactSectionProps {
  language: Language;
  onExploreCollection?: () => void;
}

type FieldErrors = {
  fullName?: string;
  phone?: string;
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  language,
  onExploreCollection,
}) => {
  const [formData, setFormData] = useState<InquiryFormState>({
    fullName: '',
    phone: '',
    service: 'wallpaper',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<{ fullName?: boolean; phone?: boolean }>({});
  const [hasSubmitAttempted, setHasSubmitAttempted] = useState(false);

  const finaleBannerRef = useRef<HTMLDivElement | null>(null);
  const finaleImageRef = useRef<HTMLDivElement | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);
  const fullNameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);

  const finaleShowcase =
    WALLPAPERS.find((w) => w.id === 'wp-dragon-mural') || WALLPAPERS[0];

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (finaleImageRef.current && finaleBannerRef.current) {
          gsap.fromTo(
            finaleImageRef.current,
            { scale: 1.14, yPercent: -3 },
            {
              scale: 1,
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: finaleBannerRef.current,
                start: 'top 88%',
                end: 'bottom 25%',
                scrub: 0.9,
              },
            }
          );
        }
      }, finaleBannerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [language]);

  const validateField = (field: 'fullName' | 'phone', value: string): string | undefined => {
    if (field === 'fullName') {
      if (!value.trim() || value.trim().length < 2) {
        return language === 'ar'
          ? 'يرجى إدخال الاسم الكريم'
          : 'Please enter your full name';
      }
      return undefined;
    }

    if (field === 'phone') {
      const digitsOnly = value.replace(/[\s\-().+]/g, '');
      if (!digitsOnly || !/^\d{8,15}$/.test(digitsOnly)) {
        return language === 'ar'
          ? 'يرجى إدخال رقم هاتف صحيح (مثال: 0787878601)'
          : 'Please enter a valid phone number (e.g. +962 7 8787 8601)';
      }
      return undefined;
    }
    return undefined;
  };

  const handleFieldChange = (field: 'fullName' | 'phone', value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field] || touched[field] || hasSubmitAttempted) {
      const nextErr = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleFieldBlur = (field: 'fullName' | 'phone') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSubmitAttempted(true);

    const nextErrors: FieldErrors = {
      fullName: validateField('fullName', formData.fullName),
      phone: validateField('phone', formData.phone),
    };

    const activeErrors: FieldErrors = {};
    if (nextErrors.fullName) activeErrors.fullName = nextErrors.fullName;
    if (nextErrors.phone) activeErrors.phone = nextErrors.phone;

    setErrors(activeErrors);

    if (Object.keys(activeErrors).length > 0) {
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 500);
  };

  const getSubmittedWhatsAppHref = () => {
    const serviceName = {
      wallpaper: language === 'ar' ? 'ورق الجدران' : 'Wallpaper',
      curtains: language === 'ar' ? 'الستائر والتفصيل' : 'Curtains & Drapery',
      interior_finishes: language === 'ar' ? 'التشطيبات والديكور' : 'Interior Finishes',
      consultation: language === 'ar' ? 'استشارة عامة في الموقع' : 'On-Site Consultation',
    }[formData.service];

    const message =
      language === 'ar'
        ? `مرحباً استيتيه للديكور، اسمي: ${formData.fullName}، رقم هاتفي: ${formData.phone}، أود الاستفسار بخصوص: ${serviceName}. ${formData.message ? `ملاحظات: ${formData.message}` : ''}`
        : `Hello Istatieh Decor, My name is: ${formData.fullName}, Phone: ${formData.phone}, I would like to inquire about: ${serviceName}. ${formData.message ? `Notes: ${formData.message}` : ''}`;

    return `https://wa.me/${BUSINESS_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
  };

  const errorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg)) as [
    keyof FieldErrors,
    string
  ][];

  return (
    <section
      id="contact"
      aria-label={language === 'ar' ? 'المشهد الثامن — الخاتمة والتواصل' : 'Scene 8 — Final Reveal & CTA'}
      className="py-18 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#4A101B] text-[#F5EFE4] relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl relative z-10 space-y-12 sm:space-y-14">
        {/* Scene 8: Cinematic Final Reveal Banner */}
        <div
          ref={finaleBannerRef}
          className="relative rounded-3xl overflow-hidden border border-[#B6975B]/40 bg-[#1C060B] shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Editorial Finale Message & CTAs */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5 relative z-10">
              <span className="font-serif-luxury text-xs ltr:tracking-[0.25em] rtl:tracking-normal text-[#B6975B] uppercase font-bold block">
                {language === 'ar' ? 'المشهد الثامن · الخاتمة' : 'SCENE 08 · THE FINAL REVEAL'}
              </span>

              <ScrollTextReveal
                as="h2"
                key={`contact-heading-${language}`}
                text={
                  language === 'ar'
                    ? 'لنصنع مساحة تشبه ذوقكم.'
                    : "LET'S MAKE YOUR SPACE DISTINCTIVE."
                }
                highlightText={language === 'ar' ? 'ذوقكم' : 'DISTINCTIVE'}
                className={`font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold ltr:tracking-tight rtl:tracking-normal text-[#FFFDF8] ltr:leading-tight rtl:leading-[1.28] ${
                  language === 'ar' ? 'font-arabic-luxury' : ''
                }`}
              />

              <p className="text-xs sm:text-sm text-[#F5EFE4]/82 font-arabic-luxury leading-relaxed max-w-lg">
                {language === 'ar'
                  ? 'استشارة مجانية وأخذ القياسات في موقعكم بعمان — مع تشكيلة مختارة من ورق الجدران والستائر.'
                  : 'Schedule an on-site measurement visit in Amman or start an instant WhatsApp consultation.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href={BUSINESS_CONFIG.getWhatsAppUrl(language, 'general')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-[#1C060B] font-arabic-luxury font-bold text-xs shadow-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                  <span>{language === 'ar' ? 'استشارة فورية عبر واتساب' : 'WhatsApp Consultation'}</span>
                </a>

                {onExploreCollection && (
                  <button
                    type="button"
                    onClick={onExploreCollection}
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#B6975B]/55 hover:bg-[#B6975B] text-[#F5EFE4] hover:text-[#2A0B10] font-arabic-luxury font-bold text-xs transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{language === 'ar' ? 'استعرض التشكيلة الكاملة' : 'Explore Collection'}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Scrub-Zoomed Luxury Decorated Interior Showcase */}
            <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[400px] overflow-hidden bg-[#1C060B]">
              <div ref={finaleImageRef} className="w-full h-full will-change-transform">
                <SmartImage
                  src={finaleShowcase.image}
                  alt={language === 'ar' ? finaleShowcase.nameAr : finaleShowcase.nameEn}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t lg:rtl:bg-gradient-to-l lg:ltr:bg-gradient-to-r from-[#1C060B] via-[#1C060B]/25 to-transparent pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Streamlined 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Unified Architectural Info Panel (5 cols) */}
          <div className="lg:col-span-5 flex">
            <div className="glass-panel-dark w-full p-6 sm:p-8 rounded-3xl flex flex-col justify-between gap-7">
              <div className="space-y-6">
                {/* Service Area */}
                <div className="space-y-2 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-2 text-xs font-arabic-luxury text-[#B6975B] font-semibold">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{language === 'ar' ? 'نطاق الخدمة والمعاينة' : 'SERVICE & ON-SITE VISITS'}</span>
                  </div>
                  <p className="font-arabic-luxury text-base sm:text-lg font-bold text-[#FFFDF8]">
                    {language === 'ar'
                      ? 'عمّان وجميع محافظات الأردن'
                      : 'Amman & All Governorates in Jordan'}
                  </p>
                  <p className="text-xs text-[#F5EFE4]/75 font-arabic-luxury leading-relaxed">
                    {language === 'ar'
                      ? 'استشارات أونلاين مع معاينة وأخذ قياسات دقيقة في موقعكم.'
                      : 'Online catalog guidance with precision on-site measurements.'}
                  </p>
                </div>

                {/* Direct Telephone */}
                <div className="space-y-1.5 pb-5 border-b border-white/10">
                  <span className="text-xs font-arabic-luxury text-[#B6975B] font-semibold block">
                    {language === 'ar' ? 'الهاتف المباشر' : 'DIRECT PHONE'}
                  </span>
                  <a
                    href={BUSINESS_CONFIG.telUrl}
                    dir="ltr"
                    style={{ unicodeBidi: 'isolate' }}
                    className="inline-flex items-center gap-2.5 font-mono text-lg sm:text-xl font-bold text-[#FFFDF8] hover:text-[#B6975B] transition-colors tabular-nums py-1"
                  >
                    <Phone className="w-4 h-4 text-[#B6975B] shrink-0" aria-hidden="true" />
                    <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                  </a>
                </div>

                {/* Direct Channels */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={BUSINESS_CONFIG.getWhatsAppUrl(language, 'general')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#25D366]/16 hover:bg-[#25D366]/26 border border-[#25D366]/45 text-[#FFFDF8] flex items-center justify-center gap-2 text-xs font-arabic-luxury font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                    <span>{language === 'ar' ? 'واتساب مباشر' : 'WhatsApp'}</span>
                  </a>

                  <a
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-chip-dark min-h-[46px] px-4 py-2.5 rounded-xl text-[#F5EFE4] hover:text-[#B6975B] hover:border-[#B6975B]/60 flex items-center justify-center gap-2 text-xs font-arabic-luxury font-semibold transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#B6975B] shrink-0" aria-hidden="true" />
                    <span dir="ltr">@istatieh.decor</span>
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs text-[#F5EFE4]/70 font-arabic-luxury">
                {language === 'ar'
                  ? 'السبت – الخميس · 9:30 صباحاً – 8:30 مساءً'
                  : 'Saturday – Thursday · 9:30 AM – 8:30 PM'}
              </div>
            </div>
          </div>

          {/* Consultation & Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 flex">
            <div className="glass-panel-dark w-full p-6 sm:p-8 lg:p-9 rounded-3xl flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="thankyou"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    aria-live="polite"
                    className="py-10 text-center space-y-5"
                  >
                    <div className="w-16 h-16 mx-auto rounded-full bg-[#B6975B]/20 text-[#B6975B] flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                    </div>

                    <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#FFFDF8]">
                      {language === 'ar' ? 'شكراً لتواصلكم معنا' : 'Thank You for Reaching Out'}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#F5EFE4]/85 font-arabic-luxury max-w-md mx-auto leading-relaxed">
                      {language === 'ar'
                        ? 'تم تسجيل طلبكم بنجاح وسيتواصل فريقنا معكم قريباً.'
                        : 'Your request has been received. Our specialist will contact you shortly.'}
                    </p>

                    <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={getSubmittedWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-[#1C060B] font-arabic-luxury font-bold text-xs shadow-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                        <span>
                          {language === 'ar' ? 'تأكيد فوري عبر واتساب' : 'Send via WhatsApp'}
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setIsSubmitted(false);
                          setHasSubmitAttempted(false);
                          setTouched({});
                          setErrors({});
                          setFormData({
                            fullName: '',
                            phone: '',
                            service: 'wallpaper',
                            message: '',
                          });
                        }}
                        className="w-full sm:w-auto glass-chip-dark min-h-[46px] px-5 py-3 rounded-xl hover:border-[#B6975B] text-xs font-arabic-luxury text-[#F5EFE4] cursor-pointer transition-colors"
                      >
                        {language === 'ar' ? 'استفسار جديد' : 'New Inquiry'}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form noValidate onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#FFFDF8] pb-1">
                      {language === 'ar' ? 'طلب معاينة أو استشارة' : 'Book a Consultation'}
                    </h3>

                    {/* Accessible Error Summary */}
                    {hasSubmitAttempted && errorEntries.length > 0 && (
                      <div
                        ref={errorSummaryRef}
                        tabIndex={-1}
                        role="alert"
                        aria-live="assertive"
                        className="p-3.5 rounded-xl bg-red-950/65 backdrop-blur-md border border-red-400/50 text-red-100 space-y-1.5 focus:outline-none"
                      >
                        <div className="flex items-center gap-2 text-xs font-bold font-arabic-luxury">
                          <AlertCircle className="w-4 h-4 text-red-300 shrink-0" aria-hidden="true" />
                          <span>
                            {language === 'ar'
                              ? 'يرجى استكمال الحقول المطلوبة:'
                              : 'Please complete required fields:'}
                          </span>
                        </div>
                        <ul className="text-xs font-arabic-luxury space-y-1 ps-6 list-disc">
                          {errorEntries.map(([field, msg]) => (
                            <li key={field}>
                              <button
                                type="button"
                                onClick={() => {
                                  if (field === 'fullName') fullNameRef.current?.focus();
                                  if (field === 'phone') phoneRef.current?.focus();
                                }}
                                className="underline text-start hover:text-white cursor-pointer"
                              >
                                {msg}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="block text-xs font-arabic-luxury text-[#F5EFE4]/90 mb-1.5 font-medium"
                        >
                          {language === 'ar' ? 'الاسم الكريم *' : 'Full Name *'}
                        </label>
                        <input
                          ref={fullNameRef}
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          aria-required="true"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                          value={formData.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          onBlur={() => handleFieldBlur('fullName')}
                          placeholder={language === 'ar' ? 'الاسم الكامل' : 'Your name'}
                          className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-white/[0.06] border text-sm text-[#FFFDF8] placeholder-[#F5EFE4]/40 transition-colors font-arabic-luxury ${
                            errors.fullName
                              ? 'border-red-400 focus:border-red-300'
                              : 'border-white/15 focus:border-[#B6975B] focus:bg-white/[0.09]'
                          }`}
                        />
                        {errors.fullName && (
                          <p id="error-fullName" className="text-xs text-red-300 mt-1 font-arabic-luxury">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-arabic-luxury text-[#F5EFE4]/90 mb-1.5 font-medium"
                        >
                          {language === 'ar' ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                        </label>
                        <input
                          ref={phoneRef}
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          dir="ltr"
                          autoComplete="tel"
                          required
                          aria-required="true"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'error-phone' : undefined}
                          value={formData.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          onBlur={() => handleFieldBlur('phone')}
                          placeholder="078 787 8601"
                          className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-white/[0.06] border text-sm text-[#FFFDF8] placeholder-[#F5EFE4]/40 transition-colors font-mono rtl:text-right ltr:text-left ${
                            errors.phone
                              ? 'border-red-400 focus:border-red-300'
                              : 'border-white/15 focus:border-[#B6975B] focus:bg-white/[0.09]'
                          }`}
                        />
                        {errors.phone && (
                          <p id="error-phone" className="text-xs text-red-300 mt-1 font-arabic-luxury">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-arabic-luxury text-[#F5EFE4]/90 mb-1.5 font-medium"
                      >
                        {language === 'ar' ? 'الخدمة المطلوبة' : 'Service'}
                      </label>
                      <div className="relative">
                        <select
                          id="contact-service"
                          name="service"
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              service: e.target.value as InquiryFormState['service'],
                            })
                          }
                          className="w-full min-h-[46px] ps-4 pe-10 py-2.5 rounded-xl bg-[#2A0B10]/90 border border-white/15 text-sm text-[#FFFDF8] focus:border-[#B6975B] transition-colors font-arabic-luxury appearance-none cursor-pointer"
                        >
                          <option value="wallpaper">
                            {language === 'ar' ? 'ورق جدران أوروبي' : 'European Wallpaper'}
                          </option>
                          <option value="curtains">
                            {language === 'ar' ? 'ستائر تفصيل وأقمشة' : 'Custom Curtains & Drapery'}
                          </option>
                          <option value="interior_finishes">
                            {language === 'ar' ? 'تكسيات جدارية ثلاثية الأبعاد' : '3D Wall Finishes'}
                          </option>
                          <option value="consultation">
                            {language === 'ar' ? 'زيارة معاينة وقياسات في عمّان' : 'On-Site Measurement Visit'}
                          </option>
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="w-4 h-4 text-[#B6975B] pointer-events-none absolute top-1/2 -translate-y-1/2 end-3.5"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-arabic-luxury text-[#F5EFE4]/90 mb-1.5 font-medium"
                      >
                        {language === 'ar' ? 'ملاحظات إضافية (اختياري)' : 'Notes (Optional)'}
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={2}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={
                          language === 'ar'
                            ? 'نوع المساحة أو الاستفسار...'
                            : 'Room details or preferences...'
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-sm text-[#FFFDF8] placeholder-[#F5EFE4]/40 focus:border-[#B6975B] focus:bg-white/[0.09] transition-colors resize-none font-arabic-luxury"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      aria-busy={isSubmitting}
                      className="w-full min-h-[48px] py-3.5 px-6 rounded-xl bg-gradient-to-b from-[#d2b374] to-[#B6975B] hover:from-[#ddc086] hover:to-[#c9aa6d] text-[#2A0B10] font-arabic-luxury font-bold text-xs flex items-center justify-center gap-2 transition-all duration-200 shadow-xl cursor-pointer active:scale-[0.98]"
                    >
                      {isSubmitting ? (
                        <span>{language === 'ar' ? 'جارٍ الإرسال...' : 'Sending...'}</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{language === 'ar' ? 'إرسال الطلب' : 'Submit Request'}</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
