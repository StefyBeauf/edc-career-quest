'use client'

import { useEffect, useState } from 'react'
import {
  CLOTURE, INTRODUCTION, LIBELLES_CATEGORIES, QUESTIONS_MIROIR, QUOTAS, RELANCES,
} from '@/lib/content/univers3-negociation-m1-miroir'
import { tirerParcours, type EtapeMiroir } from '@/lib/jeux/miroir-professionnel/tirage'

const DUREE_MINIMALE_MS = 135_000
// Pas un secret : simple geste d'aménagement, vérifié dans le navigateur (limite assumée au plan).
const CODE_INTERVENANTE = 'MIROIR50'

// Aucune réponse n'est saisie : seul l'état technique du parcours est conservé.
interface Etat {
  parcours: EtapeMiroir[]
  index: number // = parcours.length : écran de clôture
  debut: number // horodatage d'affichage de la question en cours
  debloque: boolean
}

function lireEtat(cle: string): Etat | null {
  try {
    const e = JSON.parse(window.sessionStorage.getItem(cle) ?? 'null') as Etat | null
    const valide = e && e.parcours?.length === 20 && Number.isInteger(e.index) && e.index >= 0 && e.index <= 20
      && typeof e.debut === 'number' && e.parcours.every(p => QUESTIONS_MIROIR.some(q => q.id === p.id) && p.relance in RELANCES)
    return valide ? e : null
  } catch {
    return null
  }
}

// Écriture immédiate : un rafraîchissement ne doit ni retirer les questions ni remettre le temps à zéro.
function ecrireEtat(cle: string, etat: Etat | null) {
  try {
    if (etat) window.sessionStorage.setItem(cle, JSON.stringify(etat))
    else window.sessionStorage.removeItem(cle)
  } catch {
    // stockage indisponible : le parcours continue sans reprise
  }
}

function format(secondes: number) {
  return `${Math.floor(secondes / 60)}:${String(secondes % 60).padStart(2, '0')}`
}

const STYLE_CARTE = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.2)' }
const DISCRET = 'rgba(200,220,255,0.6)'
const CLASSE_BOUTON = 'w-full py-3.5 rounded-xl font-black uppercase tracking-wider text-sm transition-all motion-reduce:transition-none disabled:opacity-40'
const STYLE_BOUTON = { background: 'linear-gradient(135deg, #c9a84c, #e8d080)', color: '#050a1a' }

function Texte({ blocs }: { blocs: string[][] }) {
  return (
    <div className="rounded-2xl p-5 space-y-3" style={STYLE_CARTE}>
      {blocs.map((lignes, i) => (
        <p key={i} className="text-sm text-white leading-relaxed whitespace-pre-line">{lignes.join('\n')}</p>
      ))}
    </div>
  )
}

export default function MiroirProfessionnel({ slug, onTermine }: { slug: string; onTermine: () => void }) {
  const cle = `b3-negociation-m1-miroir:${slug}`
  // Rendu uniquement côté client (la mission parente attend son montage avant d'afficher quoi que ce soit).
  const [etat, setEtat] = useState<Etat | null>(() => lireEtat(cle))
  const [maintenant, setMaintenant] = useState(() => Date.now())
  const [clics, setClics] = useState(0)
  const [code, setCode] = useState('')
  const [intervenante, setIntervenante] = useState(false)

  // L'intervalle ne sert qu'à rafraîchir l'affichage : le temps vient toujours des horodatages.
  useEffect(() => {
    const actualiser = () => setMaintenant(Date.now())
    const t = setInterval(actualiser, 500)
    document.addEventListener('visibilitychange', actualiser)
    return () => {
      clearInterval(t)
      document.removeEventListener('visibilitychange', actualiser)
    }
  }, [])

  const enregistrer = (suivant: Etat | null) => {
    ecrireEtat(cle, suivant)
    setEtat(suivant)
    setMaintenant(Date.now())
  }

  const commencer = () => {
    if (etat) return
    enregistrer({ parcours: tirerParcours(QUESTIONS_MIROIR, QUOTAS, RELANCES.length), index: 0, debut: Date.now(), debloque: false })
    window.scrollTo({ top: 0 })
  }

  if (!etat) {
    const [[titre, accroche], ...consigne] = INTRODUCTION.blocs
    return (
      <div className="space-y-4">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-black tracking-wide" style={{ color: '#c9a84c' }}>{titre}</h3>
          <p className="text-sm font-bold text-white">{accroche}</p>
        </div>
        <Texte blocs={consigne} />
        <button className={CLASSE_BOUTON} style={STYLE_BOUTON} onClick={commencer}>{INTRODUCTION.bouton}</button>
      </div>
    )
  }

  const total = etat.parcours.length
  const termine = etat.index >= total
  const ecoule = Math.max(0, maintenant - etat.debut)
  const restant = etat.debloque ? 0 : Math.max(0, Math.ceil((DUREE_MINIMALE_MS - ecoule) / 1000))

  // Le délai est revérifié ici, pas seulement par l'état du bouton. La question suivante repart
  // d'un nouvel horodatage : un double clic ne peut pas en faire sauter deux.
  const suivante = () => {
    const actuel = lireEtat(cle) ?? etat
    if (actuel.index !== etat.index) return
    if (!actuel.debloque && Date.now() - actuel.debut < DUREE_MINIMALE_MS) return
    enregistrer({ ...actuel, index: actuel.index + 1, debut: Date.now(), debloque: false })
    window.scrollTo({ top: 0 })
  }

  const ouvrirIntervenante = () => {
    if (clics + 1 >= 5) {
      setIntervenante(true)
      setClics(0)
    } else setClics(clics + 1)
  }
  const fermerIntervenante = () => {
    setIntervenante(false)
    setCode('')
  }
  const codeValide = code.trim().toUpperCase() === CODE_INTERVENANTE

  // Accès discret : 5 appuis sur le compteur de questions (ou le titre de clôture).
  const panneau = intervenante && (
    <div className="rounded-2xl p-4 space-y-3" style={STYLE_CARTE}>
      <label className="block text-xs font-bold" style={{ color: DISCRET }}>
        Code intervenante
        <input type="password" value={code} onChange={e => setCode(e.target.value)} autoComplete="off" className="mt-1 w-full rounded-lg px-3 py-2 text-sm text-white" style={STYLE_CARTE} />
      </label>
      {codeValide && !termine && (
        <button className={CLASSE_BOUTON} style={STYLE_BOUTON} onClick={() => { enregistrer({ ...etat, debloque: true }); fermerIntervenante() }}>
          Débloquer cette question
        </button>
      )}
      {codeValide && (
        <button className={CLASSE_BOUTON} style={STYLE_BOUTON} onClick={() => { if (window.confirm('Effacer ce parcours et revenir à l’introduction ?')) { enregistrer(null); fermerIntervenante() } }}>
          Réinitialiser le parcours
        </button>
      )}
      <button className="text-xs underline" style={{ color: DISCRET }} onClick={fermerIntervenante}>Fermer</button>
    </div>
  )

  if (termine) {
    const [[titre], ...suite] = CLOTURE.blocs
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-black text-center leading-snug" style={{ color: '#c9a84c' }} onClick={ouvrirIntervenante}>{titre}</h3>
        <Texte blocs={suite} />
        <button className={CLASSE_BOUTON} style={STYLE_BOUTON} onClick={onTermine}>{CLOTURE.bouton}</button>
        {panneau}
      </div>
    )
  }

  const etape = etat.parcours[etat.index]
  const question = QUESTIONS_MIROIR.find(q => q.id === etape.id)!

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <p className="text-xs font-black uppercase tracking-widest" style={{ color: 'rgba(201,168,76,0.8)' }}>{LIBELLES_CATEGORIES[question.categorie]}</p>
        <p className="text-xs font-bold select-none" style={{ color: DISCRET, fontFamily: 'monospace' }} onClick={ouvrirIntervenante}>
          Question {etat.index + 1}/{total}
        </p>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }} role="progressbar" aria-label="Progression" aria-valuemin={0} aria-valuemax={total} aria-valuenow={etat.index + 1}>
          <div className="h-full transition-all duration-700 motion-reduce:transition-none" style={{ width: `${((etat.index + 1) / total) * 100}%`, background: 'linear-gradient(90deg, #c9a84c, #e8d080)' }} />
        </div>
      </div>

      <div className="rounded-2xl p-6 space-y-5 text-center" style={STYLE_CARTE} aria-live="polite">
        <p className="text-xl sm:text-2xl font-bold text-white leading-snug">{question.texte}</p>
        <p className="text-sm italic" style={{ color: DISCRET }}>{RELANCES[etape.relance]}</p>
      </div>

      <div className="flex flex-wrap justify-between gap-2 text-xs" style={{ color: DISCRET }}>
        <p>Temps de réflexion conseillé : 2 min 15</p>
        <p style={{ fontFamily: 'monospace' }}>Temps passé : {format(Math.floor(ecoule / 1000))}</p>
      </div>

      <button key={etat.index} className={CLASSE_BOUTON} style={STYLE_BOUTON} disabled={restant > 0} onClick={suivante}>Question suivante</button>
      {restant > 0 && <p className="text-xs text-center" style={{ color: DISCRET }}>Disponible dans {format(restant)}</p>}
      {panneau}
    </div>
  )
}
