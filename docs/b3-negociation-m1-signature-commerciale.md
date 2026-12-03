# B3 Négociation — M1 « Trouver sa signature commerciale » : audit, transposition et plan

Statut : **à valider par Stéphanie avant tout code** (2026-12-03). Tous les contenus ci-dessous sont proposés par Claude Code.

## 1. Audit

### M1 Marketing Digital (source, lecture seule)

- Séance annoncée : 3 h. Accueil puis 6 étapes : Quiz, Profil, Apport, Pitch, Pairs, Fiche.
- Volumes : 15 questions à 4 réponses, 6 profils, 3 champs de nuance, 10 phrases vagues (3 manches, 1 nouveau tirage par manche), 5 amorces de pitch (90 à 120 mots), 4 boutons de coaching, 6 cartes de feedback (2 minimum), 20 axes de progression, 3 champs d'action, 6 rubriques de fiche.
- Chronomètre : un seul, 45 s, facultatif, sur le pitch. Aucune donnée chiffrée à calculer, aucun scénario à décision chronométrée.
- Coach IA : `/api/mission/coach`, Claude Haiku 4.5, 5 appels par étape (limite côté navigateur), repli sans IA, aucun log.
- Persistance : `sessionStorage`, clé `b3-marketing-digital-m1:<slug>`.

Générique (réutilisé tel quel, par import) : `MissionHeader`, `ExerciseHeader`, `ExerciseStepper`, `compterMots`, `normaliserTexte`, `melanger`.

Spécifique (à dupliquer) : composant `Mission1SignatureDigitale.tsx` (textes, clé et route écrits en dur), bloc de contenus, calcul du profil, heuristiques, listes de survente, prompt et garde-fous du coach.

### M1 Négociation actuelle (« Se vendre sans se survendre »)

Clé `b3-m1-se-vendre:<slug>`. Sera débranchée de `missions[0]` et conservée intacte.

### Écarts constatés

1. La fiche mission décrit des décisions commerciales chiffrées sous pression (pipeline, remise). La M1 source est une mission de positionnement : on transpose le positionnement, sans ajouter de scénarios chiffrés.
2. La section 3.8 propose 5 profils indicatifs, la source en compte 6 : un 6e profil est ajouté.
3. La M2 « Sales Under Pressure » n'est pas encore branchée : en production, la M2 Négociation reste « Conduite de réunion efficace ». Elle ne sera pas touchée.
4. La source ne limite pas les appels au coach côté serveur. La copie aura la même limite (navigateur uniquement).

## 2. Table de transposition

### Profils

La matrice de points de la source est conservée à l'identique (même équilibre, même départage).

| Source | Cible | Description |
|---|---|---|
| Créatif de contenu (S) | Le conseiller solutions | découverte du besoin, proposition sur mesure, argumentaire. |
| Stratège de marque (N) | Le négociateur | objections, concessions, contreparties, accord et marge. |
| Analyste digital (A) | L'analyste commercial | KPI, pipeline, taux de transformation, marge, reporting. |
| Pilote de projet (G) | Le gestionnaire de comptes | portefeuille, suivi, relances, plan d'action, fidélisation. |
| Explorateur de tendances (H) | Le chasseur d'affaires | prospection, veille marché, nouveaux comptes, prise de rendez-vous. |
| Activateur de communauté (R) | L'ambassadeur de la relation client | écoute, confiance, satisfaction, gestion des tensions. |

### Quiz (la lettre indique le profil crédité)

| # | Question | Réponses |
|---|---|---|
| 1 | Sur un dossier client à enjeu, tu es plutôt celui/celle qui… | construit la solution à proposer (S) · planifie les étapes et les relances (G) · analyse les chiffres du compte (A) · soigne la relation avec les interlocuteurs (R) |
| 2 | Ce qui t'intéresse le plus dans le commerce, c'est… | bâtir une offre adaptée (S) · obtenir un bon accord (N) · mesurer la performance commerciale (A) · ouvrir de nouveaux marchés (H) |
| 3 | Avant un rendez-vous, tu prépares d'abord… | ta stratégie de négociation et ta marge de manœuvre (N) · les questions de découverte et la proposition (S) · l'historique chiffré du compte (A) · le contexte du marché et les interlocuteurs à atteindre (H, N) |
| 4 | Dans une équipe commerciale, on peut compter sur toi pour… | trouver une réponse au besoin d'un client (S) · tenir le CRM et les échéances (G) · vérifier les chiffres (A) · apaiser un client mécontent (R) |
| 5 | Face à un prospect, tu fais surtout attention à… | son besoin réel (S) · les conditions de l'accord (N) · la qualité de la relation (R) · le potentiel d'affaires qu'il ouvre (H) |
| 6 | Quand une vente échoue, tu veux comprendre… | si la proposition répondait au besoin (S) · à quel moment la négociation a basculé (N) · ce que disent les chiffres du pipeline (A) · comment mieux cibler les prochains prospects (H, A) |
| 7 | Ton point fort naturel est plutôt… | trouver des solutions (S) · l'organisation (G) · l'analyse (A) · le contact (R) |
| 8 | Dans une entreprise, tu aimerais contribuer à… | concevoir des propositions commerciales (S) · suivre un portefeuille clients (G) · analyser la performance des ventes (A) · fidéliser les clients (R) |
| 9 | Ce qui te motive le plus, c'est… | résoudre le problème d'un client (S) · voir tes dossiers avancer jusqu'à la signature (G) · comprendre ce qui fait vendre (A) · gagner la confiance d'un interlocuteur (R) |
| 10 | Ton axe de progression pourrait être… | structurer ton argumentaire (S, H) · oser davantage (A, G) · mieux lire tes chiffres (R, N) · mieux prioriser tes prospects (H) |
| 11 | Ton entreprise lance une nouvelle offre. Ton premier réflexe… | définir les marges de négociation et les contreparties (N) · repérer les prospects à contacter en premier (H) · poser un plan d'action avec les échéances (G) · identifier les clients actuels à informer personnellement (R) |
| 12 | Dans un brief commercial, tu lis d'abord… | les conditions de prix et de remise (N) · les délais et le portefeuille attribué (G) · les objectifs chiffrés (A) · les nouveaux segments à conquérir (H) |
| 13 | Un client annonce qu'un concurrent est moins cher. Tu… | l'écoutes pour comprendre ce qui le préoccupe vraiment (R) · défends la valeur et ne concèdes qu'avec une contrepartie (N) · organises la réponse avec ton manager et fixes un suivi (G) · te renseignes sur l'offre concurrente et le marché (H) |
| 14 | Ton rituel de travail préféré… | chercher de nouveaux prospects (H) · mettre à jour ton suivi de portefeuille (G) · appeler des clients pour prendre de leurs nouvelles (R) · préparer tes réponses aux objections (N) |
| 15 | Ce qu'on retient de toi après une mission… | tu as tenu ta position sans casser la relation (N) · tu as suivi chaque dossier jusqu'au bout (G) · tu as trouvé une opportunité ou une solution inattendue (S, H) · les clients ont eu envie de revenir (R) |

### Fiches profils

| Profil | Traduction | 3 forces | Vigilance | Phrase à retravailler | Question |
|---|---|---|---|---|---|
| Conseiller solutions | tu sembles à l'aise pour comprendre un besoin et construire une réponse adaptée. | découverte, sens de la solution, pédagogie | ne pas rester dans le conseil : il faut aussi conclure et protéger la marge. | Je peux aider à construire une proposition adaptée au besoin d'un client et à son budget. | Quel besoin as-tu déjà fait préciser à un client, et qu'as-tu proposé ? |
| Négociateur | tu sembles à l'aise pour argumenter, traiter les objections et chercher un accord. | argumentation, sang-froid, sens de la contrepartie | ne pas chercher à gagner à tout prix : la relation et la marge comptent. | Je peux défendre une offre en demandant une contrepartie à chaque concession. | Quelle objection as-tu déjà traitée, et comment ? |
| Analyste commercial | tu sembles à l'aise pour lire des KPI et comprendre ce qui fait avancer les ventes. | lecture des chiffres, rigueur, priorisation | ne pas t'arrêter aux chiffres : il faut aller au contact et décider. | Je peux suivre un pipeline et proposer des priorités à partir du taux de transformation. | Quel indicateur regarderais-tu en premier pour juger un portefeuille, et pourquoi ? |
| Gestionnaire de comptes | tu sembles à l'aise pour suivre un portefeuille, planifier et tenir les engagements. | organisation, suivi, fiabilité | ne pas te limiter au suivi : il faut aussi développer le compte et oser proposer. | Je peux suivre un portefeuille clients en respectant un plan de relance. | Quel suivi as-tu déjà tenu dans la durée, et avec quel résultat ? |
| Chasseur d'affaires | tu sembles à l'aise pour aller chercher des opportunités et provoquer le contact. | audace, curiosité marché, persévérance | ne pas multiplier les contacts sans qualifier ni suivre. | Je peux identifier des prospects, les contacter et obtenir des premiers rendez-vous. | Quand as-tu abordé quelqu'un qui ne t'attendait pas, et qu'as-tu obtenu ? |
| Ambassadeur de la relation client | tu sembles à l'aise pour créer la confiance, écouter et entretenir le lien. | écoute, empathie, sens du service | ne pas confondre bonne relation et résultat : le lien doit servir un objectif commercial. | Je peux contribuer à fidéliser des clients en écoutant leurs retours et en y donnant suite. | Quelle situation tendue avec un client as-tu contribué à désamorcer ? |

### Étape 3 — phrases vagues

Je suis à l'aise avec les clients · Je suis un bon négociateur · Je suis organisé · Je suis persévérant · Je suis dynamique · Je sais convaincre · J'ai déjà vendu · Je suis fait pour le commerce · Je peux vendre n'importe quoi · Je suis meilleur que les autres vendeurs.

Exemples affichés (2, comme la source) :
- « Je suis à l'aise avec les clients » : « Je peux accueillir un client, questionner son besoin et lui proposer une réponse adaptée pour faciliter sa décision. »
- « J'ai déjà vendu » : « En alternance, j'ai relancé 40 clients inactifs en 2 mois ; 9 ont recommandé, soit 6 200 € de CA récupéré. » (exemple fictif)

### Pitch, pairs, axes, fiche

- Amorces : Je suis étudiant en B3, spécialité commerce et négociation · Mon profil commercial est plutôt… · Je peux apporter… · Je souhaite progresser sur… · Je recherche une alternance où je pourrai…
- Interlocuteur annoncé dans la consigne : un recruteur ou un manager des ventes.
- Boutons du coach : inchangés.
- Cartes : Clair · Crédible (tu ne te survends pas) · Métier (on comprend ton lien avec le commerce) · À préciser (il manque un exemple, un client cible, un résultat ou une compétence) · Trop vague · Trop long. Même mécanique que la source ; les critères « adaptation à l'interlocuteur » et « anticipation d'une objection » demanderaient de nouvelles cartes (voir décision 4).
- 20 axes : prospection, prise de rendez-vous, découverte du besoin, écoute active, argumentation, traitement des objections, négociation, défense du prix, closing, relance, suivi client, fidélisation, gestion de portefeuille, utilisation d'un CRM, analyse des KPI, calcul de marge, organisation, prise de parole, posture professionnelle, coordination avec une équipe.
- Fiche « Ma signature commerciale » : Mon profil commercial dominant · Mes 3 forces professionnelles · Ce que je peux apporter à une équipe commerciale · Mon pitch professionnel en 45 secondes · Mon axe de progression cette année · Le feedback que je retiens.
- Message de fin : rappel d'évaluation modifié à la demande de Stéphanie (50 % note d'évaluation de groupe, 50 % note d'évaluation individuelle).

### Micro-textes

| Moment | Texte |
|---|---|
| Promesse | Clarifie ton profil commercial et construis un pitch crédible |
| Lancement | Mission lancée. Ton objectif : clarifier ta signature commerciale. |
| Après le profil | Un bon profil commercial ne dit pas seulement « j'aime le contact ». Il sait expliquer ce qu'il peut apporter. |
| Après les forces | Se positionner, ce n'est pas se survendre. C'est être clair, crédible et concret. |
| Transversal | Dans le commerce, une qualité se prouve par une action, un client et un résultat. |
| Pitch trop court | Un peu court : ajoute une contribution concrète, un client cible ou un résultat. |

### Coach IA et repli

- Verdicts, ordre de priorité, formats, longueurs et limite de 5 appels : identiques.
- Le coach demande une preuve (situation, action, résultat) et n'écrit jamais à la place de l'étudiant.
- Survente : « le meilleur vendeur », « vendre n'importe quoi », « tout vendre », « n'importe quel client », « jamais perdu une vente », « 100 % de réussite », plus les superlatifs de la source.
- Vocabulaire proscrit dans les réponses du coach (liste courte, pour éviter les faux rejets) : community, créateur de contenu, storytelling, ligne éditoriale, e-réputation, audience, SEO.

## 3. Plan technique

Fichiers créés :
- `src/lib/content/univers3-negociation-m1.ts`
- `src/components/univers3/Mission1SignatureCommerciale.tsx`
- `src/app/api/mission/coach-negociation/` (`route.ts`, `prompt.ts`, `garde-fous.ts`)

Fichiers partagés modifiés (2) :
- `src/lib/content/univers3.ts` : titre et thématique de `negociation.missions[0]` uniquement.
- `src/components/univers3/MissionShell.tsx` : composant de la ligne `negociation[1]` uniquement.

Clé de stockage : `b3-negociation-m1-signature:<slug>`. Aucune modification Supabase, aucune nouvelle variable d'environnement.

Branche : `feat/b3-nego-m1-signature-commerciale` (nom du CLAUDE.md, retenu à la place de celui de la fiche).

Vérifications : section 11.1 du CLAUDE.md.

## 4. Décisions à valider

1. Les 6 profils (en particulier l'ajout du « conseiller solutions » à côté de « l'ambassadeur de la relation client »).
2. Coach : route dédiée (recommandé).
3. Composant : copie plutôt que paramétrage (recommandé, la source n'est pas touchée).
4. Cartes de feedback : garder les 6 cartes transposées (recommandé) ou en remplacer pour ajouter « adaptation à l'interlocuteur » et « objection anticipée ».
5. ILO C13 + C7.
6. Finance et groupes non reconnus recevront aussi la nouvelle M1.
7. Fichiers non commités de « Sales Under Pressure » dans le dépôt : voir ci-dessous.

Le dépôt contient des fichiers SUP non commités (`src/lib/jeux/sales-under-pressure/`, `univers3-negociation-m2.ts`, `docs/b3-negociation-m2-sales-under-pressure.md`) ainsi que des changements dans `package.json` et `tsconfig.json`. Recommandé : créer la branche en les laissant en place, et n'ajouter aux commits que les fichiers de la M1, nommés un par un.
