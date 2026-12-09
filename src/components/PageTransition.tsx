import { ReactNode } from 'react';

/** Conteneur commun des pages : laisse la place à la barre de navigation. */
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className="min-h-screen pt-28 md:pt-36">{children}</div>;
}

/** En-tête de page intérieure : titre + chapeau, aligné à gauche. */
export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mx-auto mb-14 grid max-w-6xl gap-6 px-6 md:mb-20 md:grid-cols-[1fr_1fr] md:items-end">
      <h1 className="text-[clamp(3rem,8vw,6rem)] leading-[0.95]">{title}</h1>
      {intro && <p className="max-w-[52ch] text-lg text-ink-2">{intro}</p>}
    </header>
  );
}
