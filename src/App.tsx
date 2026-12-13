import { useEffect, useState } from "react"
import { GameScreen } from "@/components/game-screen"
import { SetupScreen } from "@/components/setup-screen"
import { MIN_PLAYERS, REVEAL_MS, dealRound, pickFirstPlayer, type Player } from "@/lib/game"
import { palabrasJuego } from "@/lib/words"

export default function App() {
  const [stage, setStage] = useState<"setup" | "playing">("setup")
  const [playerNames, setPlayerNames] = useState<string[]>([])
  const [players, setPlayers] = useState<Player[]>([])
  const [round, setRound] = useState(0)
  const [firstPlayer, setFirstPlayer] = useState("")
  // Card index → moment (ms) when it hides again
  const [revealedUntil, setRevealedUntil] = useState<Record<number, number>>({})
  const [now, setNow] = useState(0)

  const hasRevealed = Object.keys(revealedUntil).length > 0

  useEffect(() => {
    if (!hasRevealed) return
    const id = setInterval(() => {
      const t = Date.now()
      setNow(t)
      setRevealedUntil((prev) => {
        const next = Object.fromEntries(Object.entries(prev).filter(([, until]) => until > t))
        return Object.keys(next).length === Object.keys(prev).length ? prev : next
      })
    }, 250)
    return () => clearInterval(id)
  }, [hasRevealed])

  const startRound = () => {
    if (playerNames.length < MIN_PLAYERS) return
    setPlayers(dealRound(playerNames, palabrasJuego))
    setRevealedUntil({})
    setFirstPlayer((current) => pickFirstPlayer(playerNames, current))
    setRound((r) => r + 1)
    setStage("playing")
  }

  const toggleCard = (index: number) => {
    const t = Date.now()
    setNow(t)
    setRevealedUntil((prev) => {
      if (index in prev) {
        const { [index]: _, ...rest } = prev
        return rest
      }
      return { ...prev, [index]: t + REVEAL_MS }
    })
  }

  // Back to setup keeping the names, so the group can be edited instead of retyped
  const editPlayers = () => {
    setRevealedUntil({})
    setPlayers([])
    setStage("setup")
  }

  if (stage === "setup") {
    return <SetupScreen names={playerNames} onNamesChange={setPlayerNames} onStart={startRound} />
  }

  return (
    <GameScreen
      round={round}
      players={players}
      firstPlayer={firstPlayer}
      revealedUntil={revealedUntil}
      now={now}
      onToggleCard={toggleCard}
      onShuffleFirst={() => setFirstPlayer((current) => pickFirstPlayer(playerNames, current))}
      onNewRound={startRound}
      onEditPlayers={editPlayers}
    />
  )
}
