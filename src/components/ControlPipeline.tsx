'use client';

import { motion, useReducedMotion } from 'framer-motion';

const steps = [
  { title: 'Identifier', text: 'Cartographier les risques et les prioriser selon leur criticité.', tools: ['Cartographie', 'Criticité'] },
  { title: 'Contrôler', text: 'Réaliser les contrôles de niveau 1 et formaliser les constats.', tools: ['Contrôle N1', 'LCB-FT'] },
  { title: 'Corriger', text: 'Suivre les plans de remédiation jusqu’à leur clôture.', tools: ['Remédiation', 'KPIs'] },
  { title: 'Automatiser', text: 'Confier les tâches répétitives à des agents IA, avec traçabilité.', tools: ['Agents IA', 'n8n', 'RAG'] },
];

/** Bande sombre : la méthode de travail, du risque au contrôle automatisé. */
export function ControlPipeline() {
  const reduce = useReducedMotion();

  return (
    <section className="mt-28 bg-ink text-white" aria-labelledby="methode">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <h2 id="methode" className="max-w-[16ch] text-4xl md:text-6xl">
            Du risque identifié au contrôle automatisé.
          </h2>
          <p className="max-w-[40ch] text-white/60">
            La méthode que j’applique au quotidien, et la place que la data et l’IA y prennent.
          </p>
        </div>

        <div className="relative mt-16">
          {/* Ligne de progression : se trace une seule fois à l'apparition */}
          <div className="absolute left-0 right-0 top-[1.375rem] hidden h-px bg-white/15 md:block" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[1.375rem] hidden h-px origin-left bg-gradient-to-r from-[#7b8cff] to-accent md:block"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />

          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                className="relative"
                initial={reduce ? false : { opacity: 0.25 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ delay: 0.25 + i * 0.35, duration: 0.5 }}
              >
                <span
                  className={`tnum relative grid h-11 w-11 place-items-center rounded-full text-sm font-semibold ${
                    i === steps.length - 1 ? 'bg-accent text-white shadow-[0_0_0_6px_rgb(43_69_245_/_0.25)]' : 'bg-white text-ink'
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-6 text-2xl">{s.title}</h3>
                <p className="mt-2 text-white/65">{s.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.tools.map((t) => (
                    <li key={t} className="rounded-md bg-white/[0.08] px-2.5 py-1 text-[0.8125rem] text-white/80">
                      {t}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
