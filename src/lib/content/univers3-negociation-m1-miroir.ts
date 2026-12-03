// Activité « Le miroir professionnel » — M1 B3 Négociation.
// Textes copiés mot pour mot depuis fiche-mission-B3-NMC-miroir-professionnel.docx.

export type Categorie = 1 | 2 | 3 | 4 | 5 | 6
export interface QuestionMiroir { id: number; categorie: Categorie; texte: string }

export const LIBELLES_CATEGORIES: Record<Categorie, string> = {
  1: "Mon employabilité face aux réalités du marché",
  2: "Mon identité et ma posture professionnelles",
  3: "Ma véritable valeur ajoutée commerciale",
  4: "Ma valeur ajoutée à l'ère de l'intelligence artificielle",
  5: "Mes limites, mes comportements et ma gestion de la pression",
  6: "Mon avenir et mon prochain cap",
}

export const QUOTAS: Record<Categorie, number> = { 1: 3, 2: 3, 3: 3, 4: 6, 5: 3, 6: 2 }

export const QUESTIONS_MIROIR: QuestionMiroir[] = [
  { id: 1, categorie: 1, texte: "Si dix candidats possèdent exactement le même diplôme que vous, pour quelles raisons concrètes une entreprise devrait-elle vous choisir ?" },
  { id: 2, categorie: 1, texte: "Si vous étiez recruteur, quels éléments de votre propre candidature pourraient vous faire hésiter ?" },
  { id: 3, categorie: 1, texte: "Quelle différence faites-vous entre obtenir un diplôme et devenir réellement employable ?" },
  { id: 4, categorie: 1, texte: "Qu'avez-vous concrètement réalisé depuis le début de vos études pour augmenter votre valeur sur le marché du travail ?" },
  { id: 5, categorie: 1, texte: "Quelles attentes des entreprises avez-vous tendance à sous-estimer ?" },
  { id: 6, categorie: 1, texte: "Si votre recherche d'alternance ou votre évolution professionnelle était une mission commerciale, comment analyseriez-vous votre performance ?" },
  { id: 7, categorie: 1, texte: "Quelle évolution du monde professionnel vous oblige à revoir votre manière de préparer votre avenir ?" },
  { id: 8, categorie: 1, texte: "Quelles preuves de votre potentiel pourriez-vous apporter à un recruteur, au-delà de votre CV et de votre discours ?" },
  { id: 9, categorie: 2, texte: "Quel écart existe entre l'image professionnelle que vous souhaitez renvoyer et vos comportements actuels ?" },
  { id: 10, categorie: 2, texte: "Dans quelles situations les autres peuvent-ils véritablement compter sur vous ?" },
  { id: 11, categorie: 2, texte: "Quelle expérience révèle le mieux votre capacité à prendre des responsabilités ?" },
  { id: 12, categorie: 2, texte: "Quel comportement étudiant devez-vous abandonner pour gagner en crédibilité professionnelle ?" },
  { id: 13, categorie: 2, texte: "Quelles différences existent entre votre perception de vous-même et celle que pourrait avoir votre manager ?" },
  { id: 14, categorie: 2, texte: "Dans quelles situations faites-vous preuve d'autonomie et dans lesquelles attendez-vous encore trop des autres ?" },
  { id: 15, categorie: 2, texte: "Quelle décision récente témoigne de votre maturité professionnelle ou, au contraire, de votre manque de recul ?" },
  { id: 16, categorie: 2, texte: "Quelle responsabilité aimeriez-vous obtenir et que vous reste-t-il à démontrer pour la mériter ?" },
  { id: 17, categorie: 3, texte: "Qu'apportez-vous concrètement à une équipe commerciale au-delà de votre motivation ?" },
  { id: 18, categorie: 3, texte: "Quelle situation vécue démontre votre capacité à convaincre ou à influencer positivement une décision ?" },
  { id: 19, categorie: 3, texte: "Pour quelles raisons un client pourrait-il vous faire confiance plutôt qu'à un autre commercial ?" },
  { id: 20, categorie: 3, texte: "Quelle compétence commerciale pourriez-vous démontrer immédiatement lors d'une mise en situation ? Comment vous y prendriez-vous ?" },
  { id: 21, categorie: 3, texte: "Quelle difficulté avez-vous surmontée sans attendre que quelqu'un vous apporte la solution ?" },
  { id: 22, categorie: 3, texte: "Quelle contribution pourriez-vous apporter à une entreprise qui ne figure pas nécessairement dans votre fiche de poste ?" },
  { id: 23, categorie: 3, texte: "Si vous étiez directeur commercial, sur quels éléments concrets vous appuieriez-vous pour vous confier un client stratégique ?" },
  { id: 24, categorie: 3, texte: "Quelle différence faites-vous entre atteindre un objectif commercial et créer durablement de la valeur pour une entreprise ?" },
  { id: 25, categorie: 4, texte: "Si une IA peut rédiger vos mails, préparer vos argumentaires et analyser vos prospects, quelle devient votre véritable valeur ajoutée ?" },
  { id: 26, categorie: 4, texte: "Si tous les candidats utilisent les mêmes outils d'IA pour préparer leurs candidatures, comment comptez-vous vous différencier ?" },
  { id: 27, categorie: 4, texte: "Si votre manager disposait d'une IA très performante, pour quelles raisons aurait-il encore besoin de vous ?" },
  { id: 28, categorie: 4, texte: "Quelles tâches commerciales souhaiteriez-vous déléguer à l'IA et quelles responsabilités voudriez-vous absolument conserver ? Pourquoi ?" },
  { id: 29, categorie: 4, texte: "Quelles compétences risquez-vous de perdre si vous prenez systématiquement l'habitude de solliciter l'IA avant de réfléchir ?" },
  { id: 30, categorie: 4, texte: "Si vous deviez travailler pendant une semaine sans aucun outil d'IA, quelles seraient vos principales difficultés ?" },
  { id: 31, categorie: 4, texte: "Comment pourriez-vous démontrer à un recruteur que les compétences que vous présentez sont réellement les vôtres ?" },
  { id: 32, categorie: 4, texte: "Dans quelles situations commerciales votre jugement personnel pourrait-il être plus pertinent qu'une recommandation générée par une IA ?" },
  { id: 33, categorie: 4, texte: "Si une IA vous recommande une stratégie commerciale rentable, mais contraire aux intérêts du client, comment construiriez-vous votre décision ?" },
  { id: 34, categorie: 4, texte: "Quelle différence faites-vous entre savoir utiliser l'IA et savoir travailler efficacement avec l'IA ?" },
  { id: 35, categorie: 4, texte: "Quelle compétence humaine devriez-vous développer en priorité pour rester pertinent dans votre futur métier ?" },
  { id: 36, categorie: 4, texte: "Si une entreprise devait choisir entre recruter un commercial junior ou investir dans un outil d'IA, quels arguments pourriez-vous défendre en faveur de votre recrutement ?" },
  { id: 37, categorie: 4, texte: "Comment votre utilisation actuelle de l'IA contribue-t-elle réellement au développement de vos compétences, plutôt qu'à votre dépendance ?" },
  { id: 38, categorie: 4, texte: "Si l'IA vous permet de réaliser vos tâches deux fois plus rapidement, comment pourriez-vous transformer ce temps gagné en valeur supplémentaire pour votre entreprise ?" },
  { id: 39, categorie: 5, texte: "Quelle remarque professionnelle avez-vous déjà reçue et quels enseignements en avez-vous réellement tirés ?" },
  { id: 40, categorie: 5, texte: "Quel comportement pourrait aujourd'hui vous faire perdre la confiance d'un manager ou d'un client ?" },
  { id: 41, categorie: 5, texte: "Comment réagissez-vous lorsque vos résultats ne sont pas à la hauteur des attentes ? Appuyez-vous sur une situation vécue." },
  { id: 42, categorie: 5, texte: "Quelle situation professionnelle avez-vous tendance à éviter alors qu'elle pourrait vous faire progresser ?" },
  { id: 43, categorie: 5, texte: "Quel écart existe entre vos ambitions professionnelles et les efforts que vous fournissez actuellement ?" },
  { id: 44, categorie: 5, texte: "Comment réagissez-vous lorsqu'une personne remet en question votre travail, vos idées ou vos décisions ?" },
  { id: 45, categorie: 5, texte: "Comment arbitreriez-vous entre la pression de vos objectifs commerciaux et le respect de vos valeurs personnelles ?" },
  { id: 46, categorie: 6, texte: "Si vous ne changez aucune de vos habitudes actuelles, où pensez-vous en être professionnellement dans un an ?" },
  { id: 47, categorie: 6, texte: "Quelle compétence, si vous la développiez dès maintenant, pourrait transformer votre trajectoire professionnelle ?" },
  { id: 48, categorie: 6, texte: "Quelle action professionnelle repoussez-vous depuis plusieurs semaines et qu'est-ce qui explique cette situation ?" },
  { id: 49, categorie: 6, texte: "Quel professionnel souhaitez-vous devenir dans trois ans et quels efforts devez-vous engager dès aujourd'hui pour y parvenir ?" },
  { id: 50, categorie: 6, texte: "Quelle action concrète allez-vous entreprendre dans les 30 prochains jours et comment mesurerez-vous votre progression ?" },
]

export const RELANCES: string[] = [
  "Sur quels faits vous appuyez-vous ?",
  "Quelle expérience concrète illustre votre réponse ?",
  "Quelles conséquences cela pourrait-il avoir en entreprise ?",
  "Qu'est-ce qui explique votre comportement ?",
  "Qu'avez-vous réellement appris de cette situation ?",
  "Quelles preuves pourriez-vous apporter ?",
  "Quel regard un manager porterait-il sur votre réponse ?",
  "Qu'est-ce que cette réflexion vous apprend sur vous-même ?",
  "Qu'allez-vous changer à la suite de ce constat ?",
]

export const INTRODUCTION = {
  blocs: [
    ["LE MIROIR PROFESSIONNEL", "20 questions. 45 minutes minimum. Un seul sujet : vous."],
    ["Vous avez appris à vendre des produits, des services et des solutions."],
    ["Aujourd'hui, vous allez devoir identifier votre propre valeur ajoutée dans un monde où l'intelligence artificielle transforme votre métier."],
    ["Et cette fois, personne ne réfléchira à votre place."],
    ["Votre mission :", "- 20 questions introspectives.", "- 45 minutes minimum de réflexion.", "- Un brouillon et un stylo.", "- Aucune utilisation de l'IA pour répondre."],
    ["Il n'existe pas de bonne ou de mauvaise réponse. En revanche, il existe des réponses superficielles et des réponses réellement réfléchies."],
  ],
  bouton: "Commencer mon introspection",
}

export const CLOTURE = {
  blocs: [
    ["Votre introspection est terminée. Votre réflexion, elle, ne fait que commencer."],
    ["Relisez les réponses inscrites sur votre brouillon."],
    ["Identifiez :", "- Vos trois principales prises de conscience.", "- Les deux forces professionnelles que vous pouvez réellement démontrer.", "- Les deux axes de progression prioritaires.", "- Votre valeur ajoutée dans un environnement professionnel intégrant l'IA.", "- L'action concrète que vous souhaitez entreprendre."],
    ["Utilisez maintenant cette réflexion pour construire votre livrable individuel."],
    ["Les réponses aux 20 questions ne sont pas à rendre : votre brouillon reste personnel. Votre livrable doit être une synthèse argumentée de vos réflexions les plus pertinentes, et non une succession de réponses au questionnaire."],
  ],
  bouton: "Accéder à mon livrable",
}
