import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, Github } from 'lucide-react';
import { projects, type Project } from '@/lib/data';
import { PageTransition, PageHeader } from '@/components/PageTransition';
import { ProjectVisual } from '@/components/ProjectVisual';

export const metadata: Metadata = { title: 'Projets' };

function Links({ p }: { p: Project }) {
  if (!p.demoUrl && !p.githubUrl) return null;
  return (
    <div className="mt-7 flex flex-wrap gap-3">
      {p.demoUrl && (
        <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          Voir la présentation
        </a>
      )}
      {p.githubUrl && (
        <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <Github className="h-4 w-4" aria-hidden="true" />
          Voir le code
        </a>
      )}
    </div>
  );
}

function Meta({ p }: { p: Project }) {
  return (
    <p className="text-sm text-ink-3">
      {p.context}
      <span className="mx-2">/</span>
      <span className="tnum">{p.year}</span>
    </p>
  );
}

export default function ProjetsPage() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <PageTransition>
      <PageHeader
        title="Projets"
        intro="Des projets menés en entreprise, à l’école et sur mon temps libre. Ils ont un point commun : partir de données brutes pour arriver à une décision ou à un process plus fiable."
      />

      <div className="mx-auto max-w-6xl space-y-6 px-6">
        {featured.map((p, i) => (
          <article
            key={p.id}
            id={p.id}
            className="panel grid scroll-mt-28 items-center gap-2 overflow-hidden p-2 md:grid-cols-2"
          >
            <div className={`aspect-[16/10] overflow-hidden rounded-[0.9rem] bg-accent-soft ${i % 2 ? 'md:order-2' : ''}`}>
              <ProjectVisual id={p.id} />
            </div>
            <div className="p-5 md:p-10">
              <Meta p={p} />
              <h2 className="mt-3 text-3xl md:text-4xl">{p.title}</h2>
              <p className="mt-3 text-lg">{p.summary}</p>
              <p className="mt-3 text-ink-2">{p.description}</p>
              {p.impact && (
                <p className="mt-6 inline-flex rounded-lg bg-accent-soft px-3 py-2 font-semibold text-accent-ink">{p.impact}</p>
              )}
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {p.technologies.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              <Links p={p} />
            </div>
          </article>
        ))}
      </div>

      <section className="mx-auto mt-24 max-w-6xl px-6" aria-labelledby="autres">
        <h2 id="autres" className="text-3xl md:text-4xl">
          Autres projets
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {others.map((p) => (
            <article key={p.id} id={p.id} className="panel flex scroll-mt-28 flex-col overflow-hidden p-2">
              <div className="aspect-[16/9] overflow-hidden rounded-[0.9rem] bg-accent-soft">
                <ProjectVisual id={p.id} />
              </div>
              <div className="flex flex-1 flex-col p-4 pt-5">
                <Meta p={p} />
                <h3 className="mt-3 text-2xl">{p.title}</h3>
                <p className="mt-2 flex-1 text-ink-2">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.technologies.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <Links p={p} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="mx-auto mt-20 max-w-6xl px-6">
        <div className="flex flex-col items-start gap-5 rounded-[1.25rem] bg-ink p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
          <p className="max-w-[22ch] text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Un sujet similaire dans votre équipe ?</p>
          <Link href="/contact" className="btn bg-white text-ink hover:bg-accent hover:text-white">
            Me contacter
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
