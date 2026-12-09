import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { personalInfo, projects } from '@/lib/data';
import { ControlPipeline } from '@/components/ControlPipeline';
import { ProjectVisual } from '@/components/ProjectVisual';
import { RiskMatrix } from '@/components/RiskMatrix';

const affiliations = ['Betclic Group', 'IMR – KEDGE Business School', 'Eugenia School', 'Université Paris-Dauphine – PSL'];

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div className="pt-28 md:pt-36">
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-[1.2fr_1fr] md:gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <div>
          <p className="text-ink-2">
            {personalInfo.name}
            <span className="mx-2 text-ink-3">/</span>
            {personalInfo.title}
          </p>
          <h1 className="mt-5 text-[clamp(2.6rem,5.2vw,4.25rem)] leading-[0.98]">
            Je rends les risques mesurables et les contrôles plus rapides.
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg text-ink-2">
            En alternance au département AML de Betclic, je combine contrôle interne, data et agents IA pour protéger
            l’organisation sans ralentir les équipes.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projets" className="btn btn-primary">
              Voir les projets
            </Link>
            <Link href="/parcours" className="btn btn-secondary">
              Mon parcours
            </Link>
          </div>
        </div>

        <RiskMatrix />
      </section>

      {/* Affiliations */}
      <section aria-label="Entreprises et écoles" className="mx-auto mt-24 max-w-6xl px-6">
        <ul className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-y border-line py-7">
          {affiliations.map((a) => (
            <li key={a} className="text-[1.05rem] font-semibold tracking-tight text-ink-3">
              {a}
            </li>
          ))}
        </ul>
      </section>

      <ControlPipeline />

      {/* Projets */}
      <section className="mx-auto mt-24 max-w-6xl px-6" aria-labelledby="projets">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="projets" className="text-4xl md:text-5xl">
            Projets récents
          </h2>
          <Link href="/projets" className="btn btn-secondary">
            Tous les projets
          </Link>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {featured.map((p) => (
            <li key={p.id}>
              <Link
                href={`/projets#${p.id}`}
                className="panel group flex h-full flex-col overflow-hidden p-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
              >
                <div className="aspect-[16/9] overflow-hidden rounded-[0.9rem] bg-accent-soft">
                  <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                    <ProjectVisual id={p.id} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4 pt-5">
                <div className="flex items-center justify-between text-sm text-ink-3">
                  <span>{p.context}</span>
                  <span className="tnum">{p.year}</span>
                </div>
                <h3 className="mt-3 text-2xl">{p.title}</h3>
                <p className="mt-2 flex-1 text-ink-2">{p.summary}</p>
                <div className="mt-8 flex items-center justify-between border-t border-line pt-4 text-sm">
                  <span className="font-medium text-ink">{p.impact ?? p.technologies.slice(0, 2).join(', ')}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
