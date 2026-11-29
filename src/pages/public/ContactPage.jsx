import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, Headphones, Mail } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import PageHero from '../../components/sections/PageHero';
import ClosingCtaSection from '../../components/sections/ClosingCtaSection';
import AriaListbox from '../../components/common/AriaListbox';
import { RiseCard } from '../../components/framer/MotionPrimitives';
import { ArrowChip, Art, Eyebrow, RollingButton } from '../../components/framer/FramerArtwork';
import { navigateTo } from '../../utils/navigation';

/**
 * Framer Contact page adapted as PUB-010 Contact & Campus Welfare Support Hub.
 */
export default function ContactPage({
  currentView = 'contact',
  onNavigateHome = () => navigateTo('/'),
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
}) {
  const { t } = useTranslation(['pages', 'faq']);
  const rawTopics = t('faq:supportModal.topics', { returnObjects: true });
  const topics = Array.isArray(rawTopics) ? rawTopics : [];
  const rawCards = t('pages:contactPage.infoCards', { returnObjects: true });
  const infoCards = Array.isArray(rawCards) ? rawCards : [];

  const [submitState, setSubmitState] = useState('idle'); // idle | pending | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [ticketId, setTicketId] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    topic: '',
    message: '',
  });

  const activeTopic = topics.includes(formData.topic) ? formData.topic : topics[0] || '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitState('error');
      setErrorMsg(t('faq:supportModal.errorRequired'));
      return;
    }

    setErrorMsg('');
    setSubmitState('pending');
    setTimeout(() => {
      setTicketId(`TKT-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitState('success');
      setFormData({ name: '', email: '', subject: '', topic: '', message: '' });
    }, 300);
  };

  const icons = [Mail, Headphones, Clock];

  return (
    <PublicLayout
      currentView={currentView}
      layoutMode="sheet"
      onNavigateHome={onNavigateHome}
      onNavigateLogin={onNavigateLogin}
      onNavigateRegister={onNavigateRegister}
    >
      <PageHero
        heroVariant="compact"
        ariaLabel={t('pages:contactPage.hero.ariaLabel')}
        eyebrow={t('pages:contactPage.hero.eyebrow')}
        title={t('pages:contactPage.hero.title')}
        description={t('pages:contactPage.hero.description')}
        glyphShape="orbit"
        artKind="bubbles"
      />

      {/* Framer 2-Column Info Cards + Framed Contact Form */}
      <section className="w-full py-16 md:py-24 px-4 md:px-7 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 3 Info Cards */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {infoCards.map((card, idx) => {
              const IconComp = icons[idx % icons.length];
              return (
                <RiseCard
                  key={card.tag}
                  variant={['A', 'B', 'C'][idx % 3]}
                  className="bg-[#f4f4f5] rounded-[20px] p-5 sm:p-6 space-y-6 border border-[rgba(23,23,23,0.06)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-medium text-[#52525b]">{card.tag}</span>
                    <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#171717] border border-[rgba(23,23,23,0.08)]">
                      <IconComp className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-[20px] font-medium tracking-[-0.025em] text-[#171717]">
                      {card.value}
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-[#5f5f66]">
                      {card.note}
                    </p>
                  </div>
                </RiseCard>
              );
            })}
          </div>

          {/* Right Outer #f4f4f5 Wrapper enclosing Inner White Form Card */}
          <div className="lg:col-span-7">
            <RiseCard
              variant="B"
              className="bg-[#f4f4f5] rounded-[22px] p-2 border border-[rgba(23,23,23,0.06)]"
            >
              <div className="px-3 pt-2 pb-2.5 flex items-center justify-between">
                <span className="text-[13px] font-medium text-[#52525b]">
                  {t('pages:contactPage.formTag')}
                </span>
                <ArrowChip className="bg-[#171717]! text-white! border-[#171717]!" />
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-[16px] p-5 sm:p-7 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="text-xs font-semibold text-[#171717] block mb-1.5">
                      {t('faq:supportModal.nameLabel')}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t('faq:supportModal.namePlaceholder')}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f4f5] text-sm text-[#171717] placeholder:text-[#5f5f66] border border-[rgba(23,23,23,0.08)] focus:bg-white focus:outline-none focus:border-[#171717]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="text-xs font-semibold text-[#171717] block mb-1.5">
                      {t('faq:supportModal.emailLabel')}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t('faq:supportModal.emailPlaceholder')}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f4f5] text-sm text-[#171717] placeholder:text-[#5f5f66] border border-[rgba(23,23,23,0.08)] focus:bg-white focus:outline-none focus:border-[#171717]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="text-xs font-semibold text-[#171717] block mb-1.5">
                    {t('pages:contactPage.subjectLabel')}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={t('pages:contactPage.subjectPlaceholder')}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f4f5] text-sm text-[#171717] placeholder:text-[#5f5f66] border border-[rgba(23,23,23,0.08)] focus:bg-white focus:outline-none focus:border-[#171717]"
                  />
                </div>

                <div>
                  <span id="contact-topic-label" className="text-xs font-semibold text-[#171717] block mb-1.5">
                    {t('faq:supportModal.topicLabel')}
                  </span>
                  <AriaListbox
                    id="contact-topic-listbox"
                    labelledBy="contact-topic-label"
                    variant="field"
                    options={topics}
                    value={activeTopic}
                    onChange={(topic) => setFormData({ ...formData, topic })}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-xs font-semibold text-[#171717] block mb-1.5">
                    {t('faq:supportModal.messageLabel')}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t('faq:supportModal.messagePlaceholder')}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#f4f4f5] text-sm text-[#171717] placeholder:text-[#5f5f66] border border-[rgba(23,23,23,0.08)] focus:bg-white focus:outline-none focus:border-[#171717] resize-none"
                  />
                </div>

                {submitState === 'error' && errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl bg-[#f4f4f5] border border-[#171717]/20 px-4 py-2.5 text-xs font-medium text-[#171717]"
                  >
                    {errorMsg}
                  </div>
                )}

                {submitState === 'success' && (
                  <div
                    role="status"
                    className="rounded-xl bg-[#1F9D61] text-white px-4 py-3 text-xs font-semibold"
                  >
                    {t('pages:contactPage.successBanner', { ticketId })}
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitState === 'pending'}
                    className={`min-h-[44px] px-7 py-3 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      submitState === 'success'
                        ? 'bg-[#1F9D61] text-white'
                        : 'bg-[#171717] hover:bg-black text-white'
                    }`}
                  >
                    {submitState === 'pending'
                      ? t('pages:contactPage.sending')
                      : t('pages:contactPage.sendButton')}
                  </button>
                </div>
              </form>
            </RiseCard>
          </div>
        </div>
      </section>

      {/* Framer Quick Answers Panel matching /contact */}
      <section className="w-full px-4 md:px-7 xl:px-10 pb-8">
        <div className="bg-[#f4f4f5] rounded-[24px] p-7 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <Eyebrow label={t('pages:contactPage.quickAnswers.eyebrow')} />
            <h2 className="text-[28px] md:text-[36px] font-medium tracking-[-0.035em] text-[#171717] leading-tight">
              {t('pages:contactPage.quickAnswers.title')}
            </h2>
            <p className="text-[15px] text-[#5f5f66]">
              {t('pages:contactPage.quickAnswers.description')}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Art kind="bulb" className="w-20 h-20 hidden sm:block" />
            <RollingButton
              label={t('pages:contactPage.quickAnswers.buttonLabel')}
              variant="dark"
              onClick={() => navigateTo('/faq')}
            />
          </div>
        </div>
      </section>

      <ClosingCtaSection
        eyebrow={t('pages:contactPage.closingCta.eyebrow')}
        title={t('pages:contactPage.closingCta.title')}
        description={t('pages:contactPage.closingCta.description')}
        buttonLabel={t('pages:contactPage.closingCta.buttonLabel')}
        onAction={() => navigateTo('/scholarships')}
        variant="sheet"
      />
    </PublicLayout>
  );
}
