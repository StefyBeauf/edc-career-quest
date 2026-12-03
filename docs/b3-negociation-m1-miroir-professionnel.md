# B3 Négociation — M1 : « Le miroir professionnel » (plan à valider)

Rédigé le 2026-12-03. Aucun code modifié.

## 1. Constat sur le code

- La M1 « Trouver sa signature commerciale » comporte un accueil puis 6 étapes (quiz, profil, apport, pitch, pairs, fiche).
- Son livrable est la fiche « Ma signature commerciale ». Le livrable « Mon positionnement professionnel » en 4 parties, cité par la fiche mission, n'a pas été trouvé dans `src/`.
- Sauvegarde : `sessionStorage`, clé `b3-negociation-m1-signature:<slug>`.
- La M1 et la nouvelle entrée de menu ne sont pas commitées (branche `feat/b3-nego-m1-signature-commerciale`).
- Des fichiers de la M2 « Sales Under Pressure » ne sont pas commités non plus : `src/lib/jeux/`, `univers3-negociation-m2.ts`, sa spécification, les scripts de `package.json`, une ligne de `tsconfig.json`.

## 2. Fichiers prévus

| Fichier | Action | Rôle |
|---|---|---|
| `src/lib/content/univers3-negociation-m1-miroir.ts` | créé | 50 questions, quotas, relances, textes d'écrans, mot pour mot |
| `src/lib/jeux/miroir-professionnel/tirage.ts` | créé | tirage et relances |
| `src/lib/jeux/miroir-professionnel/tirage.test.ts` | créé | 1 000 tirages |
| `src/components/univers3/MiroirProfessionnel.tsx` | créé | introduction, 20 questions, clôture, chronomètre, sauvegarde |
| `src/components/univers3/Mission1SignatureCommerciale.tsx` | modifié | branchement seul |

Le dossier `src/lib/jeux/` est déjà pris en compte par `npm test`, mais ce réglage vient du travail M2 non commité.

## 3. Points à valider

| Sujet | Proposition | Autres options |
|---|---|---|
| Emplacement | Juste avant l'étape 6 (fiche finale) | En ouverture de la M1 ; activité autonome |
| Livrable après la clôture | La fiche « Ma signature commerciale » existante | Créer « Mon positionnement professionnel » en 4 parties |
| Sauvegarde | `sessionStorage` (fermer l'onglet relance un parcours) | `localStorage` avec purge |
| Déblocage intervenante | Code saisi sur l'appareil, vérifié côté navigateur (contournable par un étudiant technique) | Code vérifié par le serveur (nouvelle variable) ; bouton par groupe dans l'admin (nouvelle colonne, agit sur tout le groupe) |
| Ordre des questions | Blocs de catégories 1 à 6 | Mélange complet, Q50 en dernier |
| Durée | La M1 s'allonge d'au moins 45 min : déroulé de séance à vérifier | — |

Le code de déblocage ne doit être ni un mot de passe réel ni celui de l'admin.

## 4. Sécurisation du dépôt avant de coder

1. Commiter le socle M1 seul sur sa branche, sans les fichiers M2.
2. Créer `feat/b3-nego-m1-miroir-professionnel` à partir de cette branche.
3. Les fichiers M2 restent non commités et intacts.
