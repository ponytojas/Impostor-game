import { RotateCcw, Shuffle, Users } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Key } from "@/components/key"
import { PlayerCard } from "@/components/player-card"
import { REVEAL_DURATION_SECONDS } from "@/domain/game/constants"
import type { Player, TimerState } from "@/domain/game/types"

type Props = {
  round: number
  players: Player[]
  firstPlayer: string
  timers: TimerState
  crazyMode: boolean
  onToggleCard: (index: number) => void
  onShuffleFirst: () => void
  onNewRound: () => void
  onEditPlayers: () => void
}

export function GameScreen({
  round,
  players,
  firstPlayer,
  timers,
  crazyMode,
  onToggleCard,
  onShuffleFirst,
  onNewRound,
  onEditPlayers,
}: Props) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-[max(1rem,env(safe-area-inset-left))] pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(4rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-8">
      <AppHeader>
        <span className="tabular label ml-2 rounded-sm bg-screen px-2 py-1 text-screen-text">
          Ronda {String(round).padStart(2, "0")}
        </span>
        {crazyMode && (
          <span className="label rounded-sm bg-support px-2 py-1 text-support-ink">Modo loco</span>
        )}
      </AppHeader>

      <main className="flex flex-col gap-8">
        <section
          aria-label="Primer jugador"
          className="flex items-center justify-between gap-4 rounded-lg bg-owner p-4 text-owner-contrast shadow-housing sm:p-6"
        >
          <div className="flex min-w-0 flex-col gap-2">
            <p className="label">Empieza a describir</p>
            <p className="truncate text-xl font-light" aria-live="polite" data-testid="first-player-name">
              {firstPlayer}
            </p>
          </div>
          <Key onClick={onShuffleFirst} className="px-3 sm:px-4" aria-label="Sortear otro jugador">
            <Shuffle strokeWidth={1.5} />
            <span className="sm:hidden">Otro</span>
            <span className="hidden sm:inline">Sortear otro</span>
          </Key>
        </section>

        <section aria-labelledby="cards-heading" className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h1 id="cards-heading" className="label text-ink-muted">
              Cartas
            </h1>
            <p className="text-sm text-ink-muted">
              Toca tu carta a solas para verla. Se oculta en {REVEAL_DURATION_SECONDS} s.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {players.map((player, index) => (
              <li key={`${round}-${player.name}`} className="grid">
                <PlayerCard
                  player={player}
                  index={index}
                  secondsLeft={timers[index]}
                  onToggle={() => onToggleCard(index)}
                />
              </li>
            ))}
          </ul>
        </section>

        <div className="grid grid-cols-2 gap-3 border-t border-line pt-8 sm:flex sm:justify-end">
          <Key onClick={onEditPlayers}>
            <Users strokeWidth={1.5} />
            Editar jugadores
          </Key>
          <Key onClick={onNewRound}>
            <RotateCcw strokeWidth={1.5} />
            Nueva ronda
          </Key>
        </div>
      </main>
    </div>
  )
}
