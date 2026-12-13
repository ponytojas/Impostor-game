import { useState } from "react"

import { MIN_PLAYERS } from "@/domain/game/constants"
import { createGameRound, pickFirstPlayer } from "@/domain/game/engine"
import type { GameMode, GameStage, Player } from "@/domain/game/types"
import { useRevealTimers } from "@/hooks/use-reveal-timers"

export type AddPlayerResult = { ok: true } | { ok: false; reason: "empty" | "duplicate"; name: string }

export function useImpostorGame() {
  const [stage, setStage] = useState<GameStage>("setup")
  const [playerNames, setPlayerNames] = useState<string[]>([])
  const [players, setPlayers] = useState<Player[]>([])
  const [firstPlayer, setFirstPlayer] = useState("")
  const [round, setRound] = useState(0)
  const [crazyMode, setCrazyMode] = useState(false)
  // Kept secret from the players: the special modes are a surprise
  const [currentMode, setCurrentMode] = useState<GameMode>("normal")
  const { timers, toggleCard, clearAllTimers } = useRevealTimers()

  const addPlayer = (rawName: string): AddPlayerResult => {
    const name = rawName.trim()
    if (!name) return { ok: false, reason: "empty", name }
    if (playerNames.some((current) => current.toLocaleLowerCase() === name.toLocaleLowerCase())) {
      return { ok: false, reason: "duplicate", name }
    }
    setPlayerNames((current) => [...current, name])
    return { ok: true }
  }

  const removePlayer = (name: string) => {
    setPlayerNames((current) => current.filter((currentName) => currentName !== name))
  }

  const dealRound = () => {
    const next = createGameRound(playerNames, crazyMode, firstPlayer)
    clearAllTimers()
    setCurrentMode(next.mode)
    setPlayers(next.players)
    setFirstPlayer(next.firstPlayer)
    setRound((current) => current + 1)
  }

  const startGame = () => {
    if (playerNames.length < MIN_PLAYERS) return false
    dealRound()
    setStage("playing")
    return true
  }

  const newRound = () => {
    if (playerNames.length < MIN_PLAYERS) return false
    dealRound()
    return true
  }

  // Back to setup keeping the names, so the group is edited instead of retyped
  const editPlayers = () => {
    clearAllTimers()
    setPlayers([])
    setCurrentMode("normal")
    setStage("setup")
  }

  const shuffleFirstPlayer = () => {
    const names = players.length ? players.map((player) => player.name) : playerNames
    if (!names.length) return
    setFirstPlayer((current) => pickFirstPlayer(names, current))
  }

  return {
    stage,
    playerNames,
    players,
    firstPlayer,
    round,
    timers,
    crazyMode,
    currentMode,
    setCrazyMode,
    addPlayer,
    removePlayer,
    startGame,
    newRound,
    editPlayers,
    toggleCard,
    shuffleFirstPlayer,
  }
}
