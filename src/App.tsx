import { GameScreen } from "@/components/game-screen"
import { SetupScreen } from "@/components/setup-screen"
import { useImpostorGame } from "@/hooks/use-impostor-game"

export default function App() {
  const game = useImpostorGame()

  if (game.stage === "setup") {
    return (
      <SetupScreen
        names={game.playerNames}
        crazyMode={game.crazyMode}
        onAddPlayer={game.addPlayer}
        onRemovePlayer={game.removePlayer}
        onCrazyModeChange={game.setCrazyMode}
        onStart={game.startGame}
      />
    )
  }

  return (
    <GameScreen
      round={game.round}
      players={game.players}
      firstPlayer={game.firstPlayer}
      timers={game.timers}
      crazyMode={game.crazyMode}
      onToggleCard={game.toggleCard}
      onShuffleFirst={game.shuffleFirstPlayer}
      onNewRound={game.newRound}
      onEditPlayers={game.editPlayers}
    />
  )
}
