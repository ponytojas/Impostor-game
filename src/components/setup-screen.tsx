import { useId, useRef, useState, type ReactNode, type SubmitEvent } from "react"
import { ChevronDown, CircleAlert, Plus, X } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Key } from "@/components/key"
import { MAX_NAME_LENGTH, MIN_PLAYERS } from "@/lib/game"
import { palabrasJuego } from "@/lib/words"

// Yellow (support) always means "the secret / the impostor": the sticker, these marks and the impostor's card
function Marker({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-sm bg-support box-decoration-clone px-1 text-support-ink [margin-inline:-0.125em]">
      {children}
    </mark>
  )
}

const STEPS: ReactNode[] = [
  "Cada jugador toca su carta y mira su palabra sin que nadie más la vea.",
  <>
    Todos tienen la misma palabra menos uno: <Marker>el impostor</Marker>.
  </>,
  "Por turnos, describid la palabra sin decirla.",
  "Descubrid quién es el impostor antes de que os descubra.",
]

type Props = {
  names: string[]
  onNamesChange: (names: string[]) => void
  onStart: () => void
}

export function SetupScreen({ names, onNamesChange, onStart }: Props) {
  const [input, setInput] = useState("")
  const [error, setError] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useId()
  const errorId = useId()
  const missing = Math.max(0, MIN_PLAYERS - names.length)

  const addPlayer = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const name = input.trim()
    if (!name) {
      inputRef.current?.focus()
      return
    }
    if (names.some((n) => n.toLocaleLowerCase() === name.toLocaleLowerCase())) {
      setError(`Ya hay un jugador llamado ${name}. Añade una inicial para distinguirlos.`)
      return
    }
    onNamesChange([...names, name])
    setInput("")
    setError("")
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-[max(1rem,env(safe-area-inset-left))] pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(4rem,env(safe-area-inset-bottom))] sm:gap-12 sm:px-8 sm:pt-8">
      <AppHeader />

      <main className="grid gap-10 lg:grid-cols-[1fr_minmax(0,28rem)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
        <div className="flex flex-col gap-4">
          <p className="label tabular text-ink-muted">
            {MIN_PLAYERS}+ jugadores · 1 impostor · {palabrasJuego.length} palabras
          </p>
          <h1 className="max-w-[14ch] text-xl leading-(--ic-type-line-height-tight) font-light">
            una carta, una palabra, <Marker>un impostor.</Marker>
          </h1>
          <p className="hidden max-w-[48ch] text-md text-ink-muted sm:block">
            Reunid al grupo en torno a un solo móvil, repartid las cartas y descubrid quién finge conocer la
            palabra.
          </p>
        </div>

        <section
          aria-label="Jugadores"
          className="relative flex flex-col gap-6 self-start rounded-lg bg-housing p-6 shadow-housing lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          <span
            aria-hidden="true"
            className="absolute -top-3 right-6 rotate-6 rounded-sm bg-support px-3 py-1 text-md font-medium text-support-ink shadow-key"
          >
            shhh.
          </span>

          <div className="flex items-center gap-3">
            <label htmlFor={inputId} className="label text-ink-muted">
              Jugadores
            </label>
            <span className="tabular rounded-sm bg-screen px-2 py-1 text-sm text-screen-text">
              <span className="sr-only">Jugadores añadidos: </span>
              {String(names.length).padStart(2, "0")}
            </span>
          </div>

          <form onSubmit={addPlayer} className="flex flex-col gap-2">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                id={inputId}
                type="text"
                placeholder="Nombre"
                enterKeyHint="done"
                autoComplete="off"
                autoCapitalize="words"
                maxLength={MAX_NAME_LENGTH}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value)
                  if (error) setError("")
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className="h-12 min-w-0 flex-1 rounded-md border border-line-strong bg-raised px-4 text-md text-ink placeholder:text-ink-muted aria-invalid:border-danger aria-invalid:focus-visible:outline-danger"
              />
              <Key
                type="submit"
                variant={input.trim() ? "owner" : "neutral"}
                className="h-12 w-12 px-0 sm:w-auto sm:px-4"
                aria-label="Añadir jugador"
              >
                <Plus strokeWidth={1.5} />
                <span className="hidden sm:inline">Añadir</span>
              </Key>
            </div>
            {error && (
              <p id={errorId} role="alert" className="flex items-start gap-2 text-sm text-ink">
                <CircleAlert
                  className="mt-0.5 size-4 shrink-0 text-danger"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {error}
              </p>
            )}
          </form>

          {names.length > 0 ? (
            <ol className="flex flex-col gap-1">
              {names.map((name, index) => (
                <li
                  key={name}
                  className="flex h-11 items-center gap-3 rounded-sm border border-line bg-raised pl-3"
                >
                  <span className="tabular w-5 text-sm text-ink-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-md">{name}</span>
                  <button
                    type="button"
                    onClick={() => onNamesChange(names.filter((n) => n !== name))}
                    aria-label={`Quitar a ${name}`}
                    className="grid size-11 shrink-0 place-items-center rounded-sm text-ink-muted transition-colors duration-(--ic-motion-duration-fast) hover:text-ink"
                  >
                    <X className="size-4" strokeWidth={1.5} />
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <p className="py-2 text-sm text-ink-muted">Añade a todo el grupo. Cada nombre será una carta.</p>
          )}

          <div className="flex flex-col gap-2">
            <Key
              variant="owner"
              size="lg"
              onClick={onStart}
              disabled={missing > 0}
              aria-describedby="start-hint"
            >
              Repartir cartas
            </Key>
            <p id="start-hint" className="text-center text-sm text-ink-muted" aria-live="polite">
              {missing > 0
                ? `Falta${missing === 1 ? "" : "n"} ${missing} jugador${missing === 1 ? "" : "es"} para empezar.`
                : `${names.length} cartas, una de ellas para el impostor.`}
            </p>
          </div>
        </section>

        <details className="group self-start border-y border-line lg:col-start-1 lg:row-start-2">
          <summary className="flex h-12 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
            <span className="label text-ink-muted">Cómo se juega</span>
            <ChevronDown
              className="size-4 text-ink-muted transition-transform duration-(--ic-motion-duration-normal) ease-standard group-open:rotate-180"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </summary>
          <ol className="flex flex-col pb-2">
            {STEPS.map((step, index) => (
              <li key={index} className="flex gap-4 border-t border-line py-3">
                <span className="tabular text-sm text-ink-muted">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-md">{step}</span>
              </li>
            ))}
          </ol>
        </details>
      </main>
    </div>
  )
}
