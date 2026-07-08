import type { Game } from './types'

export const BUILTIN_GAMES: Game[] = [
  {
    id: 'clash-royale',
    name: 'Clash Royale',
    platform: 'mobile',
    description: 'Lerne, welche Karte du gegen die Karte deines Gegners setzen solltest.',
    color: '#f2b90c',
  },
  {
    id: 'street-fighter-6',
    name: 'Street Fighter 6',
    platform: 'playstation',
    description: 'Welche Antwort passt auf welchen Angriff/welches Setup des Gegners.',
    color: '#e63946',
  },
]
