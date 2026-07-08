import { useCallback, useEffect, useState } from 'react'

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJSON<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}

/** Reactive array stored in localStorage, shared across components via a storage event. */
export function useStoredList<T>(key: string) {
  const [items, setItems] = useState<T[]>(() => readJSON<T[]>(key, []))

  useEffect(() => {
    const onCustomEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ key: string }>).detail
      if (detail?.key === key) setItems(readJSON<T[]>(key, []))
    }
    window.addEventListener('storedlist-change', onCustomEvent)
    return () => window.removeEventListener('storedlist-change', onCustomEvent)
  }, [key])

  const add = useCallback(
    (item: T) => {
      const next = [...readJSON<T[]>(key, []), item]
      writeJSON(key, next)
      setItems(next)
      window.dispatchEvent(new CustomEvent('storedlist-change', { detail: { key } }))
    },
    [key],
  )

  const remove = useCallback(
    (predicate: (item: T) => boolean) => {
      const next = readJSON<T[]>(key, []).filter((i) => !predicate(i))
      writeJSON(key, next)
      setItems(next)
      window.dispatchEvent(new CustomEvent('storedlist-change', { detail: { key } }))
    },
    [key],
  )

  return { items, add, remove }
}

// ---------------------------------------------------------------------------
// Quiz progress tracking
// ---------------------------------------------------------------------------

export interface CardStats {
  seen: number
  correct: number
  wrong: number
  lastAnsweredAt: number
}

export type ProgressMap = Record<string, CardStats>

const PROGRESS_KEY = 'gcl.progress'

export function getProgress(): ProgressMap {
  return readJSON<ProgressMap>(PROGRESS_KEY, {})
}

export function recordAnswer(cardId: string, wasCorrect: boolean) {
  const progress = getProgress()
  const prev = progress[cardId] ?? { seen: 0, correct: 0, wrong: 0, lastAnsweredAt: 0 }
  progress[cardId] = {
    seen: prev.seen + 1,
    correct: prev.correct + (wasCorrect ? 1 : 0),
    wrong: prev.wrong + (wasCorrect ? 0 : 1),
    lastAnsweredAt: Date.now(),
  }
  writeJSON(PROGRESS_KEY, progress)
  window.dispatchEvent(new CustomEvent('storedlist-change', { detail: { key: PROGRESS_KEY } }))
  return progress[cardId]
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressMap>(() => getProgress())

  useEffect(() => {
    const onCustomEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ key: string }>).detail
      if (detail?.key === PROGRESS_KEY) setProgress(getProgress())
    }
    window.addEventListener('storedlist-change', onCustomEvent)
    return () => window.removeEventListener('storedlist-change', onCustomEvent)
  }, [])

  return progress
}

/** Weight for weighted-random card selection in the quiz: unseen and often-wrong cards come up more. */
export function weightForCard(stats: CardStats | undefined): number {
  if (!stats || stats.seen === 0) return 3
  const wrongRate = stats.wrong / stats.seen
  return 1 + wrongRate * 4
}
