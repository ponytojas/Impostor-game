// @vitest-environment jsdom

import { StrictMode, createElement, type ReactNode } from "react"
import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { REVEAL_DURATION_SECONDS } from "@/domain/game/constants"
import { useRevealTimers } from "@/hooks/use-reveal-timers"

describe("useRevealTimers", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("reveals a card, counts down, and hides it automatically when the time is up", () => {
    const { result } = renderHook(() => useRevealTimers())

    act(() => {
      result.current.toggleCard(0)
    })

    expect(result.current.timers[0]).toBe(REVEAL_DURATION_SECONDS)

    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(result.current.timers[0]).toBe(REVEAL_DURATION_SECONDS - 1)

    act(() => {
      vi.advanceTimersByTime((REVEAL_DURATION_SECONDS - 1) * 1000)
    })

    expect(result.current.timers[0]).toBeUndefined()
  })

  it("hides a card immediately when it is tapped again", () => {
    const { result } = renderHook(() => useRevealTimers())

    act(() => {
      result.current.toggleCard(1)
    })
    expect(result.current.timers[1]).toBe(REVEAL_DURATION_SECONDS)

    act(() => {
      result.current.toggleCard(1)
    })
    expect(result.current.timers[1]).toBeUndefined()

    act(() => {
      vi.advanceTimersByTime(REVEAL_DURATION_SECONDS * 1000)
    })
    expect(result.current.timers).toEqual({})
  })

  it("keeps independent countdowns for cards revealed at different moments", () => {
    const { result } = renderHook(() => useRevealTimers())

    act(() => {
      result.current.toggleCard(0)
    })
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    act(() => {
      result.current.toggleCard(1)
    })

    expect(result.current.timers).toEqual({ 0: REVEAL_DURATION_SECONDS - 2, 1: REVEAL_DURATION_SECONDS })

    act(() => {
      vi.advanceTimersByTime((REVEAL_DURATION_SECONDS - 2) * 1000)
    })

    expect(result.current.timers).toEqual({ 1: 2 })
  })

  it("clearAllTimers hides every card so a new round starts face down", () => {
    const { result } = renderHook(() => useRevealTimers())

    act(() => {
      result.current.toggleCard(0)
      result.current.toggleCard(1)
    })
    expect(Object.keys(result.current.timers)).toHaveLength(2)

    act(() => {
      result.current.clearAllTimers()
    })
    expect(result.current.timers).toEqual({})
  })

  it("does not double the countdown under StrictMode", () => {
    const wrapper = ({ children }: { children: ReactNode }) => createElement(StrictMode, null, children)
    const { result } = renderHook(() => useRevealTimers(), { wrapper })

    act(() => {
      result.current.toggleCard(0)
    })
    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(result.current.timers[0]).toBe(REVEAL_DURATION_SECONDS - 1)
  })
})
