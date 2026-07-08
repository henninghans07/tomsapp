import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCards } from '../lib/data'
import { useGames } from '../lib/data'
import { PLATFORM_LABELS, type Platform } from '../data/types'
import { BUILTIN_CARDS } from '../data/cards'

const PLATFORMS = Object.keys(PLATFORM_LABELS) as Platform[]
const PALETTE = ['#f2b90c', '#e63946', '#2a9d8f', '#457b9d', '#7b2cbf', '#ff6b6b']

function GameCardCount({ gameId }: { gameId: string }) {
  const { cards } = useCards(gameId)
  return (
    <span className="text-sm text-neutral-500">
      {cards.length} {cards.length === 1 ? 'Eintrag' : 'Einträge'}
    </span>
  )
}

export default function GamesPage() {
  const { games, addGame } = useGames()
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [platform, setPlatform] = useState<Platform>('other')
  const [description, setDescription] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    const id = `custom-${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`
    addGame({
      id,
      name: name.trim(),
      platform,
      description: description.trim() || 'Eigenes Spiel',
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      custom: true,
    })
    setName('')
    setDescription('')
    setPlatform('other')
    setShowForm(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Wähle ein Spiel</h1>
        <p className="mt-1 text-neutral-500">
          Karten-Konter, Attack-Antworten oder beliebige "Wenn Gegner X macht, mach Y"-Situationen –
          für Handyspiele, PC, PlayStation und mehr. Du kannst auch eigene Spiele anlegen.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {games.map((game) => (
          <Link
            key={game.id}
            to={`/games/${game.id}`}
            className="group rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex items-start justify-between">
              <div>
                <span
                  className="mb-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium text-white"
                  style={{ backgroundColor: game.color }}
                >
                  {PLATFORM_LABELS[game.platform]}
                </span>
                <h2 className="text-lg font-semibold group-hover:underline">{game.name}</h2>
              </div>
            </div>
            <p className="mt-1 text-sm text-neutral-500">{game.description}</p>
            <div className="mt-3">
              <GameCardCount gameId={game.id} />
            </div>
          </Link>
        ))}
      </div>

      <div className="rounded-xl border border-dashed border-neutral-300 p-5 dark:border-neutral-700">
        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            + Eigenes Spiel hinzufügen
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <h3 className="font-semibold">Neues Spiel</h3>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="z.B. Fortnite, FIFA, Valorant ..."
              className="w-full rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
            />
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value as Platform)}
              className="w-full rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
            >
              {PLATFORMS.map((p) => (
                <option key={p} value={p}>
                  {PLATFORM_LABELS[p]}
                </option>
              ))}
            </select>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Kurze Beschreibung (optional)"
              className="w-full rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-sm dark:border-neutral-700"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
              >
                Speichern
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg px-4 py-2 text-sm text-neutral-500 hover:underline"
              >
                Abbrechen
              </button>
            </div>
          </form>
        )}
      </div>

      <p className="text-xs text-neutral-400">
        Enthält {BUILTIN_CARDS.length} vorbereitete Beispiel-Karten/Situationen zum Start.
      </p>
    </div>
  )
}
