'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { personalInfo, socialLinks } from '@/lib/data';
import { PageTransition } from '@/components/PageTransition';

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const details = [
    { label: 'LinkedIn', value: 'Voir mon profil', href: socialLinks.linkedin },
    { label: 'GitHub', value: 'Voir mes dépôts', href: socialLinks.github },
    { label: 'Localisation', value: personalInfo.location },
    { label: 'Mobilité', value: personalInfo.mobility },
    { label: 'Aujourd’hui', value: personalInfo.status },
  ];

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-6">
        <section className="rounded-[1.5rem] bg-ink p-8 text-white md:p-14">
          <h1 className="text-[clamp(3rem,8vw,6rem)] leading-[0.95]">Contact</h1>
          <p className="mt-6 max-w-[52ch] text-lg text-white/65">
            Une question sur mon parcours, un poste en risques, conformité ou data ? Le plus simple est de m’écrire.
          </p>

          <a
            href={`mailto:${socialLinks.email}`}
            className="mt-12 block break-all text-[clamp(1.6rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.035em] transition-colors hover:text-[#9aa8ff]"
          >
            {socialLinks.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${socialLinks.email}`} className="btn bg-accent text-white hover:bg-white hover:text-ink">
              Écrire un email
            </a>
            <button type="button" onClick={copyEmail} className="btn bg-white/10 text-white hover:bg-white/20" aria-live="polite">
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? 'Adresse copiée' : 'Copier l’adresse'}
            </button>
          </div>
        </section>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((d) =>
            d.href ? (
              <a
                key={d.label}
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="panel group block p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_var(--accent),0_12px_32px_-12px_rgb(43_69_245_/_0.35)]"
              >
                <p className="flex items-center justify-between text-sm text-ink-3">
                  {d.label}
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </p>
                <p className="mt-1 text-xl font-semibold tracking-[-0.02em] text-accent underline decoration-accent/30 decoration-2 underline-offset-4 group-hover:decoration-accent">
                  {d.value}
                </p>
              </a>
            ) : (
              <div key={d.label} className="panel p-6">
                <p className="text-sm text-ink-3">{d.label}</p>
                <p className="mt-2 text-xl font-semibold tracking-[-0.02em]">{d.value}</p>
              </div>
            )
          )}
        </div>
      </div>
    </PageTransition>
  );
}
