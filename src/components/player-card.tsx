import { Eye, VenetianMask } from "lucide-react"
import { IMPOSTOR, REVEAL_MS, type Player } from "@/lib/game"
import { cn } from "@/lib/utils"

type Props = {
  player: Player
  index: number
  revealedUntil: number | undefined
  now: number
  onToggle: () => void
}

// Revealed cards share the black display; only the impostor's content changes (yellow mask), so the
// difference is readable up close but there is no full-card colour flash visible across the table
export function PlayerCard({ player, index, revealedUntil, now, onToggle }: Props) {
  const revealed = revealedUntil !== undefined
  const isImpostor = player.role === IMPOSTOR
  const secondsLeft = revealed ? Math.max(1, Math.ceil((revealedUntil - now) / 1000)) : 0
  const number = String(index + 1).padStart(2, "0")

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={revealed}
      aria-label={revealed ? `${player.name}: ocultar carta` : `${player.name}: ver carta`}
      style={{ animationDelay: `${Math.min(index, 8) * 30}ms` }}
      className={cn(
        "relative flex aspect-square min-h-40 flex-col justify-between overflow-hidden rounded-lg p-4 text-left shadow-key transition-[transform,box-shadow,background-color] duration-(--ic-motion-duration-fast) ease-standard active:translate-y-px active:shadow-key-pressed motion-safe:animate-deal sm:aspect-[4/3] sm:p-6",
        revealed ? "bg-screen text-screen-text" : "bg-raised text-ink",
      )}
    >
      <span className="flex items-center justify-between">
        <span className={cn("label", revealed ? "text-screen-text/70" : "text-ink-muted")}>
          {revealed ? "Tu carta" : `Carta ${number}`}
        </span>
        {revealed && (
          <span className="tabular text-sm text-screen-text" aria-hidden="true">
            {secondsLeft}s
          </span>
        )}
      </span>

      {revealed ? (
        <span aria-live="polite" className="flex flex-col gap-2">
          {isImpostor ? (
            <span className="flex items-center gap-2 text-support">
              <VenetianMask className="size-7 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-lg font-medium">impostor</span>
            </span>
          ) : (
            <span className="text-lg break-words hyphens-auto" lang="es">
              {player.role.toLocaleLowerCase()}
            </span>
          )}
          <span className="text-sm text-screen-text/70">
            {isImpostor ? "No conoces la palabra. Disimula." : player.name}
          </span>
        </span>
      ) : (
        <span className="text-md font-medium break-words">{player.name}</span>
      )}

      {revealed ? (
        <span className="flex flex-col gap-2">
          <span aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-screen-text/20">
            <span
              key={revealedUntil}
              className="block h-full origin-left rounded-full bg-owner motion-safe:animate-drain"
              style={{ animationDuration: `${REVEAL_MS}ms` }}
            />
          </span>
          <span className="text-sm text-screen-text/70">Toca para ocultar</span>
        </span>
      ) : (
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          <Eye className="size-4" strokeWidth={1.5} aria-hidden="true" />
          Toca para ver
        </span>
      )}
    </button>
  )
}
