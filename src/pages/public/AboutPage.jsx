import React from 'react';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import PageHero from '../../components/sections/PageHero';
import EditorialHeader from '../../components/sections/EditorialHeader';
import ClosingCtaSection from '../../components/sections/ClosingCtaSection';
import FramerCard from '../../components/common/FramerCard';
import {
  RevealMedia,
  RiseCard,
  ZoomMedia,
} from '../../components/framer/MotionPrimitives';
import {
  Art,
  CountUpNumber,
  Eyebrow,
  Glyph,
  RollingButton,
} from '../../components/framer/FramerArtwork';

const STORY_STATS = [
  {
    id: 'stat-01',
    tag: '{ 01 }',
    glyph: 'burst',
    value: 4,
    suffix: '',
    label: 'Indian Languages',
    sublabel: 'English, Hindi, Punjabi & Bengali',
    variant: 'A',
  },
  {
    id: 'stat-02',
    tag: '{ 02 }',
    glyph: 'asterisk',
    value: 100,
    suffix: '%',
    label: 'Online Marksheet Upload',
    sublabel: 'Digital & Paperless Checks',
    variant: 'B',
  },
  {
    id: 'stat-03',
    tag: '{ 03 }',
    glyph: 'sun',
    value: 90,
    suffix: '%+',
    label: 'Clear Scan Reading Goal*',
    sublabel: 'Planned Campus Pilot Target',
    variant: 'C',
  },
];

const CORE_VALUES = [
  {
    id: 'val-01',
    tag: '{ value 01 }',
    shape: 'burst',
    title: 'Clear, Written Rules',
    desc: 'Every result points to official university scholarship notices so families always know why a decision was made.',
    variant: 'A',
  },
  {
    id: 'val-02',
    tag: '{ value 02 }',
    shape: 'grid',
    title: 'Clear Photo & Scan Checks',
    desc: 'Instant blur warnings help students upload readable marksheets and income certificates on the very first try.',
    variant: 'B',
  },
  {
    id: 'val-03',
    tag: '{ value 03 }',
    shape: 'wave',
    title: 'Human Review First',
    desc: 'Whenever an automated check is unsure, a real university staff member checks the page before any final decision.',
    variant: 'C',
  },
  {
    id: 'val-04',
    tag: '{ value 04 }',
    shape: 'bloom',
    title: 'Easy for Every Family',
    desc: 'Simple instructions in four languages guide students and parents step by step without confusing technical words.',
    variant: 'D',
  },
  {
    id: 'val-05',
    tag: '{ value 05 }',
    shape: 'orbit',
    title: 'Student Privacy First',
    desc: 'Marksheets and family income certificates stay private, protected, and visible only to authorized scholarship staff.',
    variant: 'A',
  },
];

const APPROACH_CHIPS = [
  'Clear Rules',
  'Scan Quality Help',
  'Committee Review',
  'Privacy Protection',
];

const STAKEHOLDERS = [
  {
    name: 'Sekh Sujon Haque',
    role: 'Student Project Creator & Designer',
    tag: '{ creator }',
    image: '/images/mentor-1.jpg',
    variant: 'A',
  },
  {
    name: 'Document Checker',
    role: 'Checks Marks & Certificates Side by Side',
    tag: '{ verification }',
    image: '/images/mentor-2.jpg',
    variant: 'B',
  },
  {
    name: 'Scholarship Policy Team',
    role: 'Updates Official University Rules',
    tag: '{ policy }',
    image: '/images/mentor-3.jpg',
    variant: 'C',
  },
  {
    name: 'Scholarship Committee',
    role: 'Approves Final Student Awards',
    tag: '{ committee }',
    image: '/images/mentor-4.jpg',
    variant: 'D',
  },
];

const INSTITUTION_REASONS = [
  'Instant clarity alerts catch blurry or cut-off marksheet photos before submission',
  'Supports CBSE, ICSE, NIOS, and state board marksheets in one shared format',
  'Follows published university rules consistently so every student is treated fairly',
  'Final awards are reviewed together by faculty and registrar committee members',
  'Follows Indian student data privacy rules with private storage and clear access logs',
];

export default function AboutPage({
  currentView = 'about',
  onNavigateHome = () => {},
  onNavigateLogin = () => {},
  onNavigateRegister = () => {},
  onNavigateStudentWorkspace = () => {},
  onNavigateScholarships = () => {},
}) {
  const { t } = useTranslation('about');

  const rawStats = t('ourStory.stats', { returnObjects: true });
  const storyStats = Array.isArray(rawStats) ? rawStats : STORY_STATS;

  const rawValues = t('coreValues.items', { returnObjects: true });
  const coreValues = Array.isArray(rawValues) ? rawValues : CORE_VALUES;

  const rawChips = t('approach.chips', { returnObjects: true });
  const approachChips = Array.isArray(rawChips) ? rawChips : APPROACH_CHIPS;

  const rawStakeholders = t('stakeholders.items', { returnObjects: true });
  const stakeholders = Array.isArray(rawStakeholders) ? rawStakeholders : STAKEHOLDERS;

  const rawReasons = t('whyInstitutions.reasons', { returnObjects: true });
  const institutionReasons = Array.isArray(rawReasons) ? rawReasons : INSTITUTION_REASONS;

  return (
    <PublicLayout
      currentView={currentView}
      layoutMode="sheet"
      onNavigateHome={onNavigateHome}
      onNavigateLogin={onNavigateLogin}
      onNavigateRegister={onNavigateRegister}
    >
      {/* Section 1: Opening Hero + Clean Campus Banner */}
      <PageHero
        heroVariant="about"
        ariaLabel={t('hero.ariaLabel')}
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        description={t('hero.description')}
        glyphShape="bloom"
        artKind="book"
        action={{
          label: t('hero.actionLabel'),
          variant: 'dark',
          onClick: onNavigateScholarships,
        }}
      >
        <RevealMedia className="w-full h-[260px] md:h-[400px] xl:h-[540px] rounded-[22px] md:rounded-[28px] overflow-hidden bg-[#e8e8eb]">
          <ZoomMedia className="w-full h-full">
            <img
              src="/images/lpu-campus-hero.jpg"
              alt={t('hero.imageAlt')}
              className="w-full h-full object-cover object-center"
            />
          </ZoomMedia>
        </RevealMedia>
      </PageHero>

      {/* Section 2: Our Story + Counters */}
      <section id="our-story" className="w-full py-16 md:py-24 xl:py-28">
        <div className="w-full px-4 md:px-7 xl:px-9 flex flex-col gap-12 md:gap-16">
          <EditorialHeader
            eyebrow={t('ourStory.eyebrow')}
            lead={t('ourStory.lead')}
            mutedLead={t('ourStory.mutedLead')}
            body={t('ourStory.body')}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {storyStats.map((stat) => (
              <RiseCard
                key={stat.id}
                variant={stat.variant}
                className="bg-[#f4f4f5] rounded-[22px] p-[22px] md:p-[26px] flex flex-col justify-between gap-10 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-[#52525b] tabular-nums">
                    {stat.tag}
                  </span>
                  <div className="w-[34px] h-[34px] shrink-0">
                    <Glyph
                      shape={stat.glyph}
                      color="#171717"
                      weight={5}
                      spin={24}
                      className="w-full h-full"
                    />
                  </div>
                </div>

                <div>
                  <div className="text-[52px] md:text-[56px] xl:text-[64px] font-medium leading-none tracking-[-0.045em] text-[#171717] tabular-nums">
                    <CountUpNumber value={stat.value} suffix={stat.suffix} />
                  </div>
                  <h3 className="text-[16px] font-medium text-[#171717] mt-3">
                    {stat.label}
                  </h3>
                  <p className="text-[13.5px] text-[#5f5f66] mt-1">
                    {stat.sublabel}
                  </p>
                </div>
              </RiseCard>
            ))}
          </div>

          <p className="text-[13px] leading-[1.55] text-[#52525b]">
            {t('ourStory.footnote')}
          </p>
        </div>
      </section>

      {/* Section 3: Mission & Vision */}
      <section className="w-full bg-[#f4f4f5] py-16 md:py-24 xl:py-28">
        <div className="w-full px-4 md:px-7 xl:px-9 flex flex-col gap-10 md:gap-12">
          <div className="flex flex-col items-start gap-3">
            <Eyebrow label={t('missionVision.eyebrow')} />
            <h2 className="text-[29px] md:text-[38px] xl:text-[46px] font-medium leading-[1.1] tracking-[-0.04em] text-[#171717]">
              {t('missionVision.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FramerCard
              tag={t('missionVision.mission.tag')}
              variant="white"
              riseVariant="A"
              darkArrowChip
              media={<Art kind="cap" className="w-[140px] h-[140px] md:w-[170px] md:h-[170px]" />}
              title={t('missionVision.mission.title')}
              description={t('missionVision.mission.description')}
            />

            <FramerCard
              tag={t('missionVision.vision.tag')}
              variant="white"
              riseVariant="B"
              darkArrowChip
              media={<Art kind="bulb" className="w-[140px] h-[140px] md:w-[170px] md:h-[170px]" />}
              title={t('missionVision.vision.title')}
              description={t('missionVision.vision.description')}
            />
          </div>
        </div>
      </section>

      {/* Section 4: Core Values */}
      <section className="w-full py-16 md:py-24 xl:py-28">
        <div className="w-full px-4 md:px-7 xl:px-9 flex flex-col gap-10 md:gap-14">
          <EditorialHeader
            layout="stack"
            eyebrow={t('coreValues.eyebrow')}
            lead={t('coreValues.lead')}
            mutedLead={t('coreValues.mutedLead')}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
            {coreValues.map((val) => (
              <RiseCard key={val.id} variant={val.variant}>
                <div className="h-[270px] md:h-[300px] xl:h-[340px] rounded-[22px] bg-[#f4f4f5] hover:bg-[#171717] p-[28px_20px] transition-all duration-500 group relative overflow-hidden flex flex-col items-center text-center justify-between">
                  <div className="flex flex-col items-center gap-4 pt-1">
                    <div className="w-[58px] h-[58px] text-[#171717] group-hover:text-white transition-colors duration-500">
                      <Glyph
                        shape={val.shape}
                        color="currentColor"
                        weight={5}
                        spin={24}
                        className="w-full h-full"
                      />
                    </div>

                    <h3 className="text-[18px] font-medium tracking-[-0.025em] text-[#171717] group-hover:text-white transition-colors duration-500">
                      {val.title}
                    </h3>

                    <p className="text-[13.5px] leading-[1.5] text-[#5f5f66] group-hover:text-white/78 transition-colors duration-500">
                      {val.desc}
                    </p>
                  </div>

                  <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 text-[12px] font-medium px-3 py-1 rounded-full bg-white/15 text-white">
                    {val.tag}
                  </span>
                </div>
              </RiseCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Our Approach */}
      <section className="w-full bg-[#f4f4f5] py-16 md:py-24 xl:py-28">
        <div className="w-full px-4 md:px-7 xl:px-9">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 xl:gap-14 items-center">
            <div className="md:col-span-5">
              <RevealMedia className="w-full h-[340px] md:h-[460px] xl:h-[560px] rounded-[24px] overflow-hidden bg-[#e8e8eb]">
                <ZoomMedia className="w-full h-full">
                  <img
                    src="/images/step-card.jpg"
                    alt={t('approach.imageAlt')}
                    className="w-full h-full object-cover object-top"
                  />
                </ZoomMedia>
              </RevealMedia>
            </div>

            <div className="md:col-span-7 flex flex-col items-start gap-6">
              <Eyebrow label={t('approach.eyebrow')} />

              <h2 className="text-[36px] md:text-[52px] xl:text-[68px] font-medium leading-[1.06] tracking-[-0.045em] text-[#171717]">
                {t('approach.title')}
              </h2>

              <p className="text-[15.5px] md:text-[17px] leading-[1.6] text-[#5f5f66] max-w-[600px]">
                {t('approach.description')}
              </p>

              <div className="flex flex-wrap gap-2.5">
                {approachChips.map((chip) => (
                  <span
                    key={chip}
                    className="bg-white text-[#171717] text-[13.5px] font-medium px-4 py-2 rounded-full border border-black/6 shadow-[0_6px_18px_-10px_rgba(23,23,23,0.18)]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <RollingButton
                label={t('approach.ctaLabel')}
                variant="dark"
                onClick={onNavigateStudentWorkspace}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Governance & Project Stakeholders */}
      <section className="w-full py-16 md:py-24 xl:py-28">
        <div className="w-full px-4 md:px-7 xl:px-9 flex flex-col gap-12 md:gap-16">
          <EditorialHeader
            eyebrow={t('stakeholders.eyebrow')}
            lead={t('stakeholders.lead')}
            mutedLead={t('stakeholders.mutedLead')}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {stakeholders.map((person) => (
              <FramerCard
                key={person.name}
                tag={person.tag}
                variant="fog"
                riseVariant={person.variant}
                tagClassName="text-[12.5px] font-medium text-[#52525b]"
                headerPaddingClass="px-3 pt-2.5 pb-2.5"
                mediaContainerClass="h-[320px] w-full rounded-[16px] overflow-hidden bg-[#e8e8eb]"
                media={
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-[1.06] transition-all duration-700"
                  />
                }
                bodyClassName="px-3 pt-4 pb-3"
                titleClassName="text-[18px] font-medium tracking-[-0.025em] text-[#171717]"
                title={person.name}
                description={person.role}
                descriptionClassName="text-[13.5px] text-[#5f5f66] mt-0.5"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Why Institutions Choose CertiScholar */}
      <section className="w-full bg-[#f4f4f5] py-16 md:py-24 xl:py-28">
        <div className="w-full px-4 md:px-7 xl:px-9">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 xl:gap-14 items-start">
            <div className="md:col-span-5 flex flex-col items-start gap-5">
              <Eyebrow label={t('whyInstitutions.eyebrow')} />

              <h2 className="text-[30px] md:text-[40px] xl:text-[48px] font-medium leading-[1.08] tracking-[-0.04em] text-[#171717]">
                {t('whyInstitutions.title')}
              </h2>

              <Art
                kind="medal"
                className="w-[120px] h-[120px] md:w-[160px] md:h-[160px] xl:w-[180px] xl:h-[180px] mt-2"
              />
            </div>

            <div className="md:col-span-7 flex flex-col gap-3">
              {institutionReasons.map((reason) => (
                <div
                  key={reason}
                  className="bg-white rounded-[16px] p-[18px] flex items-center gap-4 border border-black/5"
                >
                  <div
                    aria-hidden="true"
                    className="w-[30px] h-[30px] rounded-full bg-[#171717] text-white flex items-center justify-center shrink-0"
                  >
                    <Check className="w-4 h-4 stroke-[2.2]" />
                  </div>
                  <p className="text-[15px] font-medium leading-[1.45] text-[#171717]">
                    {reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Closing CTA */}
      <ClosingCtaSection
        eyebrow={t('closingCta.eyebrow')}
        title={t('closingCta.title')}
        description={t('closingCta.description')}
        buttonLabel={t('closingCta.buttonLabel')}
        onAction={onNavigateRegister}
        variant="sheet"
      />
    </PublicLayout>
  );
}
