import type { Categorie, QuestionMiroir } from '../../content/univers3-negociation-m1-miroir'

export interface EtapeMiroir { id: number; relance: number }

const QUESTION_FINALE = 50

// Fisher-Yates : mélange sans remise, Math.random() uniquement.
function melanger<T>(liste: T[]): T[] {
  const copie = [...liste]
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copie[i], copie[j]] = [copie[j], copie[i]]
  }
  return copie
}

// Blocs de catégories 1 → 6, ordre aléatoire dans chaque bloc, Q50 toujours en dernier.
export function tirerParcours(
  banque: QuestionMiroir[],
  quotas: Record<Categorie, number>,
  nbRelances: number,
): EtapeMiroir[] {
  const categories: Categorie[] = [1, 2, 3, 4, 5, 6]
  const ids = categories.flatMap(c => {
    const candidates = banque.filter(q => q.categorie === c && q.id !== QUESTION_FINALE).map(q => q.id)
    return melanger(candidates).slice(0, c === 6 ? quotas[c] - 1 : quotas[c])
  })
  ids.push(QUESTION_FINALE)

  let precedente = -1
  return ids.map(id => {
    // Jamais la même relance deux fois de suite.
    const libres = Array.from({ length: nbRelances }, (_, i) => i).filter(i => i !== precedente)
    precedente = libres[Math.floor(Math.random() * libres.length)]
    return { id, relance: precedente }
  })
}
