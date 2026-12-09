import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { personalInfo, socialLinks } from '@/lib/data';

export function Footer() {
  return (
    <footer className="relative z-10 mt-28 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="max-w-[18ch] text-4xl font-semibold tracking-[-0.035em] md:text-5xl">Parlons risques, data ou IA.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${socialLinks.email}`} className="btn btn-primary">
                {socialLinks.email}
              </a>
              <Link href="/contact" className="btn btn-secondary">
                Toutes mes coordonnées
              </Link>
            </div>
          </div>
          <ul className="flex gap-3">
            <li>
              <a
                className="group inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium text-ink shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-surface hover:text-accent"
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                className="group inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium text-ink shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-surface hover:text-accent"
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-14 text-sm text-ink-3">
          © {new Date().getFullYear()} {personalInfo.name}
        </p>
      </div>
    </footer>
  );
}
