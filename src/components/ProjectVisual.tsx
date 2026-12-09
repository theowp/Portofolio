/**
 * Petites illustrations abstraites par projet (aucun chiffre inventé : ce sont des formes, pas des données).
 */
export function ProjectVisual({ id }: { id: string }) {
  const common = 'h-full w-full';
  switch (id) {
    case 'agents-conformite':
      // Un agent central relié à des sources et à un contrôle validé
      return (
        <svg viewBox="0 0 320 180" className={common} aria-hidden="true">
          {[40, 90, 140].map((y) => (
            <g key={y}>
              <path d={`M70 ${y} C 120 ${y}, 120 90, 160 90`} fill="none" stroke="#b9c2ff" strokeWidth="1.5" />
              <rect x="30" y={y - 11} width="40" height="22" rx="6" fill="#fff" stroke="#d5daff" />
              <rect x="38" y={y - 3} width="24" height="6" rx="3" fill="#c9d0ff" />
            </g>
          ))}
          <path d="M184 90 H 236" stroke="#2b45f5" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="160" cy="90" r="24" fill="#2b45f5" />
          <circle cx="160" cy="90" r="34" fill="none" stroke="#2b45f5" strokeOpacity="0.2" />
          <path d="M150 90 l7 7 l13 -14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="236" y="70" width="56" height="40" rx="10" fill="#0e121b" />
          <rect x="248" y="84" width="32" height="5" rx="2.5" fill="#fff" fillOpacity="0.8" />
          <rect x="248" y="93" width="20" height="5" rx="2.5" fill="#fff" fillOpacity="0.4" />
        </svg>
      );
    case 'interpol':
      // Une grille de fiches dont certaines sont extraites et structurées
      return (
        <svg viewBox="0 0 320 180" className={common} aria-hidden="true">
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 11 }).map((__, c) => {
              const hit = (r * 7 + c * 3) % 5 === 0;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={28 + c * 24}
                  y={22 + r * 24}
                  width="16"
                  height="16"
                  rx="4"
                  fill={hit ? '#2b45f5' : '#fff'}
                  stroke={hit ? 'none' : '#d5daff'}
                />
              );
            })
          )}
        </svg>
      );
    case 'carbon-balance':
      // Trois scopes empilés
      return (
        <svg viewBox="0 0 320 180" className={common} aria-hidden="true">
          <line x1="40" y1="150" x2="290" y2="150" stroke="#d5daff" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const h = [70, 92, 80, 104, 88, 112][i];
            const x = 52 + i * 40;
            return (
              <g key={i}>
                <rect x={x} y={150 - h} width="24" height={h * 0.5} rx="3" fill="#c9d0ff" />
                <rect x={x} y={150 - h * 0.5} width="24" height={h * 0.3} rx="3" fill="#7b8cff" />
                <rect x={x} y={150 - h * 0.2} width="24" height={h * 0.2} rx="3" fill="#2b45f5" />
              </g>
            );
          })}
        </svg>
      );
    case 'brandsisters-bi':
      // Un tableau de bord : trois tuiles KPI et une courbe
      return (
        <svg viewBox="0 0 320 180" className={common} aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={30 + i * 90} y="24" width="80" height="38" rx="8" fill="#fff" stroke="#d5daff" />
              <rect x={40 + i * 90} y="34" width="30" height="6" rx="3" fill="#c9d0ff" />
              <rect x={40 + i * 90} y="46" width={[44, 36, 52][i]} height="8" rx="4" fill={i === 1 ? '#2b45f5' : '#0e121b'} />
            </g>
          ))}
          <rect x="30" y="74" width="260" height="84" rx="8" fill="#fff" stroke="#d5daff" />
          <polyline points="44,140 82,128 120,132 158,108 196,114 234,92 276,84" fill="none" stroke="#2b45f5" strokeWidth="2.5" strokeLinejoin="round" />
          <polyline points="44,146 82,140 120,142 158,130 196,134 234,122 276,118" fill="none" stroke="#c9d0ff" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case 'dust-agent':
      // Une conversation avec réponse sourcée
      return (
        <svg viewBox="0 0 320 180" className={common} aria-hidden="true">
          <rect x="150" y="26" width="140" height="30" rx="12" fill="#0e121b" />
          <rect x="164" y="38" width="90" height="6" rx="3" fill="#fff" fillOpacity="0.7" />
          <rect x="30" y="68" width="190" height="62" rx="12" fill="#fff" stroke="#d5daff" />
          <rect x="44" y="82" width="150" height="6" rx="3" fill="#c9d0ff" />
          <rect x="44" y="94" width="120" height="6" rx="3" fill="#c9d0ff" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={44 + i * 46} y="110" width="38" height="10" rx="5" fill="#2b45f5" fillOpacity={1 - i * 0.3} />
          ))}
          <circle cx="44" cy="152" r="4" fill="#2b45f5" />
          <circle cx="58" cy="152" r="4" fill="#2b45f5" fillOpacity="0.6" />
          <circle cx="72" cy="152" r="4" fill="#2b45f5" fillOpacity="0.3" />
        </svg>
      );
    case 'sports-betting':
      // Probabilité implicite contre probabilité estimée
      return (
        <svg viewBox="0 0 320 180" className={common} aria-hidden="true">
          <line x1="30" y1="150" x2="290" y2="150" stroke="#d5daff" />
          <path d="M30 150 C 90 150, 110 40, 160 40 S 230 150, 290 150" fill="#c9d0ff" fillOpacity="0.6" />
          <path d="M30 150 C 100 150, 130 60, 180 60 S 250 150, 290 150" fill="none" stroke="#2b45f5" strokeWidth="2.5" />
          <line x1="180" y1="60" x2="180" y2="150" stroke="#0e121b" strokeDasharray="3 4" />
          <circle cx="180" cy="60" r="6" fill="#0e121b" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 180" className={common} aria-hidden="true">
          <polyline points="30,140 80,110 130,120 180,70 230,85 290,40" fill="none" stroke="#2b45f5" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
  }
}
