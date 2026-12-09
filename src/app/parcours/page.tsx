import type { Metadata } from 'next';
import Link from 'next/link';
import { experiences, education, interests, personalInfo } from '@/lib/data';
import { PageTransition, PageHeader } from '@/components/PageTransition';

export const metadata: Metadata = { title: 'Parcours' };

type Entry = {
  id: string;
  period: string;
  current?: boolean;
  title: string;
  org: string;
  location: string;
  points: string[];
};

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="relative mt-10 space-y-4 before:absolute before:bottom-6 before:left-[0.6875rem] before:top-6 before:w-px before:bg-line md:before:left-[13.6875rem]">
      {entries.map((e) => (
        <li key={e.id} className="relative grid gap-3 pl-10 md:grid-cols-[12rem_1fr] md:gap-10 md:pl-0">
          <div className="md:pt-7 md:text-right">
            <p className="tnum text-ink-2">{e.period}</p>
            {e.current && <p className="mt-1 text-sm font-semibold text-accent">En cours</p>}
          </div>
          <span
            aria-hidden="true"
            className={`absolute left-0 top-1 grid h-6 w-6 place-items-center rounded-full md:left-[13rem] md:top-7 ${
              e.current ? 'bg-accent shadow-[0_0_0_6px_rgb(43_69_245_/_0.15)]' : 'bg-surface shadow-[inset_0_0_0_1px_var(--line)]'
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${e.current ? 'bg-white' : 'bg-ink-3'}`} />
          </span>
          <div className="panel p-6 md:ml-8 md:p-7">
            <h3 className="text-2xl">{e.title}</h3>
            <p className="mt-1">
              {e.org}, <span className="text-ink-2">{e.location}</span>
            </p>
            <ul className="mt-4 max-w-[65ch] list-disc space-y-1.5 pl-5 text-ink-2 marker:text-accent">
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function ParcoursPage() {
  return (
    <PageTransition>
      <PageHeader title="Parcours" intro={personalInfo.bio} />

      <div className="mx-auto max-w-6xl px-6">
        <section aria-labelledby="experiences">
          <h2 id="experiences" className="text-4xl md:text-5xl">
            Expériences
          </h2>
          <Timeline
            entries={experiences.map((e) => ({
              id: e.id,
              period: e.period,
              current: e.current,
              title: e.title,
              org: e.company,
              location: e.location,
              points: e.points,
            }))}
          />
        </section>

        <section className="mt-24" aria-labelledby="formations">
          <h2 id="formations" className="text-4xl md:text-5xl">
            Formations
          </h2>
          <Timeline
            entries={education.map((e) => ({
              id: e.id,
              period: e.period,
              current: e.current,
              title: e.degree,
              org: e.school,
              location: e.location,
              points: e.points,
            }))}
          />
        </section>
      </div>

      <section className="mt-28 bg-ink text-white" aria-labelledby="interets">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 id="interets" className="text-4xl md:text-5xl">
            Hors du bureau
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.25rem] bg-white/10 sm:grid-cols-2">
            {interests.map((i, idx) => (
              <li key={i.name} className={`p-8 ${idx === 0 ? 'bg-accent' : 'bg-ink'}`}>
                <p className="text-2xl font-semibold tracking-[-0.03em]">{i.name}</p>
                <p className={idx === 0 ? 'mt-2 text-white/85' : 'mt-2 text-white/60'}>{i.detail}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-3xl font-semibold tracking-[-0.03em]">Envie d’en parler ?</p>
            <Link href="/contact" className="btn bg-white text-ink hover:bg-accent hover:text-white">
              Me contacter
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
