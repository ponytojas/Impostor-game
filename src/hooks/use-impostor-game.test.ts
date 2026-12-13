// @vitest-environment jsdom

import { act, renderHook } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import type { GameRound } from "@/domain/game/types"
import { useImpostorGame } from "@/hooks/use-impostor-game"

const { createGameRoundMock, pickFirstPlayerMock } = vi.hoisted(() => ({
  createGameRoundMock:
    vi.fn<(playerNames: string[], crazyMode: boolean, currentFirstPlayer?: string) => GameRound>(),
  pickFirstPlayerMock: vi.fn<(names: string[], current?: string) => string>(),
}))

vi.mock("@/domain/game/engine", () => ({
  createGameRound: createGameRoundMock,
  pickFirstPlayer: pickFirstPlayerMock,
}))

const normalRound: GameRound = {
  mode: "normal",
  firstPlayer: "Ana",
  players: [
    { name: "Ana", role: "Playa" },
    { name: "Luis", role: "Impostor" },
    { name: "Marta", role: "Playa" },
  ],
}

const crazyRound: GameRound = {
  mode: "one-innocent",
  firstPlayer: "Luis",
  players: [
    { name: "Ana", role: "Impostor" },
    { name: "Luis", role: "Playa" },
    { name: "Marta", role: "Impostor" },
  ],
}

function renderGameWithPlayers(names = ["Ana", "Luis", "Marta"]) {
  const hook = renderHook(() => useImpostorGame())
  for (const name of names) {
    act(() => {
      hook.result.current.addPlayer(name)
    })
  }
  return hook
}

describe("useImpostorGame", () => {
  beforeEach(() => {
    createGameRoundMock.mockReset()
    pickFirstPlayerMock.mockReset()
    createGameRoundMock.mockReturnValue(normalRound)
    pickFirstPlayerMock.mockReturnValue("Marta")
  })

  it("refuses to start with fewer than the minimum players", () => {
    const { result } = renderGameWithPlayers(["Ana", "Luis"])

    let started = true
    act(() => {
      started = result.current.startGame()
    })

    expect(started).toBe(false)
    expect(createGameRoundMock).not.toHaveBeenCalled()
    expect(result.current.stage).toBe("setup")
  })

  it("trims names and rejects empty or case-insensitive duplicate names", () => {
    const { result } = renderHook(() => useImpostorGame())

    act(() => {
      expect(result.current.addPlayer(" Ana ")).toEqual({ ok: true })
    })
    act(() => {
      expect(result.current.addPlayer("   ")).toEqual({ ok: false, reason: "empty", name: "" })
      expect(result.current.addPlayer("ana")).toEqual({ ok: false, reason: "duplicate", name: "ana" })
    })

    expect(result.current.playerNames).toEqual(["Ana"])
  })

  it("starts a round, exposes round state, and can reshuffle the first player", () => {
    const { result } = renderGameWithPlayers()

    act(() => {
      result.current.setCrazyMode(true)
    })

    let started = false
    act(() => {
      started = result.current.startGame()
    })

    expect(started).toBe(true)
    expect(createGameRoundMock).toHaveBeenCalledWith(["Ana", "Luis", "Marta"], true, "")
    expect(result.current.stage).toBe("playing")
    expect(result.current.round).toBe(1)
    expect(result.current.players).toEqual(normalRound.players)
    expect(result.current.firstPlayer).toBe("Ana")
    expect(result.current.currentMode).toBe("normal")

    act(() => {
      result.current.shuffleFirstPlayer()
    })

    expect(pickFirstPlayerMock).toHaveBeenCalledWith(["Ana", "Luis", "Marta"], "Ana")
    expect(result.current.firstPlayer).toBe("Marta")
  })

  it("deals a fresh round face down and can go back to edit players keeping the names", () => {
    createGameRoundMock.mockReturnValueOnce(normalRound).mockReturnValueOnce(crazyRound)
    const { result } = renderGameWithPlayers()

    act(() => {
      result.current.startGame()
    })
    act(() => {
      result.current.toggleCard(0)
    })
    expect(Object.keys(result.current.timers)).toHaveLength(1)

    act(() => {
      result.current.newRound()
    })

    expect(createGameRoundMock).toHaveBeenNthCalledWith(2, ["Ana", "Luis", "Marta"], false, "Ana")
    expect(result.current.round).toBe(2)
    expect(result.current.players).toEqual(crazyRound.players)
    expect(result.current.firstPlayer).toBe("Luis")
    expect(result.current.currentMode).toBe("one-innocent")
    expect(result.current.timers).toEqual({})

    act(() => {
      result.current.editPlayers()
    })

    expect(result.current.stage).toBe("setup")
    expect(result.current.playerNames).toEqual(["Ana", "Luis", "Marta"])
    expect(result.current.players).toEqual([])
    expect(result.current.currentMode).toBe("normal")
  })
})
