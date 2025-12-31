import GameHeader from "./components/GameHeader"
import Card from "./components/Card"
import WinMessage from "./components/WinMessage"
import useGame from "./hooks/useGame"


const card_reader = [
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
]


function App() {
  const {scores, moves, GameWon, cards, initializeGame, handleCardClick} = useGame({card_reader})

  return (
    <div className="app">
      <GameHeader score={scores} move={moves} onReset={initializeGame}/>
      {GameWon && <WinMessage moves={moves}/>}

      <div className="cards-grid">
         {cards.map((card) => (
        <Card card={card} onClick={handleCardClick}/>
      ))}
      </div>

    </div>
  )
}

export default App
