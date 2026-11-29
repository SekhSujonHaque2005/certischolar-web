import React from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Clock, List } from 'lucide-react';
import { ScrollReveal } from '../../hooks/useScrollReveal';

export default function HowItWorksSteps({
  onViewAllSchemes = () => {
    const el = document.getElementById('scholarships');
    el?.scrollIntoView({ behavior: 'smooth' });
  },
}) {
  const { t } = useTranslation('landing');
  const rawOptions = t('howItWorks.step1.options', { returnObjects: true });
  const step1Options = Array.isArray(rawOptions)
    ? rawOptions
    : ['Merit & Board Marks', 'Need-Based Financial Aid', 'Sports & Defense Wards'];
  const rawStep2Items = t('howItWorks.step2.items', { returnObjects: true });
  const step2Items = Array.isArray(rawStep2Items) ? rawStep2Items : [];
  const item0 = step2Items[0] || {
    title: 'DigiLocker Marksheet',
    meta: 'Class 12 Marks · Verified',
    status: 'Verified',
  };
  const item1 = step2Items[1] || {
    title: 'Eligibility Check',
    meta: 'Cutoff 94.2% · 100% Eligible',
    status: '100%',
  };
  const item2 = step2Items[2] || {
    title: 'Faculty Committee',
    meta: 'Official Sign-off · In Review',
    status: 'Pending',
  };

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-[#f4f4f5]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 space-y-16">
        
        {/* Top Centered Pill Button matching Framer media_1795038256939_d564954d.png */}
        <ScrollReveal yOffset={20}>
          <div className="flex flex-col items-center justify-center space-y-12">
            <button
              onClick={onViewAllSchemes}
              className="bg-[#171717] hover:bg-black text-white px-6 py-2.5 rounded-full text-xs font-semibold shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer font-['Manrope']"
            >
              {t('howItWorks.viewAllCta')}
            </button>
            
            {/* Top Full-Width Subtle Divider */}
            <div className="w-full border-t border-slate-300/60" />
          </div>
        </ScrollReveal>

        {/* Centered Headline matching Framer */}
        <ScrollReveal yOffset={30}>
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-['Manrope'] font-medium text-[36px] sm:text-[46px] lg:text-[50px] leading-[1.12] text-[#171717] tracking-[-0.035em]">
              {t('howItWorks.headlineLine1')}<br />{t('howItWorks.headlineLine2')}
            </h2>
          </div>
        </ScrollReveal>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Step 01 */}
          <ScrollReveal delay={0} yOffset={40} className="h-full">
            <div className="bg-white rounded-[26px] p-6 sm:p-7 shadow-[0_1px_3px_rgba(23,23,23,0.05)] border border-slate-200/60 flex flex-col justify-between min-h-[510px] h-full">
              
              {/* Canvas: Silvery Gray Outer Box with Floating White Card */}
              <div className="w-full bg-[#eaeaea] rounded-[20px] p-5 flex items-center justify-center min-h-[260px]">
                <div className="bg-white rounded-[16px] p-4 shadow-[0_10px_25px_rgba(0,0,0,0.08)] w-full max-w-[270px] space-y-2.5">
                  <span className="text-[11.5px] font-medium text-slate-900 font-['Manrope'] tracking-tight block">
                    {t('howItWorks.step1.cardTitle')}
                  </span>
                  
                  {/* Option 1: Selected */}
                  <div className="bg-white p-2.5 rounded-xl border border-slate-900 flex items-center justify-between text-[11px] font-medium text-[#171717]">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A2B] shrink-0"></span>
                      <span>{step1Options[0]}</span>
                    </div>
                  </div>

                  {/* Option 2 */}
                  <div className="bg-white/80 p-2.5 rounded-xl border border-slate-200 flex items-center justify-between text-[11px] font-normal text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0"></span>
                      <span>{step1Options[1]}</span>
                    </div>
                  </div>

                  {/* Option 3 */}
                  <div className="bg-white/80 p-2.5 rounded-xl border border-slate-200 flex items-center justify-between text-[11px] font-normal text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0"></span>
                      <span>{step1Options[2]}</span>
                    </div>
                  </div>

                  {/* Button */}
                  <div className="bg-[#171717] text-white text-center py-2 rounded-xl text-[11px] font-medium tracking-tight mt-1 shadow-xs font-['Manrope']">
                    {t('howItWorks.step1.cardButton')}
                  </div>
                </div>
              </div>

              {/* Copy */}
              <div className="space-y-2 pt-6">
                <span className="text-[11px] font-mono font-medium text-[#52525b] font-['Manrope'] block">
                  {t('howItWorks.step1.tag')}
                </span>
                <h3 className="text-[20px] font-semibold text-[#171717] tracking-tight font-['Manrope']">
                  {t('howItWorks.step1.title')}
                </h3>
                <p className="text-[13px] text-[#52525b] leading-relaxed font-normal font-['Manrope']">
                  {t('howItWorks.step1.description')}
                </p>
              </div>

            </div>
          </ScrollReveal>

          {/* Step 02 */}
          <ScrollReveal delay={120} yOffset={80} className="h-full">
            <div className="bg-white rounded-[26px] p-6 sm:p-7 shadow-[0_1px_3px_rgba(23,23,23,0.05)] border border-slate-200/60 flex flex-col justify-between min-h-[510px] h-full">
              
              {/* Canvas: Silvery Gray Outer Box with Floating White Card */}
              <div className="w-full bg-[#eaeaea] rounded-[20px] p-5 flex items-center justify-center min-h-[260px]">
                <div className="bg-white rounded-[16px] p-4 shadow-[0_10px_25px_rgba(0,0,0,0.08)] w-full max-w-[270px] space-y-2.5">
                  
                  {/* Item 1: Completed */}
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200/70 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-[11px] font-medium text-[#171717]">{item0.title}</div>
                        <div className="text-[9.5px] text-[#52525b]">{item0.meta}</div>
                      </div>
                    </div>
                    <span className="text-[10.5px] font-semibold text-emerald-700">{item0.status}</span>
                  </div>

                  {/* Item 2: Active with Progress Bar */}
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200/70 space-y-1.5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-5 h-5 rounded-full bg-[#FF5A2B]/15 text-[#b93815] flex items-center justify-center shrink-0">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="text-[11px] font-medium text-[#171717]">{item1.title}</div>
                          <div className="text-[9.5px] text-[#52525b]">{item1.meta}</div>
                        </div>
                      </div>
                      <span className="text-[10.5px] font-bold text-[#b93815]">{item1.status}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#b93815] h-full rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>

                  {/* Item 3: Up Next */}
                  <div className="bg-white/80 p-2.5 rounded-xl border border-slate-200/50 flex items-center justify-between opacity-75">
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-slate-100 text-[#52525b] flex items-center justify-center shrink-0">
                        <List className="w-3 h-3" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-[11px] font-medium text-[#171717]">{item2.title}</div>
                        <div className="text-[9.5px] text-[#52525b]">{item2.meta}</div>
                      </div>
                    </div>
                    <span className="text-[10.5px] font-medium text-[#52525b]">{item2.status}</span>
                  </div>

                </div>
              </div>

              {/* Copy */}
              <div className="space-y-2 pt-6">
                <span className="text-[11px] font-mono font-medium text-[#52525b] font-['Manrope'] block">
                  {t('howItWorks.step2.tag')}
                </span>
                <h3 className="text-[20px] font-semibold text-[#171717] tracking-tight font-['Manrope']">
                  {t('howItWorks.step2.title')}
                </h3>
                <p className="text-[13px] text-[#52525b] leading-relaxed font-normal font-['Manrope']">
                  {t('howItWorks.step2.description')}
                </p>
              </div>

            </div>
          </ScrollReveal>

          {/* Step 03 */}
          <ScrollReveal delay={240} yOffset={120} className="h-full">
            <div className="bg-white rounded-[26px] p-6 sm:p-7 shadow-[0_1px_3px_rgba(23,23,23,0.05)] border border-slate-200/60 flex flex-col justify-between min-h-[510px] h-full">
              
              {/* Canvas: Silvery Gray Outer Box with Floating White Card */}
              <div className="w-full bg-[#eaeaea] rounded-[20px] p-5 flex items-center justify-center min-h-[260px]">
                <div className="bg-white rounded-[16px] p-4 shadow-[0_10px_25px_rgba(0,0,0,0.08)] w-full max-w-[270px] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#171717] font-['Manrope']">
                      {t('howItWorks.step3.cardHeader')}
                    </span>
                    <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden shadow-2xs border border-white">
                    <img
                      src="/images/step-card.jpg"
                      alt={t('howItWorks.step3.imageAlt')}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Status Bar */}
                  <div className="bg-white p-2 rounded-xl border border-slate-200/60 flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-[10.5px] font-semibold text-[#171717]">{t('howItWorks.step3.statusTitle')}</div>
                      <div className="text-[9px] text-[#52525b]">{t('howItWorks.step3.statusSubtitle')}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Copy */}
              <div className="space-y-2 pt-6">
                <span className="text-[11px] font-mono font-medium text-[#52525b] font-['Manrope'] block">
                  {t('howItWorks.step3.tag')}
                </span>
                <h3 className="text-[20px] font-semibold text-[#171717] tracking-tight font-['Manrope']">
                  {t('howItWorks.step3.title')}
                </h3>
                <p className="text-[13px] text-[#52525b] leading-relaxed font-normal font-['Manrope']">
                  {t('howItWorks.step3.description')}
                </p>
              </div>

            </div>
          </ScrollReveal>

        </div>

        {/* Bottom Full-Width Divider & Centered Quote matching Framer media_1795038256939_d564954d.png */}
        <ScrollReveal yOffset={20}>
          <div className="space-y-12 pt-4">
            <div className="w-full border-t border-slate-300/60" />
            <div className="text-center max-w-xl mx-auto">
              <p className="font-['Manrope'] font-normal text-[22px] sm:text-[26px] lg:text-[28px] leading-snug tracking-[-0.03em] text-[#171717]">
                {t('howItWorks.closingQuote')}
              </p>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
