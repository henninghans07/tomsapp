import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCards, useGame } from '../lib/data'
import type { Counter } from '../data/types'

const STRENGTH_LABEL: Record<Counter['strength'], string> = {
  1: 'Harter Konter',
  2: 'Gute Option',
  3: 'Situativ',
}

const STRENGTH_COLOR: Record<Counter['strength'], string> = {
  1: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  2: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  3: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
}

function emptyCounter(): Counter {
  return { name: '', note: '', strength: 2 }
}

function AddCardForm({ gameId, onDone }: { gameId: string; onDone: () => void }) {
  const { addCard } = useCards(gameId)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [counters, setCounters] = useState<Counter[]>([emptyCounter()])

  function updateCounter(idx: number, patch: Partial<Counter>) {
    setCounters((cs) => cs.map((c, i) => (i === idx ? { ...c, ...patch } : c)))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const cleanCounters = counters
      .map((c) => ({ ...c, name: c.name.trim(), note: c.note.trim() }))
      .filter((c) => c.name.length > 0)
    if (!name.trim() || cleanCounters.length === 0) return
    addCard({
      id: `custom-${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`,
      gameId,
      name: name.trim(),
      description: description.trim() || '—',
      category: category.trim() || undefined,
      counters: cleanCounters,
      custom: true,
    })
    onDone()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
      <h3 className="font-semibold">Neue Karte / Situation</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name (z.B. 'Hog Rider' oder 'Gegner spielt Fireball')"
          className="rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
        />
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Kategorie (optional)"
          className="rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
        />
      </div>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Beschreibung: was macht diese Karte/dieser Zug?"
        rows={2}
        className="w-full rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
      />

      <div className="space-y-2">
        <p className="text-sm font-medium">Konter (deine Antworten darauf)</p>
        {counters.map((c, idx) => (
          <div key={idx} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto_auto]">
            <input
              value={c.name}
              onChange={(e) => updateCounter(idx, { name: e.target.value })}
              placeholder="Karte/Aktion, die kontert"
              className="rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
            />
            <input
              value={c.note}
              onChange={(e) => updateCounter(idx, { note: e.target.value })}
              placeholder="Warum / wie (optional)"
              className="rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
            />
            <select
              value={c.strength}
              onChange={(e) => updateCounter(idx, { strength: Number(e.target.value) as Counter['strength'] })}
              className="rounded-lg border border-neutral-300 bg-transparent px-2 py-2 text-sm dark:border-neutral-700"
            >
              <option value={1}>Harter Konter</option>
              <option value={2}>Gute Option</option>
              <option value={3}>Situativ</option>
            </select>
            <button
              type="button"
              onClick={() => setCounters((cs) => cs.filter((_, i) => i !== idx))}
              disabled={counters.length === 1}
              className="rounded-lg px-2 text-sm text-neutral-400 hover:text-red-500 disabled:opacity-30"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setCounters((cs) => [...cs, emptyCounter()])}
          className="text-sm text-indigo-600 hover:underline dark:text-indigo-400"
        >
          + weiterer Konter
        </button>
      </div>

      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500">
          Speichern
        </button>
        <button type="button" onClick={onDone} className="rounded-lg px-4 py-2 text-sm text-neutral-500 hover:underline">
          Abbrechen
        </button>
      </div>
    </form>
  )
}

function CardRow({ card, onDelete }: { card: ReturnType<typeof useCards>['cards'][number]; onDelete?: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
      >
        <div>
          <div className="flex items-center gap-2">
            <span className="font-medium">{card.name}</span>
            {card.category && (
              <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-500 dark:bg-neutral-800">
                {card.category}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-neutral-500">{card.description}</p>
        </div>
        <span className="shrink-0 text-neutral-400">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="space-y-2 border-t border-neutral-200 px-4 py-3 dark:border-neutral-800">
          <p className="text-sm font-medium text-neutral-500">Konter:</p>
          <ul className="space-y-2">
            {card.counters.map((c, i) => (
              <li key={i} className="flex flex-wrap items-center gap-2 text-sm">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STRENGTH_COLOR[c.strength]}`}>
                  {STRENGTH_LABEL[c.strength]}
                </span>
                <span className="font-medium">{c.name}</span>
                {c.note && <span className="text-neutral-500">– {c.note}</span>}
              </li>
            ))}
          </ul>
          {card.custom && onDelete && (
            <button onClick={onDelete} className="text-xs text-red-500 hover:underline">
              Karte löschen
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default function GamePage() {
  const { gameId } = useParams()
  const game = useGame(gameId)
  const { cards, removeCard } = useCards(gameId)
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)

  const filtered = cards.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase()),
  )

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

  return (
    <div className="space-y-6">
      <div>
        <Link to="/" className="text-sm text-neutral-500 hover:underline">
          ← Alle Spiele
        </Link>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">{game.name}</h1>
          <Link
            to={`/games/${game.id}/quiz`}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
          >
            🧠 Übungsmodus starten
          </Link>
        </div>
        <p className="mt-1 text-neutral-500">{game.description}</p>
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Karte oder Situation suchen ..."
        className="w-full rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
      />

      <div className="space-y-2">
        {filtered.length === 0 && (
          <p className="text-sm text-neutral-500">Keine Einträge gefunden.</p>
        )}
        {filtered.map((card) => (
          <CardRow
            key={card.id}
            card={card}
            onDelete={card.custom ? () => removeCard((c) => c.id === card.id) : undefined}
          />
        ))}
      </div>

      {!showForm ? (
        <button onClick={() => setShowForm(true)} className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400">
          + Eigene Karte / Situation hinzufügen
        </button>
      ) : (
        <AddCardForm gameId={game.id} onDone={() => setShowForm(false)} />
      )}
    </div>
  )
}
