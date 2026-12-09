'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { risks, type RiskItem } from '@/lib/data';

const LEVELS = [1, 2, 3, 4, 5] as const;

/** Teinte d'une case selon sa criticité (probabilité × impact). */
function cellTone(score: number) {
  if (score >= 20) return 'bg-accent';
  if (score >= 15) return 'bg-[#7b8cff]';
  if (score >= 10) return 'bg-[#c3cbff]';
  if (score >= 5) return 'bg-[#e4e8ff]';
  return 'bg-[#f2f3f7]';
}

function severity(score: number) {
  if (score >= 15) return 'Critique';
  if (score >= 10) return 'Élevée';
  if (score >= 5) return 'Modérée';
  return 'Faible';
}

export function RiskMatrix() {
  const [activeId, setActiveId] = useState<string>(risks[0].id);
  const reduce = useReducedMotion();
  const active = risks.find((r) => r.id === activeId) as RiskItem;
  const score = active.probability * active.impact;

  return (
    <div className="panel w-full max-w-[30rem] justify-self-center p-5 sm:p-6 lg:justify-self-end">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-semibold">Matrice des risques</p>
        <p className="text-sm text-ink-3">Survolez un point</p>
      </div>

      <div className="mt-5 grid grid-cols-[1.25rem_1fr] gap-2">
        <div className="flex items-center justify-center">
          <span className="-rotate-90 whitespace-nowrap text-xs text-ink-3">Impact</span>
        </div>

        <div>
          <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Risques classés par probabilité et impact">
            {[...LEVELS].reverse().map((impact) =>
              LEVELS.map((probability) => {
                const s = probability * impact;
                const risk = risks.find((r) => r.probability === probability && r.impact === impact);
                const isActive = risk?.id === activeId;
                return (
                  <motion.div
                    key={`${probability}-${impact}`}
                    initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15 + (probability + (5 - impact)) * 0.045, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative grid aspect-square place-items-center rounded-lg ${cellTone(s)}`}
                  >
                    {risk && (
                      <button
                        type="button"
                        onMouseEnter={() => setActiveId(risk.id)}
                        onFocus={() => setActiveId(risk.id)}
                        onClick={() => setActiveId(risk.id)}
                        aria-pressed={isActive}
                        aria-label={`${risk.label} : probabilité ${probability} sur 5, impact ${impact} sur 5`}
                        className="group grid h-9 w-9 place-items-center rounded-full"
                      >
                        <span
                          className={`block rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive
                              ? 'h-4 w-4 bg-ink shadow-[0_0_0_5px_rgb(255_255_255),0_0_0_6px_rgb(14_18_27_/_0.15)]'
                              : `h-3 w-3 group-hover:h-3.5 group-hover:w-3.5 ${s >= 15 ? 'bg-white' : 'bg-accent'}`
                          }`}
                        />
                      </button>
                    )}
                  </motion.div>
                );
              })
            )}
          </div>
          <div className="mt-3 flex items-center justify-between gap-3 text-xs text-ink-3">
            <span>Probabilité</span>
            <span className="flex items-center gap-2">
              Faible
              <span className="h-1.5 w-20 rounded-full bg-gradient-to-r from-[#f2f3f7] via-[#c3cbff] to-accent" aria-hidden="true" />
              Critique
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 min-h-[11.5rem] border-t border-line pt-5" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-lg font-semibold leading-snug">{active.label}</p>
              <p className="tnum text-sm text-ink-2">
                {severity(score)}, {score}/25
              </p>
            </div>
            <p className="mt-2 text-ink-2">{active.response}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {active.tools.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
              <span className="ml-auto text-sm text-ink-3">{active.where}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
