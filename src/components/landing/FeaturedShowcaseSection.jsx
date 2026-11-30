import { useTranslation } from 'react-i18next';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { usePublicScholarships } from '../../services/scholarships';
import { getSchemeImage } from '../../utils/eligibility';
import { navigateTo } from '../../utils/navigation';

const dateFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' });

export default function FeaturedShowcaseSection() {
  const { t } = useTranslation('landing');
  const directory = usePublicScholarships({ featured: true });
  const cards = directory.data || [];

  return (
    <section id="scholarships" aria-labelledby="featured-heading" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] space-y-9">
        <header className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-[#8d341b]">{t('featuredShowcase.eyebrow')}</p>
            <h2 id="featured-heading" className="mt-2 text-4xl font-medium tracking-tight md:text-5xl">Open scholarships</h2>
          </div>
          <a href="/scholarships" onClick={(event) => {
            if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
            event.preventDefault();
            navigateTo('/scholarships');
          }} className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2.5 font-semibold">
            Browse directory <ArrowRight className="size-4" />
          </a>
        </header>
        {directory.loading ? <p role="status">Loading open scholarships…</p> : directory.error ? (
          <div role="alert" className="rounded-lg bg-orange-50 p-4 text-[#8d341b]">
            <p>Could not load open scholarships.</p>
            <button type="button" className="mt-2 font-semibold underline" onClick={directory.retry}>Try again</button>
          </div>
        ) : cards.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map(card => (
              <article key={card.id} className="min-w-0 overflow-hidden rounded-xl border border-zinc-200 bg-white">
                <img src={getSchemeImage(card.id)} alt="" loading="lazy" className="aspect-[2/1] w-full object-cover" />
                <div className="space-y-3 p-5">
                  <p className="text-sm font-medium text-zinc-600">{card.category}</p>
                  <h3 className="text-xl font-semibold">
                    <a className="hover:underline" href={`/scholarships/${encodeURIComponent(card.id)}`} onClick={(event) => {
                      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
                      event.preventDefault();
                      navigateTo(event.currentTarget.pathname);
                    }}>{card.title}</a>
                  </h3>
                  <p className="text-sm">{card.benefit}</p>
                  <p className="flex items-center gap-2 text-sm text-zinc-600"><CalendarDays className="size-4" />
                    {dateFormat.format(new Date(card.deadline))}</p>
                </div>
              </article>
            ))}
          </div>
        ) : <p className="rounded-lg border border-zinc-200 p-5 text-zinc-700">No scholarships are currently open for applications.</p>}
      </div>
    </section>
  );
}
