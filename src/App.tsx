import { useMemo } from 'react'
import './App.css'
import { STEPS } from './constants/steps'
import SelectionModule from './modules/SelectionModule'
import useGameStore from './store/GameStore'
import PlayModule from './modules/PlayModule'
import GameOverModule from './modules/GameOverModule'
import Score from './components/Score'

const renderModule = (step: STEPS) => { // Function to render the appropriate module based on the current game step
  switch (step) {
    case STEPS.SELECTION:
      return <SelectionModule />
    case STEPS.PLAY:
      return <PlayModule />
    case STEPS.GAME_OVER:
      return <GameOverModule />
    default:
      return null;
  }
}

function App() {
  const step = useGameStore(state => state.step); // Access the current game step from the global state using a custom hook
  
  console.log("STEP ACTUAL:", step);
  
  const module = useMemo(() => renderModule(step), [step]); // Memoize the rendered module to optimize performance by preventing unnecessary re-renders when the step changes

  return (
    <>
      <h1 className="text-4xl text-center font-bold mb-4 pt-4">Piedra, Papel o Tijera</h1>
      <h2 className="text-3xl text-center font-semibold mb-10 pt-4">Elige tu arma...</h2> {/* Display a heading prompting the player to choose their weapon */}
      <Score /> {/* Render the Score component to display the player's score */}
      {/* The main App component renders the appropriate game module based on the current step of the game. */}
      {module}
    </>
  )
}

export default App

// The App component serves as the entry point of the application, managing 
// the rendering of different game modules based on the current step of the game. 
// It uses a custom hook to access the game state and determine which module 
// to display, ensuring a smooth user experience as players progress through the game.