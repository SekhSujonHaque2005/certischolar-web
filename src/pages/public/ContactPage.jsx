import { Building2, CircleHelp, GraduationCap } from 'lucide-react';
import PublicLayout from '../../components/layout/PublicLayout';
import PageHero from '../../components/sections/PageHero';
import { RollingButton } from '../../components/framer/FramerArtwork';
import { navigateTo, openWorkspace } from '../../utils/navigation';

const destinations = [
  { icon: GraduationCap, title: 'Student support', text: 'Open a case and follow replies from your institution.',
    button: 'Open student support', act: () => openWorkspace('student', 'support') },
  { icon: Building2, title: 'Scholarship publishers', text: 'Manage onboarding, evidence, and listings from the agency workspace.',
    button: 'Open agency workspace', act: () => openWorkspace('agency', 'organizations') },
  { icon: CircleHelp, title: 'Common questions', text: 'Find guidance on accounts, applications, and document review.',
    button: 'Browse questions', act: () => navigateTo('/faq') },
];

export default function ContactPage({ currentView = 'contact', onNavigateHome, onNavigateLogin, onNavigateRegister }) {
  return (
    <PublicLayout currentView={currentView} layoutMode="sheet" onNavigateHome={onNavigateHome}
      onNavigateLogin={onNavigateLogin} onNavigateRegister={onNavigateRegister}>
      <PageHero heroVariant="compact" ariaLabel="Contact and support" eyebrow="Support" title="How can we help?"
        description="Choose the workspace or guidance you need." glyphShape="orbit" artKind="bubbles" />
      <section aria-label="Support options" className="grid gap-4 px-5 py-16 md:grid-cols-3 md:px-10">
        {destinations.map(({ icon: Icon, title, text, button, act }) => (
          <article key={title} className="flex flex-col items-start gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6">
            <Icon size={24} aria-hidden="true" />
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="flex-1 text-sm leading-relaxed text-zinc-700">{text}</p>
            <RollingButton label={button} variant="dark" onClick={act} />
          </article>
        ))}
      </section>
    </PublicLayout>
  );
}
