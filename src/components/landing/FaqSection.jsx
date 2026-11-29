import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollReveal } from '../../hooks/useScrollReveal';
import FaqAccordion from '../sections/FaqAccordion';

const FAQS = [
  {
    id: 'home-faq-1',
    q: 'What is CertiScholar?',
    a: 'CertiScholar is the official online scholarship portal for Lovely Professional University. It allows students to upload their academic certificates, check eligibility automatically, and receive university fee discounts without paperwork.',
  },
  {
    id: 'home-faq-2',
    q: 'Who can apply for scholarships?',
    a: 'All undergraduate and postgraduate students enrolled at Lovely Professional University. Scholarships are available for high test scores (LPUNEST / JEE / 12th Board marks), family financial need, sports achievements, and defense personnel wards.',
  },
  {
    id: 'home-faq-3',
    q: 'How are my documents verified?',
    a: 'When you upload your marksheets or connect DigiLocker, the system securely reads your marks and checks them against official board records. This ensures fast verification with zero manual calculation errors.',
  },
  {
    id: 'home-faq-4',
    q: 'Can I receive more than one scholarship?',
    a: 'The system automatically checks every scholarship you qualify for and awards you the single highest benefit so you save the maximum amount on your tuition fees.',
  },
  {
    id: 'home-faq-5',
    q: 'Who reviews and approves my scholarship?',
    a: 'Applications are reviewed by an official university committee comprising academic deans, the registrar, and student welfare officers to ensure every decision is fair and honest.',
  },
  {
    id: 'home-faq-6',
    q: 'How is the scholarship money given to me?',
    a: 'Once approved, your scholarship grant is directly applied to your university fee account, reducing the tuition amount you need to pay for college.',
  },
];

/**
 * Landing page FAQ section backed by reusable FaqAccordion.
 */
export default function FaqSection() {
  const { t } = useTranslation('landing');
  const rawFaqs = t('faqPreview.items', { returnObjects: true });
  const items = Array.isArray(rawFaqs) ? rawFaqs : FAQS;

  return (
    <section id="faq" className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-16 sm:py-24 select-none">
      <div className="w-full space-y-10">
        <ScrollReveal yOffset={30}>
          <div className="space-y-3">
            <h2 className="font-['Manrope'] font-medium text-[38px] sm:text-[48px] leading-[1.12] text-[#171717] tracking-[-0.04em]">
              {t('faqPreview.headline')}
            </h2>
            <p className="text-[15.5px] text-[#5f5f66] leading-relaxed font-normal font-['Manrope'] max-w-2xl">
              {t('faqPreview.subheadline')}
            </p>
          </div>
        </ScrollReveal>

        <FaqAccordion
          id="landing-faq-list"
          items={items}
          allowMultiple={false}
          defaultOpenIds={['home-faq-1']}
          variant="landing"
        />
      </div>
    </section>
  );
}
