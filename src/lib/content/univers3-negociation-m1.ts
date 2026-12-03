// B3 Négociation — Mission 1 « Trouver sa signature commerciale ».
// Duplication transposée de la M1 Marketing Digital (docs/b3-negociation-m1-signature-commerciale.md).
// Contenus rédigés par Claude Code, plan validé par Stéphanie le 2026-12-03 — textes détaillés à relire.

import {
  compterMots, normaliserTexte,
  type AmorcePitch, type CarteFeedbackPairs, type FeedbackMission, type PhraseVague,
} from './univers3'

export type ProfilNegoId = 'conseiller' | 'negociateur' | 'analyste' | 'gestionnaire' | 'chasseur' | 'relation'
export interface ProfilNego { id: ProfilNegoId; nom: string; traduction: string }
export interface QuestionQuizNego { id: number; question: string; reponses: { texte: string; profils: ProfilNegoId[] }[] }
export interface FicheProfilNego {
  profilId: ProfilNegoId
  traduction: string
  forces: [string, string, string]
  vigilance: string
  phrase: string
  questionReflexion: string
}
export type VerdictNego = 'vague' | 'pretentieux' | 'long' | 'clair'
export type ActionCoachNego = 'profil' | 'formulation' | 'pitch-tester' | 'pitch-clair' | 'pitch-metier' | 'pitch-reduire'
export interface ReponseCoachNego { verdict?: VerdictNego; message: string; question?: string }

export const mission1SignatureCommerciale = {
  meta: { ilo: ['C13', 'C7'], duree: '3h', niveau: 'B3', specialisation: 'negociation' } as const,
  titre: '🎯 Trouver sa signature commerciale',
  promesse: 'Clarifie ton profil commercial et construis un pitch crédible',

  microTextes: {
    lancement: 'Mission lancée. Ton objectif : clarifier ta signature commerciale.',
    apresProfil: "Un bon profil commercial ne dit pas seulement « j'aime le contact ». Il sait expliquer ce qu'il peut apporter.",
    apresForces: "Se positionner, ce n'est pas se survendre. C'est être clair, crédible et concret.",
    pitch: "Ton pitch doit donner envie d'en savoir plus, pas raconter tout ton parcours.",
    transversal: 'Dans le commerce, une qualité se prouve par une action, un client et un résultat.',
  },
  rappelConfidentialite: "N'indique aucun nom de personne ou d'entreprise réelle.",

  profils: [
    { id: 'conseiller', nom: 'Le conseiller solutions', traduction: 'découverte du besoin, proposition sur mesure, argumentaire.' },
    { id: 'negociateur', nom: 'Le négociateur', traduction: 'objections, concessions, contreparties, accord et marge.' },
    { id: 'analyste', nom: 'L\'analyste commercial', traduction: 'KPI, pipeline, taux de transformation, marge, reporting.' },
    { id: 'gestionnaire', nom: 'Le gestionnaire de comptes', traduction: 'portefeuille, suivi, relances, plan d\'action, fidélisation.' },
    { id: 'chasseur', nom: 'Le chasseur d\'affaires', traduction: 'prospection, veille marché, nouveaux comptes, prise de rendez-vous.' },
    { id: 'relation', nom: 'L\'ambassadeur de la relation client', traduction: 'écoute, confiance, satisfaction, gestion des tensions.' },
  ] satisfies ProfilNego[],
  consigneQuiz: "Répondez spontanément. Il n'y a pas de bon ou de mauvais profil. L'objectif est d'identifier votre style professionnel dans le commerce et la négociation, et ce que vous pouvez en faire concrètement.",

  // Même matrice de points que la M1 Marketing Digital (équilibre entre profils conservé).
  questions: [
    { id: 1, question: 'Sur un dossier client à enjeu, tu es plutôt celui/celle qui…', reponses: [
      { texte: 'construit la solution à proposer', profils: ['conseiller'] },
      { texte: 'planifie les étapes et les relances', profils: ['gestionnaire'] },
      { texte: 'analyse les chiffres du compte', profils: ['analyste'] },
      { texte: 'soigne la relation avec les interlocuteurs', profils: ['relation'] },
    ] },
    { id: 2, question: 'Ce qui t\'intéresse le plus dans le commerce, c\'est…', reponses: [
      { texte: 'bâtir une offre adaptée', profils: ['conseiller'] },
      { texte: 'obtenir un bon accord', profils: ['negociateur'] },
      { texte: 'mesurer la performance commerciale', profils: ['analyste'] },
      { texte: 'ouvrir de nouveaux marchés', profils: ['chasseur'] },
    ] },
    { id: 3, question: 'Avant un rendez-vous, tu prépares d\'abord…', reponses: [
      { texte: 'ta stratégie de négociation et ta marge de manœuvre', profils: ['negociateur'] },
      { texte: 'les questions de découverte et la proposition', profils: ['conseiller'] },
      { texte: 'l\'historique chiffré du compte', profils: ['analyste'] },
      { texte: 'le contexte du marché et les interlocuteurs à atteindre', profils: ['chasseur', 'negociateur'] },
    ] },
    { id: 4, question: 'Dans une équipe commerciale, on peut compter sur toi pour…', reponses: [
      { texte: 'trouver une réponse au besoin d\'un client', profils: ['conseiller'] },
      { texte: 'tenir le CRM et les échéances', profils: ['gestionnaire'] },
      { texte: 'vérifier les chiffres', profils: ['analyste'] },
      { texte: 'apaiser un client mécontent', profils: ['relation'] },
    ] },
    { id: 5, question: 'Face à un prospect, tu fais surtout attention à…', reponses: [
      { texte: 'son besoin réel', profils: ['conseiller'] },
      { texte: 'les conditions de l\'accord', profils: ['negociateur'] },
      { texte: 'la qualité de la relation', profils: ['relation'] },
      { texte: 'le potentiel d\'affaires qu\'il ouvre', profils: ['chasseur'] },
    ] },
    { id: 6, question: 'Quand une vente échoue, tu veux comprendre…', reponses: [
      { texte: 'si la proposition répondait au besoin', profils: ['conseiller'] },
      { texte: 'à quel moment la négociation a basculé', profils: ['negociateur'] },
      { texte: 'ce que disent les chiffres du pipeline', profils: ['analyste'] },
      { texte: 'comment mieux cibler les prochains prospects', profils: ['chasseur', 'analyste'] },
    ] },
    { id: 7, question: 'Ton point fort naturel est plutôt…', reponses: [
      { texte: 'trouver des solutions', profils: ['conseiller'] },
      { texte: 'l\'organisation', profils: ['gestionnaire'] },
      { texte: 'l\'analyse', profils: ['analyste'] },
      { texte: 'le contact', profils: ['relation'] },
    ] },
    { id: 8, question: 'Dans une entreprise, tu aimerais contribuer à…', reponses: [
      { texte: 'concevoir des propositions commerciales', profils: ['conseiller'] },
      { texte: 'suivre un portefeuille clients', profils: ['gestionnaire'] },
      { texte: 'analyser la performance des ventes', profils: ['analyste'] },
      { texte: 'fidéliser les clients', profils: ['relation'] },
    ] },
    { id: 9, question: 'Ce qui te motive le plus, c\'est…', reponses: [
      { texte: 'résoudre le problème d\'un client', profils: ['conseiller'] },
      { texte: 'voir tes dossiers avancer jusqu\'à la signature', profils: ['gestionnaire'] },
      { texte: 'comprendre ce qui fait vendre', profils: ['analyste'] },
      { texte: 'gagner la confiance d\'un interlocuteur', profils: ['relation'] },
    ] },
    { id: 10, question: 'Ton axe de progression pourrait être…', reponses: [
      { texte: 'structurer ton argumentaire', profils: ['conseiller', 'chasseur'] },
      { texte: 'oser davantage', profils: ['analyste', 'gestionnaire'] },
      { texte: 'mieux lire tes chiffres', profils: ['relation', 'negociateur'] },
      { texte: 'mieux prioriser tes prospects', profils: ['chasseur'] },
    ] },
    { id: 11, question: 'Ton entreprise lance une nouvelle offre. Ton premier réflexe…', reponses: [
      { texte: 'définir les marges de négociation et les contreparties', profils: ['negociateur'] },
      { texte: 'repérer les prospects à contacter en premier', profils: ['chasseur'] },
      { texte: 'poser un plan d\'action avec les échéances', profils: ['gestionnaire'] },
      { texte: 'identifier les clients actuels à informer personnellement', profils: ['relation'] },
    ] },
    { id: 12, question: 'Dans un brief commercial, tu lis d\'abord…', reponses: [
      { texte: 'les conditions de prix et de remise', profils: ['negociateur'] },
      { texte: 'les délais et le portefeuille attribué', profils: ['gestionnaire'] },
      { texte: 'les objectifs chiffrés', profils: ['analyste'] },
      { texte: 'les nouveaux segments à conquérir', profils: ['chasseur'] },
    ] },
    { id: 13, question: 'Un client annonce qu\'un concurrent est moins cher. Tu…', reponses: [
      { texte: 'l\'écoutes pour comprendre ce qui le préoccupe vraiment', profils: ['relation'] },
      { texte: 'défends la valeur et ne concèdes qu\'avec une contrepartie', profils: ['negociateur'] },
      { texte: 'organises la réponse avec ton manager et fixes un suivi', profils: ['gestionnaire'] },
      { texte: 'te renseignes sur l\'offre concurrente et le marché', profils: ['chasseur'] },
    ] },
    { id: 14, question: 'Ton rituel de travail préféré…', reponses: [
      { texte: 'chercher de nouveaux prospects', profils: ['chasseur'] },
      { texte: 'mettre à jour ton suivi de portefeuille', profils: ['gestionnaire'] },
      { texte: 'appeler des clients pour prendre de leurs nouvelles', profils: ['relation'] },
      { texte: 'préparer tes réponses aux objections', profils: ['negociateur'] },
    ] },
    { id: 15, question: 'Ce qu\'on retient de toi après une mission…', reponses: [
      { texte: 'tu as tenu ta position sans casser la relation', profils: ['negociateur'] },
      { texte: 'tu as suivi chaque dossier jusqu\'au bout', profils: ['gestionnaire'] },
      { texte: 'tu as trouvé une opportunité ou une solution inattendue', profils: ['conseiller', 'chasseur'] },
      { texte: 'les clients ont eu envie de revenir', profils: ['relation'] },
    ] },
  ] satisfies QuestionQuizNego[],

  fichesProfils: [
    {
      profilId: 'conseiller',
      traduction: 'tu sembles à l\'aise pour comprendre un besoin et construire une réponse adaptée.',
      forces: ['découverte du besoin', 'sens de la solution', 'pédagogie'],
      vigilance: 'ne pas rester dans le conseil. Il faut aussi conclure et protéger la marge.',
      phrase: 'Je peux aider à construire une proposition adaptée au besoin d\'un client et à son budget.',
      questionReflexion: 'Quel besoin as-tu déjà fait préciser à un client, et qu\'as-tu proposé ?',
    },
    {
      profilId: 'negociateur',
      traduction: 'tu sembles à l\'aise pour argumenter, traiter les objections et chercher un accord.',
      forces: ['argumentation', 'sang-froid', 'sens de la contrepartie'],
      vigilance: 'ne pas chercher à gagner à tout prix. La relation et la marge comptent aussi.',
      phrase: 'Je peux défendre une offre en demandant une contrepartie à chaque concession.',
      questionReflexion: 'Quelle objection as-tu déjà traitée, et comment t\'y es-tu pris ?',
    },
    {
      profilId: 'analyste',
      traduction: 'tu sembles à l\'aise pour lire des KPI et comprendre ce qui fait avancer les ventes.',
      forces: ['lecture des chiffres', 'rigueur', 'priorisation'],
      vigilance: 'ne pas t\'arrêter aux chiffres. Il faut aussi aller au contact et décider.',
      phrase: 'Je peux suivre un pipeline et proposer des priorités à partir du taux de transformation.',
      questionReflexion: 'Quel indicateur regarderais-tu en premier pour juger un portefeuille, et pourquoi celui-là ?',
    },
    {
      profilId: 'gestionnaire',
      traduction: 'tu sembles à l\'aise pour suivre un portefeuille, planifier et tenir les engagements.',
      forces: ['organisation', 'suivi', 'fiabilité'],
      vigilance: 'ne pas te limiter au suivi. Il faut aussi développer le compte et oser proposer.',
      phrase: 'Je peux suivre un portefeuille clients en respectant un plan de relance.',
      questionReflexion: 'Quel suivi as-tu déjà tenu dans la durée, et avec quel résultat ?',
    },
    {
      profilId: 'chasseur',
      traduction: 'tu sembles à l\'aise pour aller chercher des opportunités et provoquer le contact.',
      forces: ['audace', 'curiosité du marché', 'persévérance'],
      vigilance: 'ne pas multiplier les contacts sans les qualifier ni les suivre.',
      phrase: 'Je peux identifier des prospects, les contacter et obtenir des premiers rendez-vous.',
      questionReflexion: 'Quand as-tu abordé quelqu\'un qui ne t\'attendait pas, et qu\'as-tu obtenu ?',
    },
    {
      profilId: 'relation',
      traduction: 'tu sembles à l\'aise pour créer la confiance, écouter et entretenir le lien.',
      forces: ['écoute', 'empathie', 'sens du service'],
      vigilance: 'ne pas confondre bonne relation et résultat. Le lien doit servir un objectif commercial.',
      phrase: 'Je peux contribuer à fidéliser des clients en écoutant leurs retours et en y donnant suite.',
      questionReflexion: 'Quelle situation tendue avec un client as-tu contribué à désamorcer ?',
    },
  ] satisfies FicheProfilNego[],
  nuanceChamps: [
    "Qu'est-ce qui te correspond vraiment ?",
    "Qu'est-ce qui te correspond moins ?",
    'Quelle phrase veux-tu garder, modifier ou reformuler ?',
  ],

  phrasesVagues: [
    { texte: 'Je suis à l\'aise avec les clients.', exemple: 'Je peux accueillir un client, questionner son besoin et lui proposer une réponse adaptée pour faciliter sa décision.' },
    { texte: 'Je suis un bon négociateur.', exemple: '' },
    { texte: 'Je suis organisé.', exemple: '' },
    { texte: 'Je suis persévérant.', exemple: '' },
    { texte: 'Je suis dynamique.', exemple: '' },
    { texte: 'Je sais convaincre.', exemple: '' },
    { texte: 'J\'ai déjà vendu.', exemple: 'En alternance, j\'ai relancé 40 clients inactifs en 2 mois ; 9 ont recommandé, soit 6 200 € de chiffre d\'affaires récupéré.' },
    { texte: 'Je suis fait pour le commerce.', exemple: '' },
    { texte: 'Je peux vendre n\'importe quoi.', exemple: '' },
    { texte: 'Je suis meilleur que les autres vendeurs.', exemple: '' },
  ] satisfies PhraseVague[],
  formulationAmorce: 'Cette qualité peut se traduire professionnellement par…',
  verdictsLabels: { vague: 'Trop vague', pretentieux: 'Trop prétentieux', long: 'Trop long', clair: 'Clair' } satisfies Record<VerdictNego, string>,
  feedbacksVerdict: {
    vague: { type: 'alert', message: "C'est encore trop général. Ajoute une action concrète, un client cible, un résultat ou un objectif." },
    pretentieux: { type: 'alert', message: 'La formulation manque de nuance. Rends-la plus crédible et plus professionnelle.' },
    long: { type: 'alert', message: 'Ton idée est intéressante, mais ton message doit être plus direct.' },
    clair: { type: 'success', message: 'Bonne formulation : tu relies une qualité à une contribution professionnelle concrète.' },
  } satisfies Record<VerdictNego, FeedbackMission>,

  amorcesPitch: [
    { id: 'presentation', amorce: 'Je suis étudiant en B3, spécialité commerce et négociation.' },
    { id: 'profil', amorce: 'Mon profil commercial est plutôt…' },
    { id: 'apport', amorce: 'Je peux apporter…' },
    { id: 'progression', amorce: 'Je souhaite progresser sur…' },
    { id: 'alternance', amorce: 'Je recherche une alternance où je pourrai…' },
  ] satisfies AmorcePitch[],
  pitchMotsCible: [90, 120] as [number, number],
  pitchMotsParMinute: 130,
  pitchTropCourt: 'Un peu court : ajoute une contribution concrète, un client cible ou un résultat.',
  pitchTropLong: "Trop long pour 45 s : coupe ce qui n'apporte pas de valeur.",
  boutonsCoachPitch: [
    { action: 'pitch-tester', label: 'Tester mon pitch' },
    { action: 'pitch-clair', label: 'Rendre mon pitch plus clair' },
    { action: 'pitch-metier', label: 'Rendre mon pitch plus métier' },
    { action: 'pitch-reduire', label: 'Réduire mon pitch à 45 secondes' },
  ] satisfies { action: ActionCoachNego; label: string }[],

  cartesFeedback: [
    { id: 'clair', label: 'Clair', signification: "j'ai compris ton positionnement" },
    { id: 'credible', label: 'Crédible', signification: 'tu ne te survends pas' },
    { id: 'metier', label: 'Métier', signification: 'on comprend ton lien avec le commerce' },
    { id: 'a-preciser', label: 'À préciser', signification: 'il manque un exemple, un client cible, un résultat ou une compétence' },
    { id: 'trop-vague', label: 'Trop vague', signification: "on pourrait dire la même chose de beaucoup d'étudiants" },
    { id: 'trop-long', label: 'Trop long', signification: "va plus vite à l'essentiel" },
  ] satisfies CarteFeedbackPairs[],
  cartesMinimum: 2,

  axesProgression: ['prospection', 'prise de rendez-vous', 'découverte du besoin', 'écoute active', 'argumentation', 'traitement des objections', 'négociation', 'défense du prix', 'closing', 'relance', 'suivi client', 'fidélisation', 'gestion de portefeuille', 'utilisation d\'un CRM', 'analyse des KPI', 'calcul de marge', 'organisation', 'prise de parole', 'posture professionnelle', 'coordination avec une équipe'] satisfies string[],
  axeChamps: [
    { cle: 'progresser', label: 'Cette année, je veux progresser sur…' },
    { cle: 'pourquoi', label: 'Parce que…' },
    { cle: 'action', label: 'Ma première action sera…' },
  ] as const,
  ficheTitre: 'Ma signature commerciale',
  ficheRubriques: [
    'Mon profil commercial dominant',
    'Mes 3 forces professionnelles',
    'Ce que je peux apporter à une équipe commerciale',
    'Mon pitch professionnel en 45 secondes',
    'Mon axe de progression cette année',
    'Le feedback que je retiens',
  ],
  messageFin: "Présente ta fiche à ton intervenante. Rappel de l'évaluation : 50 % note d'évaluation de groupe et 50 % note d'évaluation individuelle.",

  limiteAppelsCoach: 5,
}

// ─── Scoring du quiz (côté client, déterministe sauf tirage final) ──────────
// 1. Chaque réponse donne 1 point à chacun de ses profils.
// 2. Égalité en tête : on garde le profil le plus présent dans les 3 dernières réponses.
// 3. Égalité persistante : tirage au sort avec Math.random().
// `reponses[i]` = index de la réponse choisie à la question i.
export function scoresQuizNego(reponses: number[]): Record<ProfilNegoId, number> {
  const M = mission1SignatureCommerciale
  const scores = Object.fromEntries(M.profils.map(p => [p.id, 0])) as Record<ProfilNegoId, number>
  reponses.forEach((r, i) => {
    M.questions[i]?.reponses[r]?.profils.forEach(p => { scores[p] += 1 })
  })
  return scores
}

export function profilDominantNego(reponses: number[]): ProfilNegoId {
  const scores = scoresQuizNego(reponses)
  const max = Math.max(...Object.values(scores))
  let candidats = (Object.keys(scores) as ProfilNegoId[]).filter(p => scores[p] === max)
  if (candidats.length > 1) {
    const debut = Math.max(0, reponses.length - 3)
    const recents = scoresQuizNego(reponses.map((r, i) => (i >= debut ? r : -1)))
    const maxRecent = Math.max(...candidats.map(p => recents[p]))
    candidats = candidats.filter(p => recents[p] === maxRecent)
  }
  return candidats[Math.floor(Math.random() * candidats.length)]
}

// ─── Heuristiques de repli (côté client, sans IA) ───────────────────────────
// Les textes sont comparés après normalisation (minuscules, accents retirés).

export const MARQUEURS_SURVENTE_COMMERCIAL = [
  "n'importe quoi", "n'importe qui", "n'importe quel", 'tout vendre', 'tous les clients', 'toutes les ventes',
  'jamais perdu', 'jamais echoue', 'toujours reussi', '100 %', '100%', 'meilleur que', 'meilleure que',
  'le meilleur', 'la meilleure', 'parfaitement', 'parfait', 'excellent', 'expert', 'imbattable',
  'incontournable', 'aucun defaut', 'maitrise tout', 'sans effort',
]

export const RACINES_ACTION_COMMERCIALE_M1 = [
  'propos', 'prospect', 'relanc', 'argument', 'negoci', 'conseil', 'accompagn', 'ecout', 'question', 'suivre',
  'suivi', 'organis', 'planifi', 'fideli', 'convain', 'vendre', 'analys', 'identifi', 'contact', 'accueil',
  'defend', 'traiter', 'qualifi', 'contribu', 'aider a', 'construi', 'prepar', 'obtenir', 'developp', 'mesur', 'coordon',
]

export const REPERES_METIER_COMMERCIAL = [
  'client', 'prospect', 'vente', 'vendre', 'commercial', 'negoci', 'objection', 'argumentaire', 'offre',
  'besoin', 'rendez-vous', 'rdv', 'relance', 'portefeuille', 'pipeline', 'crm', 'marge', "chiffre d'affaires",
  'kpi', 'taux', 'transformation', 'objectif', 'fideli', 'closing', 'devis', 'remise', 'contrat', 'compte',
  'prospection', 'resultat', 'b2b', 'b2c', 'magasin', 'agence', 'equipe', 'achat', 'prix',
]

export const MOTS_MIN_SIGNATURE_COMMERCIALE = 8
export const MOTS_MAX_SIGNATURE_COMMERCIALE = 40
export const MOTS_MAX_PITCH_COMMERCIAL = 130

export function contientSurventeCommerciale(texte: string): boolean {
  const t = normaliserTexte(texte)
  return MARQUEURS_SURVENTE_COMMERCIAL.some(m => t.includes(m))
}

export function compterReperesCommerciaux(texte: string): number {
  const t = normaliserTexte(texte)
  return REPERES_METIER_COMMERCIAL.filter(r => t.includes(r)).length
}

// Ordre des règles : prétentieux → trop long → vague (trop court, sans action ou sans repère métier) → clair.
export function evaluerFormulationCommerciale(texte: string, motsMax = MOTS_MAX_SIGNATURE_COMMERCIALE): VerdictNego {
  if (contientSurventeCommerciale(texte)) return 'pretentieux'
  if (compterMots(texte) > motsMax) return 'long'
  const t = normaliserTexte(texte)
  if (compterMots(texte) < MOTS_MIN_SIGNATURE_COMMERCIALE) return 'vague'
  if (!RACINES_ACTION_COMMERCIALE_M1.some(r => t.includes(r))) return 'vague'
  if (compterReperesCommerciaux(texte) === 0) return 'vague'
  return 'clair'
}

export function dureePitchNego(nbMots: number): number {
  return Math.round((nbMots / mission1SignatureCommerciale.pitchMotsParMinute) * 60)
}

// Repli des 4 boutons de coaching du pitch : diagnostic ou question, jamais de réécriture.
export function coachPitchHeuristiqueNego(action: ActionCoachNego, pitch: string, apport: string): ReponseCoachNego {
  const M = mission1SignatureCommerciale
  const nbMots = compterMots(pitch)
  const duree = dureePitchNego(nbMots)

  if (action === 'pitch-clair') {
    const phrases = pitch.split(/(?<=[.!?…])\s+/).filter(Boolean)
    const plusLongue = Math.max(0, ...phrases.map(compterMots))
    if (plusLongue > 25) return { message: `Ta phrase la plus longue fait ${plusLongue} mots. Coupe-la en deux idées.` }
    return { message: 'Tes phrases sont courtes : bon point.', question: "Qu'est-ce qu'une personne qui ne te connaît pas retiendrait en une phrase ?" }
  }
  if (action === 'pitch-metier') {
    if (compterReperesCommerciaux(pitch) < 2) return { message: 'Ton pitch contient peu de vocabulaire métier. Ajoute un client cible, une action de vente, un résultat ou un KPI.' }
    return { message: 'Tu utilises déjà du vocabulaire métier.', question: 'Chaque terme est-il relié à une action que tu peux réaliser ?' }
  }
  if (action === 'pitch-reduire') {
    if (nbMots > M.pitchMotsCible[1]) {
      return { message: `Ton pitch fait ${nbMots} mots, soit environ ${duree} secondes. Retire environ ${nbMots - M.pitchMotsCible[1]} mots, en commençant par les détails de ton parcours.` }
    }
    return { message: `Ton pitch tient déjà dans le temps (environ ${duree} secondes).`, question: "Quelle phrase pourrais-tu retirer sans perdre l'essentiel ?" }
  }
  // pitch-tester : mêmes verdicts que les formulations.
  let verdict: VerdictNego = 'clair'
  if (contientSurventeCommerciale(pitch)) verdict = 'pretentieux'
  else if (nbMots > MOTS_MAX_PITCH_COMMERCIAL) verdict = 'long'
  else if (evaluerFormulationCommerciale(apport, MOTS_MAX_PITCH_COMMERCIAL) === 'vague') verdict = 'vague'
  return { verdict, message: M.feedbacksVerdict[verdict].message }
}
