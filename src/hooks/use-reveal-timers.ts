import { useCallback, useEffect, useMemo, useState } from "react"

import { REVEAL_DURATION_SECONDS } from "@/domain/game/constants"
import type { TimerState } from "@/domain/game/types"

const REVEAL_MS = REVEAL_DURATION_SECONDS * 1000
const TICK_MS = 250

// Each revealed card stores the moment it hides again. A single interval runs only while some card is
// revealed, and state updaters stay pure (no timers created inside them), so StrictMode cannot duplicate work.
export function useRevealTimers() {
  const [revealedUntil, setRevealedUntil] = useState<Record<number, number>>({})
  const [now, setNow] = useState(() => Date.now())
  const hasRevealed = Object.keys(revealedUntil).length > 0

  useEffect(() => {
    if (!hasRevealed) return
    const id = setInterval(() => {
      const t = Date.now()
      setNow(t)
      setRevealedUntil((previous) => {
        const next = Object.fromEntries(Object.entries(previous).filter(([, until]) => until > t))
        return Object.keys(next).length === Object.keys(previous).length ? previous : next
      })
    }, TICK_MS)
    return () => clearInterval(id)
  }, [hasRevealed])

  const timers = useMemo<TimerState>(
    () =>
      Object.fromEntries(
        Object.entries(revealedUntil).map(([index, until]) => [
          Number(index),
          Math.max(1, Math.ceil((until - now) / 1000)),
        ]),
      ),
    [revealedUntil, now],
  )

  const toggleCard = useCallback((index: number) => {
    const t = Date.now()
    setNow(t)
    setRevealedUntil((previous) => {
      if (index in previous) {
        const { [index]: _hidden, ...rest } = previous
        return rest
      }
      return { ...previous, [index]: t + REVEAL_MS }
    })
  }, [])

  // Hides every card at once (new round, back to setup)
  const clearAllTimers = useCallback(() => setRevealedUntil({}), [])

  return { timers, toggleCard, clearAllTimers }
}
