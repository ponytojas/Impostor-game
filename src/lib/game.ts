export const IMPOSTOR = "Impostor"
export const MIN_PLAYERS = 3
export const REVEAL_MS = 5000
export const MAX_NAME_LENGTH = 24

export type Player = {
  name: string
  role: string // La palabra o IMPOSTOR
}

// Fisher-Yates: barajado uniforme, a diferencia de sort(() => Math.random() - 0.5)
export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

export function dealRound(names: readonly string[], words: readonly string[]): Player[] {
  const word = pickRandom(words)
  const shuffled = shuffle(names)
  const impostorIndex = Math.floor(Math.random() * shuffled.length)
  return shuffled.map((name, index) => ({
    name,
    role: index === impostorIndex ? IMPOSTOR : word,
  }))
}

// Elige quién empieza, evitando repetir al anterior cuando hay alternativa
export function pickFirstPlayer(names: readonly string[], current?: string): string {
  if (names.length === 0) return ""
  const options = names.length > 1 && current ? names.filter((name) => name !== current) : names
  return pickRandom(options)
}
