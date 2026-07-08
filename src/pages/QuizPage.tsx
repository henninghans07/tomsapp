import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCards, useGame } from '../lib/data'
import { recordAnswer, useProgress, weightForCard } from '../lib/storage'
import type { Card } from '../data/types'

function pickWeightedCard(cards: Card[], progress: ReturnType<typeof useProgress>, excludeId?: string): Card | null {
  const pool = cards.filter((c) => c.id !== excludeId)
  const source = pool.length > 0 ? pool : cards
  if (source.length === 0) return null
  const weights = source.map((c) => weightForCard(progress[c.id]))
  const total = weights.reduce((a, b) => a + b, 0)
  let r = Math.random() * total
  for (let i = 0; i < source.length; i++) {
    r -= weights[i]
    if (r <= 0) return source[i]
  }
  return source[source.length - 1]
}

function buildQuestion(card: Card, allCards: Card[]) {
  // prefer the hardest counter (lowest strength number) as the "correct" pick
  const sorted = [...card.counters].sort((a, b) => a.strength - b.strength)
  const correct = sorted[0]

  const ownNames = new Set(card.counters.map((c) => c.name))
  const otherNames = Array.from(
    new Set(
      allCards
        .filter((c) => c.id !== card.id)
        .flatMap((c) => c.counters.map((cc) => cc.name))
        .filter((n) => !ownNames.has(n)),
    ),
  )
  // shuffle
  for (let i = otherNames.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[otherNames[i], otherNames[j]] = [otherNames[j], otherNames[i]]
  }
  const distractors = otherNames.slice(0, 3)
  const options = [correct.name, ...distractors]
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[options[i], options[j]] = [options[j], options[i]]
  }
  return { correct, options }
}

export default function QuizPage() {
  const { gameId } = useParams()
  const game = useGame(gameId)
  const { cards } = useCards(gameId)
  const progress = useProgress()

  const [current, setCurrent] = useState<Card | null>(() => pickWeightedCard(cards, progress))
  const question = useMemo(() => (current ? buildQuestion(current, cards) : null), [current, cards])
  const [selected, setSelected] = useState<string | null>(null)
  const [sessionScore, setSessionScore] = useState({ correct: 0, total: 0 })

  function handleAnswer(option: string) {
    if (!current || !question || selected) return
    const isCorrect = option === question.correct.name
    setSelected(option)
    recordAnswer(current.id, isCorrect)
    setSessionScore((s) => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total + 1 }))
  }

  function next() {
    const nextCard = pickWeightedCard(cards, progress, current?.id)
    setCurrent(nextCard)
    setSelected(null)
  }

  if (!game) {
    return (
      <div>
        <p>Spiel nicht gefunden.</p>
        <Link to="/" className="text-indigo-600 hover:underline dark:text-indigo-400">
          Zurück zur Übersicht
        </Link>
      </div>
    )
  }

  if (cards.length === 0) {
    return (
      <div className="space-y-3">
        <Link to={`/games/${game.id}`} className="text-sm text-neutral-500 hover:underline">
          ← {game.name}
        </Link>
        <p>Für dieses Spiel gibt es noch keine Karten. Füge zuerst welche hinzu.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link to={`/games/${game.id}`} className="text-sm text-neutral-500 hover:underline">
          ← {game.name}
        </Link>
        <span className="text-sm text-neutral-500">
          Punkte: {sessionScore.correct} / {sessionScore.total}
        </span>
      </div>

      {current && question && (
        <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <p className="text-sm font-medium text-neutral-500">Der Gegner setzt:</p>
          <h2 className="mt-1 text-xl font-bold">{current.name}</h2>
          <p className="mt-1 text-neutral-500">{current.description}</p>

          <p className="mt-5 mb-2 text-sm font-medium">Was ist dein bester Konter?</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {question.options.map((option) => {
              const isCorrectOption = option === question.correct.name
              const isSelected = option === selected
              let style = 'border-neutral-300 dark:border-neutral-700 hover:border-indigo-400'
              if (selected) {
                if (isCorrectOption) style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30'
                else if (isSelected) style = 'border-red-500 bg-red-50 dark:bg-red-900/30'
                else style = 'border-neutral-200 opacity-60 dark:border-neutral-800'
              }
              return (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  disabled={!!selected}
                  className={`rounded-lg border px-4 py-3 text-left text-sm font-medium transition ${style}`}
                >
                  {option}
                </button>
              )
            })}
          </div>

          {selected && (
            <div className="mt-4 space-y-3">
              <p className={selected === question.correct.name ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}>
                {selected === question.correct.name
                  ? '✅ Richtig!'
                  : `❌ Nicht ganz — die stärkste Antwort ist "${question.correct.name}".`}
              </p>
              {question.correct.note && (
                <p className="text-sm text-neutral-500">{question.correct.note}</p>
              )}
              {current.counters.length > 1 && (
                <div className="text-sm text-neutral-500">
                  <p className="font-medium">Weitere Optionen:</p>
                  <ul className="mt-1 list-inside list-disc">
                    {current.counters
                      .filter((c) => c.name !== question.correct.name)
                      .map((c) => (
                        <li key={c.name}>
                          {c.name}
                          {c.note ? ` – ${c.note}` : ''}
                        </li>
                      ))}
                  </ul>
                </div>
              )}
              <button
                onClick={next}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
              >
                Nächste Karte →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
