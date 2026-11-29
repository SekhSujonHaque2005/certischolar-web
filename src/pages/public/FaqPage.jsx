import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Search, Send, X } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import PageHero from '../../components/sections/PageHero';
import ClosingCtaSection from '../../components/sections/ClosingCtaSection';
import FaqAccordion from '../../components/sections/FaqAccordion';
import FilterTabBar from '../../components/common/FilterTabBar';
import DialogModal from '../../components/common/DialogModal';
import AriaListbox from '../../components/common/AriaListbox';
import { Eyebrow, RollingButton } from '../../components/framer/FramerArtwork';

const CATEGORIES = [
  { id: 'all', label: 'All Questions' },
  { id: 'general', label: 'General Questions' },
  { id: 'eligibility', label: 'Who Can Apply' },
  { id: 'ocr', label: 'Documents & DigiLocker' },
  { id: 'disbursement', label: 'Fee Savings & Status' },
  { id: 'quorum', label: 'Reviews & Privacy' },
];

const SUPPORT_TOPICS = [
  'Eligibility & Rules',
  'Reading Marksheets & Scans',
  'DigiLocker Help',
  'Tuition Fee Discounts & Status',
  'Committee Review & Appeals',
];

const FAQS = [
  {
    id: 'faq-1',
    category: 'general',
    q: 'What is CertiScholar and how does it help university students?',
    a: 'CertiScholar helps students find campus scholarships, check if their documents are clear, upload marksheets online, and track every step from application to fee discount in one place.',
  },
  {
    id: 'faq-2',
    category: 'general',
    q: 'How do I see open scholarships and start applying?',
    a: 'Open the Scholarships page to browse merit awards, LPUNEST grants, family income support, sports awards, international options, and special family categories. Each card clearly shows what documents are needed before you begin.',
  },
  {
    id: 'faq-3',
    category: 'eligibility',
    q: 'Who can apply for scholarships on CertiScholar?',
    a: 'Students who meet the published university scholarship notices can apply. Tracks cover entrance scores, board exam marks, family income support (EWS), sports achievements, international study records, and eligible staff or defence wards.',
  },
  {
    id: 'faq-4',
    category: 'eligibility',
    q: 'How do I know why a scholarship matched or did not match?',
    a: 'Every match uses the university official scholarship guidelines, not hidden guesses. Before you apply, you can see the required percentage, income limit, and documents side by side.',
  },
  {
    id: 'faq-5',
    category: 'eligibility',
    q: 'Can I combine more than one scholarship or external financial aid?',
    a: 'University rules decide whether two internal scholarships can be combined in the same term. If you qualify for more than one campus waiver, CertiScholar applies the highest allowed discount, and you can also apply separately for government aid or bank loans.',
  },
  {
    id: 'faq-6',
    category: 'ocr',
    q: 'Which documents do I need to upload for marks and income checks?',
    a: 'For academic merit scholarships, upload your official Class 10, Class 12, or semester marksheet from recognized boards such as CBSE, ICSE, NIOS, or state boards. For family income support, upload a valid income certificate from a Tehsildar or Magistrate.',
  },
  {
    id: 'faq-7',
    category: 'ocr',
    q: 'Can I bring my certificates from DigiLocker instead of uploading photos?',
    a: 'Yes. You can connect DigiLocker to fetch your official digital certificates directly from your education board, or upload a clear PDF or photo of your document.',
  },
  {
    id: 'faq-8',
    category: 'ocr',
    q: 'What happens if the system misreads a number on my marksheet?',
    a: 'An automated read never rejects a student on its own. Whenever a number is blurry or uncertain, a university staff member looks at your uploaded page directly and enters the verified marks.',
  },
  {
    id: 'faq-9',
    category: 'disbursement',
    q: 'How is an approved scholarship added to my college fees?',
    a: 'Approved scholarships are applied directly to your university tuition fee account so your payable semester fees are reduced automatically, along with an official award letter.',
  },
  {
    id: 'faq-10',
    category: 'disbursement',
    q: 'Where can I check my application status and download my award letter?',
    a: 'Sign in to check your step-by-step progress across upload, staff check, and committee approval. Once approved, your official award letter and fee discount summary appear inside your student dashboard.',
  },
  {
    id: 'faq-11',
    category: 'quorum',
    q: 'Who makes the final scholarship decision and can I request a recheck?',
    a: 'After documents are verified, the university Scholarship Committee reviews your file and records the final award decision. If you believe something was missed, you can send an appeal with supporting documents.',
  },
  {
    id: 'faq-12',
    category: 'quorum',
    q: 'How does CertiScholar keep my marksheets and family income papers safe?',
    a: 'Your documents are kept private under Indian student privacy rules, stored securely, masked from unauthorized staff, and tracked whenever anyone opens or updates a file.',
  },
];

const HERO_WORDS = [
  { text: 'Questions?', br: true },
  { text: "We've", br: false },
  { text: 'Got', br: false },
  { text: 'You.', br: false },
];

export default function FaqPage({
  currentView = 'faq',
  onNavigateHome = () => {},
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
}) {
  const { t } = useTranslation('faq');
  const reduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [supportFormSubmitted, setSupportFormSubmitted] = useState(false);
  const [generatedTicketId, setGeneratedTicketId] = useState('');
  const [supportError, setSupportError] = useState('');

  const rawCategories = t('categories', { returnObjects: true });
  const categories = Array.isArray(rawCategories) ? rawCategories : CATEGORIES;

  const rawSupportTopics = t('supportModal.topics', { returnObjects: true });
  const supportTopics = Array.isArray(rawSupportTopics) ? rawSupportTopics : SUPPORT_TOPICS;

  const rawFaqs = t('items', { returnObjects: true });
  const faqs = Array.isArray(rawFaqs) ? rawFaqs : FAQS;

  const rawHeroWords = t('hero.titleWords', { returnObjects: true });
  const heroWords = Array.isArray(rawHeroWords) ? rawHeroWords : HERO_WORDS;

  const [supportFormData, setSupportFormData] = useState({
    name: '',
    regNumber: '',
    email: '',
    topic: '',
    message: '',
  });

  const activeTopic = supportTopics.includes(supportFormData.topic)
    ? supportFormData.topic
    : supportTopics[0];

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqs.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return `${item.q} ${item.a}`.toLowerCase().includes(q);
    });
  }, [activeCategory, faqs, searchQuery]);

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (
      !supportFormData.name.trim() ||
      !supportFormData.email.trim() ||
      !supportFormData.message.trim()
    ) {
      setSupportError(t('supportModal.errorRequired'));
      return;
    }

    setSupportError('');
    setGeneratedTicketId(`TKT-${Math.floor(100000 + Math.random() * 900000)}`);
    setSupportFormSubmitted(true);
  };

  const resetAndCloseModal = () => {
    setIsSupportModalOpen(false);
    setSupportFormSubmitted(false);
    setSupportError('');
    setSupportFormData({
      name: '',
      regNumber: '',
      email: '',
      topic: '',
      message: '',
    });
  };

  const animatedHeadline = heroWords.map((word, idx) => (
    <React.Fragment key={`${word.text}-${idx}`}>
      {reduced ? (
        <span className="inline-block mr-[0.22em]">{word.text}</span>
      ) : (
        <motion.span
          className="inline-block mr-[0.22em]"
          initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            type: 'spring',
            duration: 0.9,
            bounce: 0,
            delay: 0.05 + idx * 0.04,
          }}
        >
          {word.text}
        </motion.span>
      )}
      {word.br && <br />}
    </React.Fragment>
  ));

  return (
    <PublicLayout
      currentView={currentView}
      layoutMode="sheet"
      onNavigateHome={onNavigateHome}
      onNavigateLogin={onNavigateLogin}
      onNavigateRegister={onNavigateRegister}
    >
      {/* Section 1: Opening Hero */}
      <PageHero
        heroVariant="compact"
        ariaLabel={t('hero.ariaLabel')}
        eyebrow={t('hero.eyebrow')}
        title={animatedHeadline}
        description={t('hero.description')}
        glyphShape="asterisk"
        artKind="bulb"
      />

      {/* Section 2: Filter Tabs + Accordion List */}
      <section aria-labelledby="faq-questions-heading" className="w-full">
        <div className="w-full px-4 pt-[40px] pb-[56px] md:px-7 md:pt-[56px] md:pb-[80px] xl:px-10 xl:pt-[72px] xl:pb-[100px] flex flex-col items-center gap-[22px] md:gap-[29px] xl:gap-[36px]">
          <h2 id="faq-questions-heading" className="sr-only">
            {t('sectionHeading')}
          </h2>

          {/* Framer Live FAQ Search Pill (PUB-008) */}
          <div className="w-full max-w-[640px] relative">
            <Search
              className="w-4 h-4 text-[#52525b] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              aria-label={t('searchPlaceholder')}
              className="w-full min-h-[48px] pl-11 pr-11 rounded-full bg-[#f4f4f5] text-[15px] text-[#171717] placeholder:text-[#5f5f66] border border-[rgba(23,23,23,0.09)] focus:bg-white focus:border-[#171717] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t('clearSearch')}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#52525b] hover:text-[#171717] hover:bg-[#e4e4e7] absolute right-1.5 top-1/2 -translate-y-1/2 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <FilterTabBar
            tabs={categories}
            activeId={activeCategory}
            onChange={setActiveCategory}
            controlsId="faq-accordion-list"
            ariaLabel={t('categoriesAria')}
            idPrefix="faq-tab"
          />

          <FaqAccordion
            id="faq-accordion-list"
            items={filteredFaqs}
            allowMultiple
            variant="framer"
            emptyTitle={t('emptyState.title')}
            emptyDescription={t('emptyState.description')}
          />
        </div>
      </section>

      {/* Section 3: Closing CTA */}
      <ClosingCtaSection
        ariaLabel={t('closingCta.ariaLabel')}
        eyebrow={t('closingCta.eyebrow')}
        title={t('closingCta.title')}
        description={t('closingCta.description')}
        buttonLabel={t('closingCta.buttonLabel')}
        onAction={() => setIsSupportModalOpen(true)}
        variant="sheet"
      />

      {/* Accessible Student Helpdesk Support Query Modal */}
      <DialogModal
        open={isSupportModalOpen}
        onClose={resetAndCloseModal}
        titleId="support-modal-title"
        closeLabel={t('supportModal.closeLabel')}
      >
        {supportFormSubmitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#bfe9d2] text-[#171717] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
            </div>
            <h2
              id="support-modal-title"
              className="text-2xl font-medium tracking-[-0.03em] text-[#171717]"
            >
              {t('supportModal.successTitle')}
            </h2>
            <p className="text-sm text-[#5f5f66] max-w-sm mx-auto leading-relaxed">
              {t('supportModal.successMessage', {
                ticketId: generatedTicketId,
                topic: activeTopic,
                email: supportFormData.email,
              })}
            </p>
            <div className="pt-2">
              <RollingButton label={t('supportModal.done')} variant="dark" onClick={resetAndCloseModal} />
            </div>
          </div>
        ) : (
          <form onSubmit={handleSupportSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5 pr-8">
              <Eyebrow label={t('supportModal.eyebrow')} />
              <h2
                id="support-modal-title"
                className="text-2xl font-medium tracking-[-0.03em] text-[#171717]"
              >
                {t('supportModal.title')}
              </h2>
              <p className="text-xs text-[#5f5f66]">
                {t('supportModal.subtitle')}
              </p>
            </div>

            {supportError && (
              <div
                role="alert"
                className="rounded-xl bg-[#f4f4f5] border border-[#171717]/20 px-3.5 py-2.5 text-xs font-medium text-[#171717]"
              >
                {supportError}
              </div>
            )}

            <div className="space-y-3 pt-1">
              <div>
                <label htmlFor="support-name" className="text-xs font-semibold text-[#171717] block mb-1">
                  {t('supportModal.nameLabel')}
                </label>
                <input
                  id="support-name"
                  type="text"
                  required
                  value={supportFormData.name}
                  onChange={(e) => setSupportFormData({ ...supportFormData, name: e.target.value })}
                  placeholder={t('supportModal.namePlaceholder')}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f4f5] text-sm text-[#171717] placeholder:text-[#5f5f66] border border-[rgba(23,23,23,0.09)] focus:bg-white focus:outline-none focus:border-[#171717]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="support-reg" className="text-xs font-semibold text-[#171717] block mb-1">
                    {t('supportModal.regLabel')}
                  </label>
                  <input
                    id="support-reg"
                    type="text"
                    value={supportFormData.regNumber}
                    onChange={(e) => setSupportFormData({ ...supportFormData, regNumber: e.target.value })}
                    placeholder={t('supportModal.regPlaceholder')}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f4f5] text-sm text-[#171717] placeholder:text-[#5f5f66] border border-[rgba(23,23,23,0.09)] focus:bg-white focus:outline-none focus:border-[#171717]"
                  />
                </div>

                <div>
                  <label htmlFor="support-email" className="text-xs font-semibold text-[#171717] block mb-1">
                    {t('supportModal.emailLabel')}
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    required
                    value={supportFormData.email}
                    onChange={(e) => setSupportFormData({ ...supportFormData, email: e.target.value })}
                    placeholder={t('supportModal.emailPlaceholder')}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f4f5] text-sm text-[#171717] placeholder:text-[#5f5f66] border border-[rgba(23,23,23,0.09)] focus:bg-white focus:outline-none focus:border-[#171717]"
                  />
                </div>
              </div>

              <div>
                <span id="support-topic-label" className="text-xs font-semibold text-[#171717] block mb-1">
                  {t('supportModal.topicLabel')}
                </span>
                <AriaListbox
                  id="support-topic-listbox"
                  labelledBy="support-topic-label"
                  variant="field"
                  options={supportTopics}
                  value={activeTopic}
                  onChange={(topic) => setSupportFormData({ ...supportFormData, topic })}
                />
              </div>

              <div>
                <label htmlFor="support-message" className="text-xs font-semibold text-[#171717] block mb-1">
                  {t('supportModal.messageLabel')}
                </label>
                <textarea
                  id="support-message"
                  required
                  rows={3}
                  value={supportFormData.message}
                  onChange={(e) => setSupportFormData({ ...supportFormData, message: e.target.value })}
                  placeholder={t('supportModal.messagePlaceholder')}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f4f5] text-sm text-[#171717] placeholder:text-[#5f5f66] border border-[rgba(23,23,23,0.09)] focus:bg-white focus:outline-none focus:border-[#171717] resize-none"
                />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={resetAndCloseModal}
                className="min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold text-[#52525b] hover:text-[#171717] hover:bg-[#f4f4f5] transition-colors cursor-pointer"
              >
                {t('supportModal.cancel')}
              </button>
              <button
                type="submit"
                className="min-h-[44px] px-6 py-2 rounded-full bg-[#171717] hover:bg-black text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer shadow-sm transition-colors"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('supportModal.submit')}</span>
              </button>
            </div>
          </form>
        )}
      </DialogModal>
    </PublicLayout>
  );
}
