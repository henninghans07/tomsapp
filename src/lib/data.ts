import { useMemo } from 'react'
import { BUILTIN_GAMES } from '../data/games'
import { BUILTIN_CARDS } from '../data/cards'
import type { Card, Game } from '../data/types'
import { useStoredList } from './storage'

const CUSTOM_GAMES_KEY = 'gcl.customGames'
const CUSTOM_CARDS_KEY = 'gcl.customCards'

export function useGames() {
  const { items: customGames, add, remove } = useStoredList<Game>(CUSTOM_GAMES_KEY)
  const games = useMemo(() => [...BUILTIN_GAMES, ...customGames], [customGames])
  return { games, addGame: add, removeGame: remove }
}

export function useGame(gameId: string | undefined) {
  const { games } = useGames()
  return games.find((g) => g.id === gameId)
}

export function useCards(gameId: string | undefined) {
  const { items: customCards, add, remove } = useStoredList<Card>(CUSTOM_CARDS_KEY)
  const cards = useMemo(
    () => [...BUILTIN_CARDS, ...customCards].filter((c) => c.gameId === gameId),
    [customCards, gameId],
  )
  return { cards, addCard: add, removeCard: remove }
}
