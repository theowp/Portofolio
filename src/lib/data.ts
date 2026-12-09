// ========================================
// Portfolio Data - Théo ALASSEUR-DEJOIE
// Toute la donnée du site est ici : modifier ce fichier suffit pour mettre à jour le contenu.
// ========================================

export interface Project {
  id: string;
  title: string;
  /** Une phrase qui dit ce que c'est */
  summary: string;
  description: string;
  technologies: string[];
  context: string; // ex. "Projet école", "Brandsisters", "Betclic"
  year: string;
  githubUrl?: string;
  demoUrl?: string;
  featured?: boolean;
  impact?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  points: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  location: string;
  period: string;
  current?: boolean;
  points: string[];
}

export type SkillCategory = 'risque' | 'data' | 'ia' | 'outils' | 'soft';

export interface SkillGroup {
  category: SkillCategory;
  label: string;
  description: string;
  items: string[];
}

// ========================================
// Projets
// ========================================

export const projects: Project[] = [
  {
    id: 'agents-conformite',
    title: 'Agents IA pour la conformité',
    summary: 'Des agents IA qui automatisent et fiabilisent des processus de conformité LCB-FT.',
    description:
      "Conception et déploiement d'agents IA au sein du département AML de Betclic pour automatiser des tâches répétitives du contrôle de niveau 1 et fiabiliser les processus de conformité.",
    technologies: ['Agents IA', 'n8n', 'Prompt engineering', 'LCB-FT'],
    context: 'Betclic',
    year: '2026',
    featured: true,
  },
  {
    id: 'interpol',
    title: 'Interpol Data Scraper',
    summary: 'Collecte automatisée et structuration des notices publiques Interpol.',
    description:
      "Scraping des fiches publiques de personnes recherchées, nettoyage et structuration des données, stockage en base SQL puis visualisation interactive des résultats.",
    technologies: ['Python', 'BeautifulSoup', 'Pandas', 'SQL', 'Data Viz'],
    context: 'Projet personnel',
    year: '2025',
    featured: true,
    impact: '1 000+ fiches extraites et structurées',
    demoUrl: 'https://www.canva.com/design/DAG2_cg2RIQ/1HPsVikjcUzIKAMuoWaw0A/view',
  },
  {
    id: 'carbon-balance',
    title: 'Carbon Balance',
    summary: 'Une application de comptabilité carbone couvrant les scopes 1, 2 et 3.',
    description:
      "Application full-stack en micro-services, avec un pipeline de nettoyage de données pour uniformiser les entrées énergétiques et logistiques avant le calcul des émissions.",
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'n8n'],
    context: 'Projet école, Eugenia',
    year: '2025',
    featured: true,
    impact: "-70 % de temps d'analyse par rapport à Excel",
    demoUrl: 'https://www.canva.com/design/DAG4q1S1IKs/4AwIKZ_u1WI1nWWnm4bhYQ/view',
  },
  {
    id: 'brandsisters-bi',
    title: "Aide à la décision pour trois marques de mode",
    summary: 'Tableaux de bord et KPIs pour Zapa, Tara Jarmon et Vanessa Bruno.',
    description:
      "Recueil des besoins métiers, traduction en spécifications, puis déploiement de tableaux de bord Power BI. Contrôle de la fiabilité des flux de données qui les alimentent.",
    technologies: ['Power BI', 'SQL', 'Dataiku', 'Python'],
    context: 'Brandsisters',
    year: '2025–2026',
    impact: 'KPIs de performance pour 3 marques',
  },
  {
    id: 'dust-agent',
    title: 'Assistant IA avec Dust',
    summary: 'Un agent conversationnel branché sur plusieurs sources de données internes.',
    description:
      "Conception d'un agent sur la plateforme Dust : connexion de sources de données multiples (RAG), workflows automatisés et itération sur les prompts pour des réponses fiables.",
    technologies: ['Dust', 'RAG', 'Prompt engineering', 'API REST'],
    context: 'Projet école, Eugenia',
    year: '2025',
    demoUrl: 'https://www.canva.com/design/DAG14V7VQ1M/7EaWTnwYGrQ7wtxWZmHJJA/view',
  },
  {
    id: 'sports-betting',
    title: 'Modèle d’analyse des paris sportifs',
    summary: 'Un modèle Excel pour comprendre les probabilités derrière les cotes.',
    description:
      "Calcul des probabilités implicites, détection des value bets, suivi de bankroll et visualisation des performances. Un outil pédagogique sur les mathématiques des paris.",
    technologies: ['Excel', 'Statistiques', 'Probabilités', 'Data Viz'],
    context: 'Projet personnel',
    year: '2025',
    demoUrl: 'https://www.canva.com/design/DAG0R4JTDBc/A6YYksSyZyeX7AUObNdBOg/view',
  },
];

// ========================================
// Expériences
// ========================================

export const experiences: Experience[] = [
  {
    id: 'betclic',
    title: 'Internal LoD 1 Controller Assistant AML',
    company: 'Betclic Group',
    location: 'Bordeaux',
    period: "Août 2026 – aujourd'hui",
    current: true,
    points: [
      'Contribution au dispositif de contrôle interne et de maîtrise des risques LCB-FT',
      'Réalisation des contrôles de niveau 1, formalisation des constats et suivi des plans de remédiation',
      "Conception et déploiement d'agents IA pour automatiser et fiabiliser les processus de conformité",
    ],
  },
  {
    id: 'brandsisters',
    title: 'Chef de projets data',
    company: 'Brandsisters (Zapa, Tara Jarmon, Vanessa Bruno)',
    location: 'Paris',
    period: 'Sept. 2025 – juil. 2026',
    points: [
      "Traduction des besoins métiers en spécifications d'outils d'aide à la décision",
      'Fiabilité des flux de données et mise en place de KPIs de performance',
      "Création de sites internet, d'agents IA et d'un chatbot",
    ],
  },
  {
    id: 'sdis',
    title: 'Nageur-sauveteur, sapeur-pompier volontaire',
    company: 'SDIS 06',
    location: 'Alpes-Maritimes',
    period: 'Juin – août 2024',
    points: [
      "Évaluation et priorisation des risques en conditions réelles, décision dans l'urgence",
      'Communication du risque : reporting de mission, coordination interservices',
    ],
  },
];

// ========================================
// Formations
// ========================================

export const education: Education[] = [
  {
    id: 'imr',
    school: 'IMR – KEDGE Business School',
    degree: 'Mastère Spécialisé Management des Risques',
    location: 'Bordeaux',
    period: '2026 – 2027',
    current: true,
    points: [
      'Gestion globale des risques et cartographie',
      "Financement des risques et stratégies d'assurance",
      'Analyse financière, contrôle interne et audit',
      'Gestion de crise, gouvernance et management stratégique',
    ],
  },
  {
    id: 'eugenia',
    school: 'Eugenia School',
    degree: 'MSc AI Applied to Business, titre RNCP niveau 7',
    location: 'Paris',
    period: '2025 – 2027',
    current: true,
    points: [
      'Python, SQL avancé et dbt, Power BI, Tableau',
      'Data analytics, machine learning',
      'Prompt engineering, agents IA et RAG (n8n), déploiement de solutions IA',
    ],
  },
  {
    id: 'dauphine',
    school: 'Université Paris-Dauphine – PSL',
    degree: 'Licence Sciences des Organisations',
    location: 'Paris',
    period: '2021 – 2025',
    points: [
      'Comptabilité financière, gestion, micro et macroéconomie',
      'Droit public et privé, outils mathématiques, Excel/VBA',
    ],
  },
];

// ========================================
// Compétences
// ========================================

export const skillGroups: SkillGroup[] = [
  {
    category: 'risque',
    label: 'Risques & conformité',
    description: 'Ce que je fais au quotidien chez Betclic.',
    items: [
      'Contrôle interne de niveau 1',
      'LCB-FT / AML',
      'Cartographie des risques',
      'Plans de remédiation',
      'Reporting et pilotage par KPIs',
      'Gestion de crise',
    ],
  },
  {
    category: 'data',
    label: 'Data & BI',
    description: 'Pour rendre les données fiables et lisibles.',
    items: ['Python', 'SQL', 'dbt', 'Power BI', 'Tableau', 'Dataiku', 'Excel / VBA', 'Pandas'],
  },
  {
    category: 'ia',
    label: 'IA & automatisation',
    description: 'Pour automatiser les tâches répétitives.',
    items: ['Agents IA', 'RAG', 'Prompt engineering', 'n8n', 'Dust', 'Zapier'],
  },
  {
    category: 'outils',
    label: 'Web & productivité',
    description: 'Pour livrer vite des outils utilisables.',
    items: ['Next.js', 'React', 'Tailwind CSS', 'Cursor', 'Pack Office', 'Notion', 'Airtable'],
  },
  {
    category: 'soft',
    label: 'Savoir-être',
    description: 'Appris en entreprise, au bord des bassins et en intervention.',
    items: ["Communication et coordination d'équipes", "Leadership et prise d'initiative", "Décision dans l'urgence"],
  },
];

export const languages = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'B2' },
  { name: 'Espagnol', level: 'B1' },
];

// ========================================
// Certifications
// ========================================

export const certifications = [
  { name: 'BNSSA', description: 'Brevet national de sécurité et de sauvetage aquatique', year: '2021' },
  { name: 'PSE1', description: 'Premiers secours en équipe, niveau 1', year: '2021' },
  { name: 'PSE2', description: 'Premiers secours en équipe, niveau 2', year: '2024' },
];

// ========================================
// Centres d'intérêt
// ========================================

export const interests = [
  { name: 'Water-polo', detail: "12 ans de compétition, capitaine, 3× champion d'Île-de-France" },
  { name: 'Engagement', detail: 'Prévention, premiers secours, bénévolat' },
  { name: 'Podcasts business', detail: 'Stratégie, entrepreneuriat, management' },
  { name: 'Surf, cinéma, musique live, photographie', detail: 'Ce qui remplit le reste du temps' },
];

// ========================================
// Liens & infos personnelles
// ========================================

export const socialLinks = {
  github: 'https://github.com/theowp',
  linkedin: 'https://www.linkedin.com/in/theo-alasseur-dejoie-29457b263',
  email: 'theo.alasseur@outlook.fr',
};

export const personalInfo = {
  firstName: 'Théo',
  lastName: 'Alasseur-Dejoie',
  name: 'Théo Alasseur-Dejoie',
  title: 'Contrôle interne, risques & data',
  headline: 'Je rends les risques mesurables, et les contrôles plus rapides grâce à la data et à l’IA.',
  bio:
    "En Mastère Spécialisé Management des Risques à l'IMR, je suis en alternance chez Betclic au sein du département AML : contrôle interne de niveau 1, gestion des risques LCB-FT et déploiement d'agents IA. Ouvert à toutes les facettes du risk management, de la conformité et du contrôle interne à la sûreté des sites, je mets mon expérience terrain et ma double compétence data au service de la protection des organisations.",
  location: 'Bordeaux – Paris',
  status: 'En alternance chez Betclic, Bordeaux',
  mobility: 'Permis B, véhiculé',
};

// ========================================
// Matrice des risques (accueil)
// probabilité et impact de 1 à 5 ; chaque risque montre ma façon d'y répondre.
// ========================================

export interface RiskItem {
  id: string;
  label: string;
  probability: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  response: string;
  tools: string[];
  where: string;
}

export const risks: RiskItem[] = [
  {
    id: 'lcbft',
    label: 'Blanchiment et financement du terrorisme',
    probability: 3,
    impact: 5,
    response: 'Contrôles de niveau 1, formalisation des constats et suivi des plans de remédiation.',
    tools: ['Contrôle interne', 'LCB-FT'],
    where: 'Betclic',
  },
  {
    id: 'manuel',
    label: 'Processus manuels sources d’erreurs',
    probability: 4,
    impact: 3,
    response: 'Des agents IA qui automatisent les tâches répétitives et fiabilisent la conformité.',
    tools: ['Agents IA', 'n8n', 'RAG'],
    where: 'Betclic',
  },
  {
    id: 'donnees',
    label: 'Données incohérentes entre les systèmes',
    probability: 4,
    impact: 2,
    response: 'Contrôle de la fiabilité des flux et indicateurs de qualité des données.',
    tools: ['SQL', 'dbt', 'Dataiku'],
    where: 'Brandsisters',
  },
  {
    id: 'pilotage',
    label: 'Décisions prises sans visibilité',
    probability: 2,
    impact: 4,
    response: 'Tableaux de bord et KPIs conçus avec les métiers, à partir de leurs vraies questions.',
    tools: ['Power BI', 'Tableau', 'Python'],
    where: 'Brandsisters',
  },
  {
    id: 'crise',
    label: 'Crise opérationnelle',
    probability: 1,
    impact: 5,
    response: 'Évaluer, prioriser et décider vite, puis rendre compte clairement.',
    tools: ['Gestion de crise', 'Reporting'],
    where: 'SDIS 06',
  },
];
