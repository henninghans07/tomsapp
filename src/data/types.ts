export type Platform = 'mobile' | 'pc' | 'playstation' | 'xbox' | 'switch' | 'other'

export interface Counter {
  /** name of the card/unit/item that counters the opponent card */
  name: string
  /** why this works / how to execute it */
  note: string
  /** 1 = hard counter, 2 = decent option, 3 = situational */
  strength: 1 | 2 | 3
}

export interface Card {
  id: string
  gameId: string
  name: string
  /** short description of what the opponent card/move does */
  description: string
  category?: string
  counters: Counter[]
  custom?: boolean
}

export interface Game {
  id: string
  name: string
  platform: Platform
  description: string
  color: string
  custom?: boolean
}

export const PLATFORM_LABELS: Record<Platform, string> = {
  mobile: 'Handyspiel',
  pc: 'PC-Spiel',
  playstation: 'PlayStation',
  xbox: 'Xbox',
  switch: 'Nintendo Switch',
  other: 'Sonstiges',
}
