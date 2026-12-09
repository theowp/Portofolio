import type { Metadata } from 'next';
import { skillGroups, languages, certifications } from '@/lib/data';
import { PageTransition, PageHeader } from '@/components/PageTransition';

export const metadata: Metadata = { title: 'Compétences' };

export default function CompetencesPage() {
  const [core, ...rest] = skillGroups;

  return (
    <PageTransition>
      <PageHeader
        title="Compétences"
        intro="Une double compétence : la maîtrise des risques et du contrôle interne d’un côté, la data et l’IA de l’autre pour les rendre plus rapides et plus fiables."
      />

      <div className="mx-auto grid max-w-6xl gap-4 px-6 md:grid-cols-2">
        {/* Le cœur de métier, mis en avant */}
        <section className="rounded-[1.25rem] bg-ink p-8 text-white md:col-span-2 md:p-12" aria-labelledby={`g-${core.category}`}>
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 id={`g-${core.category}`} className="text-4xl md:text-5xl">
                {core.label}
              </h2>
              <p className="mt-3 text-white/60">{core.description}</p>
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {core.items.map((it) => (
                <li key={it} className="flex items-center gap-3 border-b border-white/10 py-4 text-lg">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_0_4px_rgb(43_69_245_/_0.3)]" aria-hidden="true" />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {rest.map((g) => (
          <section key={g.category} className="panel p-7 md:p-8" aria-labelledby={`g-${g.category}`}>
            <h2 id={`g-${g.category}`} className="text-2xl md:text-3xl">
              {g.label}
            </h2>
            <p className="mt-2 text-ink-2">{g.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li key={it} className="rounded-lg bg-bg px-3 py-1.5 text-[0.95rem] shadow-[inset_0_0_0_1px_var(--line)]">
                  {it}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="panel p-7 md:p-8" aria-labelledby="langues">
          <h2 id="langues" className="text-2xl md:text-3xl">
            Langues
          </h2>
          <ul className="mt-6 space-y-4">
            {languages.map((l) => {
              // Échelle du CECRL : A1 à C2, la langue maternelle remplit tout
              const filled = { 'Langue maternelle': 6, C2: 6, C1: 5, B2: 4, B1: 3, A2: 2, A1: 1 }[l.level] ?? 0;
              return (
                <li key={l.name}>
                  <div className="flex justify-between">
                    <span className="font-semibold">{l.name}</span>
                    <span className="text-ink-2">{l.level}</span>
                  </div>
                  <div className="mt-2 grid grid-cols-6 gap-1" aria-hidden="true">
                    {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl, i) => (
                      <span key={lvl} className={`h-1.5 rounded-full ${i < filled ? 'bg-accent' : 'bg-accent-soft'}`} />
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="panel p-7 md:p-8" aria-labelledby="certifs">
          <h2 id="certifs" className="text-2xl md:text-3xl">
            Certifications
          </h2>
          <ul className="mt-6 divide-y divide-line">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-baseline justify-between gap-6 py-3">
                <span>
                  <span className="font-semibold">{c.name}</span>
                  <span className="block text-sm text-ink-2">{c.description}</span>
                </span>
                <span className="tnum text-ink-3">{c.year}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageTransition>
  );
}
