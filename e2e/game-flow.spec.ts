import { expect, test, type Page } from "@playwright/test"

import { palabrasJuego } from "../src/lib/words"

const PLAYER_NAMES = ["Ana", "Luis", "Marta"]
const NAME_PATTERN = new RegExp(`^(${PLAYER_NAMES.join("|")})$`)
const WORDS = palabrasJuego.map((word) => word.toLocaleLowerCase())

async function addPlayers(page: Page, playerNames = PLAYER_NAMES) {
  const playerInput = page.getByPlaceholder("Nombre")
  for (const name of playerNames) {
    await playerInput.fill(name)
    await page.getByRole("button", { name: "Añadir jugador" }).click()
  }
  return { playerInput }
}

test("covers the main happy path from setup to editing players", async ({ page }) => {
  await page.clock.install()
  await page.goto("/")

  const deal = page.getByRole("button", { name: "Repartir cartas" })
  await expect(deal).toBeDisabled()

  const { playerInput } = await addPlayers(page)
  await expect(deal).toBeEnabled()
  await deal.click()

  const firstPlayer = page.getByTestId("first-player-name")
  await expect(firstPlayer).toHaveText(NAME_PATTERN)

  const firstCard = page.getByTestId("player-card-0")
  await firstCard.click()
  await expect(firstCard).toHaveAttribute("aria-pressed", "true")

  const revealedRole = (await firstCard.getByTestId("player-role").textContent())?.trim()
  expect(revealedRole === "impostor" || WORDS.includes(revealedRole ?? "")).toBeTruthy()
  await expect(firstCard.getByTestId("player-timer")).toHaveText("5s")

  await page.clock.fastForward(5_000)
  await expect(firstCard).toHaveAttribute("aria-pressed", "false")
  await expect(firstCard.getByTestId("player-timer")).toHaveCount(0)

  const previousFirstPlayer = await firstPlayer.textContent()
  await page.getByRole("button", { name: "Nueva ronda" }).click()
  await expect(page.getByText("Ronda 02")).toBeVisible()
  await expect(firstPlayer).toHaveText(NAME_PATTERN)
  expect(await firstPlayer.textContent()).not.toBe(previousFirstPlayer)

  await page.getByRole("button", { name: "Editar jugadores" }).click()
  await expect(playerInput).toHaveValue("")
  for (const name of PLAYER_NAMES) {
    await expect(page.getByRole("button", { name: `Quitar a ${name}` })).toBeVisible()
  }
})

test("rejects a duplicate name with a visible error", async ({ page }) => {
  await page.goto("/")
  await addPlayers(page, ["Ana"])
  await addPlayers(page, ["ana"])

  await expect(page.getByRole("alert")).toContainText("Ya hay un jugador llamado ana")
  await expect(page.getByPlaceholder("Nombre")).toHaveAttribute("aria-invalid", "true")
})

test("lets players reshuffle the first player without reusing the current one", async ({ page }) => {
  await page.goto("/")
  await addPlayers(page)
  await page.getByRole("button", { name: "Repartir cartas" }).click()

  const firstPlayer = page.getByTestId("first-player-name")
  const initialFirstPlayer = (await firstPlayer.textContent())?.trim()
  expect(PLAYER_NAMES).toContain(initialFirstPlayer)

  await page.getByRole("button", { name: "Sortear otro jugador" }).click()

  const reshuffledFirstPlayer = (await firstPlayer.textContent())?.trim()
  expect(PLAYER_NAMES).toContain(reshuffledFirstPlayer)
  expect(reshuffledFirstPlayer).not.toBe(initialFirstPlayer)
})

test("supports a deterministic crazy mode round with all impostors", async ({ page }) => {
  await page.clock.install()
  await page.goto("/")
  await addPlayers(page)

  const crazySwitch = page.getByRole("switch", { name: "Modo loco" })
  await crazySwitch.click()
  await expect(crazySwitch).toHaveAttribute("aria-checked", "true")

  // Every random draw returns 0: the crazy check passes and the first special mode is "all impostors"
  await page.evaluate(() => {
    Math.random = () => 0
  })

  await page.getByRole("button", { name: "Repartir cartas" }).click()
  await expect(page.locator("header").getByText("Modo loco")).toBeVisible()

  for (let index = 0; index < PLAYER_NAMES.length; index += 1) {
    const card = page.getByTestId(`player-card-${index}`)
    await card.click()
    await expect(card.getByTestId("player-role")).toHaveText("impostor")
    await expect(card.getByTestId("player-timer")).toHaveText("5s")
    await page.clock.fastForward(5_000)
    await expect(card).toHaveAttribute("aria-pressed", "false")
  }
})
