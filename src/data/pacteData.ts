export type PageId = 'accueil' | 'comprendre' | 'voir' | 'participer' | 'agir';

export interface SectorItem {
  id: 'education' | 'sante' | 'routes' | 'services';
  name: string;
  share: number;
  color: string;
  imageLabel: string;
  concreteExample: string;
  source: string;
}

export interface IndicatorItem {
  id: string;
  name: string;
  measure: string;
  objective: string;
  currentResult: string;
  frequency: string;
  linkedCommitment: string;
  updatedAt: string;
  source: string;
  status: 'ok' | 'md' | 'bd';
  history: number[];
}

export interface ProposalItem {
  id: string;
  theme: string;
  text: string;
  status: 'Reçue' | 'Examinée' | 'Retenue';
  ts: number;
}

export interface ActionStep {
  id: number;
  title: string;
  subtitle: string;
  targetPage?: PageId;
  helperDetail: string;
}

export const KEY_FIGURES_2025 = {
  contribution: {
    title: 'Contribution',
    question: 'Combien l’État collecte ?',
    value: '295 Md DH',
    description: 'collectés en 2025, soit 21 DH par habitant et par jour',
    source: 'DGI / PLF 2025',
    year: '2025',
    link: 'comprendre' as PageId,
  },
  investissement: {
    title: 'Investissement',
    question: 'Où va l’argent public ?',
    value: 'Pour 100 DH',
    description: '30 école, 10 santé, 15 routes et transports, 45 autres',
    source: 'PLF 2025',
    year: '2025',
    link: 'voir' as PageId,
  },
  impact: {
    title: 'Impact',
    question: 'Quels résultats pour les citoyens ?',
    value: '12 400 / 27 000 / 48 000',
    description:
      '12 400 établissements scolaires · 27 000 lits hospitaliers · 48 000 km de routes en service en 2025, avec le détail par région',
    source: 'Ministères de l’Éducation, de la Santé et de l’Équipement',
    year: '2025',
    link: 'voir' as PageId,
  },
};

export const SECTOR_ALLOCATIONS: SectorItem[] = [
  {
    id: 'education',
    name: 'Éducation',
    share: 30,
    color: '#1a3f94',
    imageLabel: 'Une salle de classe, un cartable',
    concreteExample:
      'Votre contribution finance des places d’école, des enseignants et le réseau de 12 400 établissements scolaires.',
    source: 'Ministère de l’Éducation nationale, 2025',
  },
  {
    id: 'sante',
    name: 'Santé',
    share: 10,
    color: '#1c9a85',
    imageLabel: 'Un hôpital, un centre de soins',
    concreteExample:
      '27 000 lits hospitaliers et des consultations financés dans votre région.',
    source: 'Ministère de la Santé, 2025',
  },
  {
    id: 'routes',
    name: 'Routes et transports',
    share: 15,
    color: '#a8641a',
    imageLabel: 'Une route, un pont, un transport public',
    concreteExample:
      'Des kilomètres de routes bitumées (réseau national de 48 000 km en service en 2025).',
    source: 'Ministère de l’Équipement, 2025',
  },
  {
    id: 'services',
    name: 'Services publics et autres',
    share: 45,
    color: '#6b4a8f',
    imageLabel: 'Un guichet, un agent, l’eau et l’électricité',
    concreteExample:
      'Des démarches simplifiées, des délais réduits, l’eau, l’électricité et les services essentiels.',
    source: 'PLF 2025',
  },
];

export interface RegionInfo {
  name: string;
  schools: string;
  beds: string;
  roadsKm: string;
}

export const MOROCCO_REGIONS: RegionInfo[] = [
  { name: 'Casablanca-Settat', schools: '1 890 établissements', beds: '5 400 lits', roadsKm: '5 200 km' },
  { name: 'Rabat-Salé-Kénitra', schools: '1 520 établissements', beds: '4 300 lits', roadsKm: '4 600 km' },
  { name: 'Tanger-Tétouan-Al Hoceïma', schools: '1 380 établissements', beds: '2 850 lits', roadsKm: '4 100 km' },
  { name: 'Marrakech-Safi', schools: '1 640 établissements', beds: '3 450 lits', roadsKm: '5 500 km' },
  { name: 'Fès-Meknès', schools: '1 590 établissements', beds: '3 200 lits', roadsKm: '5 300 km' },
  { name: 'Souss-Massa', schools: '1 120 établissements', beds: '2 100 lits', roadsKm: '4 200 km' },
  { name: 'L’Oriental', schools: '940 établissements', beds: '1 950 lits', roadsKm: '4 400 km' },
  { name: 'Béni Mellal-Khénifra', schools: '1 040 établissements', beds: '1 650 lits', roadsKm: '3 900 km' },
  { name: 'Drâa-Tafilalet', schools: '760 établissements', beds: '1 100 lits', roadsKm: '4 700 km' },
  { name: 'Guelmim-Oued Noun', schools: '240 établissements', beds: '420 lits', roadsKm: '2 500 km' },
  { name: 'Laâyoune-Sakia El Hamra', schools: '190 établissements', beds: '380 lits', roadsKm: '2 100 km' },
  { name: 'Dakhla-Oued Ed-Dahab', schools: '90 établissements', beds: '200 lits', roadsKm: '1 500 km' },
];

export const EXPECTED_RESULTS_2025 = [
  {
    result: 'Sensibiliser à l’importance de la déclaration',
    indicator: 'Visites du site, portée de la campagne, % de citoyens qui savent à quoi sert l’impôt (enquête avant/après)',
    target: '+15 %',
  },
  {
    result: 'Renforcer la transparence',
    indicator: '% du budget publié, régularité des publications',
    target: '100 % en 2025',
  },
  {
    result: 'Encourager le civisme fiscal',
    indicator: 'Taux de déclaration dans les délais, % de déclarations en ligne, baisse des retards',
    target: '+5 points',
  },
  {
    result: 'Construire une confiance durable',
    indicator: 'Taux de satisfaction, perception de confiance (enquête annuelle), nombre de propositions citoyennes retenues',
    target: '70 % sur 3 ans',
  },
];

export const INDICATORS_2025: IndicatorItem[] = [
  {
    id: 'publication',
    name: 'Publication des dépenses publiques',
    measure: '% du budget détaillé en ligne, date de dernière publication',
    objective: '100 %',
    currentResult: '82 %',
    frequency: 'Trimestrielle',
    linkedCommitment: 'Transparence, bonne gestion',
    updatedAt: 'T1 2025',
    source: 'PLF 2025 / Ministère de l’Économie et des Finances',
    status: 'md',
    history: [60, 64, 68, 70, 72, 75, 76, 78, 79, 80, 81, 82],
  },
  {
    id: 'satisfaction',
    name: 'Taux de satisfaction des citoyens',
    measure: '% d’usagers satisfaits (questionnaire après chaque démarche)',
    objective: '75 %',
    currentResult: '64 %',
    frequency: 'Mensuelle',
    linkedCommitment: 'Amélioration des services',
    updatedAt: '2025',
    source: 'DGI — Baromètre des usagers',
    status: 'md',
    history: [50, 52, 55, 54, 58, 60, 59, 61, 62, 63, 63, 64],
  },
  {
    id: 'delais',
    name: 'Délais de traitement administratif',
    measure: 'Délai moyen de remboursement et de réponse aux réclamations, % traité à temps',
    objective: '30 jours',
    currentResult: '48 jours',
    frequency: 'Mensuelle',
    linkedCommitment: 'Simplification',
    updatedAt: '2025',
    source: 'DGI — Suivi de la qualité de service',
    status: 'bd',
    history: [40, 42, 41, 44, 45, 46, 47, 46, 48, 49, 48, 48],
  },
  {
    id: 'propositions',
    name: 'Nombre de propositions citoyennes',
    measure: 'Propositions reçues, examinées, puis retenues',
    objective: '500 examinées sous 30 jours',
    currentResult: '37 examinées',
    frequency: 'Trimestrielle',
    linkedCommitment: 'Participation',
    updatedAt: '2025',
    source: 'Plateforme Le Pacte Contribuable',
    status: 'md',
    history: [5, 8, 10, 14, 18, 20, 24, 27, 30, 33, 35, 37],
  },
];

export const STATUS_LABELS: Record<IndicatorItem['status'], string> = {
  ok: 'Objectif atteint',
  md: 'En progrès',
  bd: 'Non atteint',
};

export const FAQ_ITEMS = [
  {
    question: 'Pourquoi déclarer ?',
    answer:
      'La déclaration permet de financer les services publics (écoles, hôpitaux, routes) et de garantir l’équité entre citoyens.',
  },
  {
    question: 'Combien de temps, quel coût ?',
    answer: 'Environ 10 minutes en ligne, gratuit, avec une aide et un accompagnement disponibles.',
  },
  {
    question: 'Et si je me trompe ?',
    answer:
      'Signalez l’erreur en ligne : c’est l’un de vos engagements, et l’administration vous accompagne pour régulariser votre situation.',
  },
  {
    question: 'Et si je ne peux pas payer à temps ?',
    answer:
      'Un citoyen en difficulté peut demander un délai de paiement ou un accompagnement, ce qui renforce la confiance plutôt que la sanction seule.',
  },
];

export const TRUST_CONTRACT_ROWS = [
  {
    citizenTitle: 'Déclarer',
    citizenDesc: 'Déclarer ses revenus de façon exacte, dans les délais',
    stateTitle: 'Transparence',
    stateDesc: 'Publier chaque trimestre l’usage des recettes',
    indicator: 'Date de dernière publication, % du budget détaillé',
  },
  {
    citizenTitle: 'Payer',
    citizenDesc: 'Régler ses impôts à l’échéance',
    stateTitle: 'Bonne gestion',
    stateDesc: 'Utiliser l’argent public avec rigueur et rendre des comptes',
    indicator: 'Exécution budgétaire, conclusions des audits publiés',
  },
  {
    citizenTitle: 'Respecter',
    citizenDesc: 'Se conformer à ses obligations fiscales et signaler toute erreur',
    stateTitle: 'Amélioration des services publics',
    stateDesc: 'Améliorer les services financés par l’impôt',
    indicator: 'Délai de remboursement, taux de satisfaction des usagers',
  },
  {
    citizenTitle: '',
    citizenDesc: '',
    stateTitle: 'Simplification administrative',
    stateDesc: 'Réduire le temps et les pièces demandées',
    indicator: 'Temps moyen de déclaration, % de démarches en ligne',
  },
];

export const INITIAL_PROPOSALS: ProposalItem[] = [
  {
    id: 'seed-1',
    theme: 'Simplification',
    text: 'Pré-remplir automatiquement les attestations de retenue à la source sur le portail en ligne.',
    status: 'Retenue',
    ts: 1740100000000,
  },
  {
    id: 'seed-2',
    theme: 'Transparence',
    text: 'Publier chaque trimestre le détail des projets régionaux d’écoles et d’hôpitaux financés.',
    status: 'Examinée',
    ts: 1740000000000,
  },
  {
    id: 'seed-3',
    theme: 'Services publics',
    text: 'Mettre en place un accusé de réception horodaté avec suivi en temps réel des réclamations.',
    status: 'Reçue',
    ts: 1739900000000,
  },
];

export const ACTION_STEPS: ActionStep[] = [
  {
    id: 0,
    title: 'Réunir mes justificatifs',
    subtitle: 'Avant de commencer : attestations de revenus, CIN et relevés',
    helperDetail: 'Préparez votre identifiant fiscal, votre attestation de salaire ou bilan et vos justificatifs de déduction.',
  },
  {
    id: 1,
    title: 'Déclarer en ligne',
    subtitle: 'Gratuit, environ 10 minutes sur le portail fiscal',
    helperDetail: 'Connectez-vous à votre espace contribuable (Simpl-IR / Simpl-IS / Simpl-TVA) pour soumettre votre déclaration.',
  },
  {
    id: 2,
    title: 'Payer à l’échéance légale',
    subtitle: 'En ligne, par prélèvement ou au guichet bancaire',
    helperDetail: 'Réglez votre impôt avant la date limite annuelle (ex. 30 avril pour l’IR annuel) pour éviter toute majoration.',
  },
  {
    id: 3,
    title: 'Suivre mon dossier',
    subtitle: 'Avancement du traitement et suivi des remboursements',
    helperDetail: 'Consultez l’état d’avancement de votre dossier : l’objectif officiel de traitement est de 30 jours maximum.',
  },
  {
    id: 4,
    title: 'Faire une réclamation',
    subtitle: 'Engagement de réponse sous 30 jours',
    helperDetail: 'Déposez une réclamation motivée en joignant vos pièces ; un suivi est assuré dans le tableau de bord.',
  },
  {
    id: 5,
    title: 'Demander un délai ou une aide',
    subtitle: 'Accompagnement personnalisé en cas de difficulté passagère',
    helperDetail: 'Sollicitez un échéancier de paiement ou l’assistance d’un conseiller fiscal dès que vous anticipez une difficulté.',
  },
];

export const NAV_DOORS: Record<Exclude<PageId, 'accueil'>, { title: string; subtitle: string; cta: string }> = {
  comprendre: {
    title: 'Comprendre',
    subtitle: 'Pourquoi déclarer ?',
    cta: 'Lire l’essentiel',
  },
  voir: {
    title: 'Voir',
    subtitle: 'Où va mon argent ?',
    cta: 'Explorer les chiffres',
  },
  participer: {
    title: 'Participer',
    subtitle: 'Donner mon avis',
    cta: 'Donner mon avis',
  },
  agir: {
    title: 'Agir',
    subtitle: 'Déclarer, payer, suivre',
    cta: 'Faire ma démarche',
  },
};
