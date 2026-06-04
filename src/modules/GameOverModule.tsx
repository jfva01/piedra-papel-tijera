import { STEPS } from "../constants/steps";
import useGameStore from "../store/GameStore";
import useScoreStore from "../store/ScoreStore";

const GameOverModule = () => {
    const setStep = useGameStore(state => state.setStep);
    const resetScore = useScoreStore(state => state.resetScore);

    const onClickPlayAgain = () => {
        setStep(STEPS.SELECTION);
        resetScore();
    }

    console.log("GameOverModule renderizado");


    return (
        <button 
            className="
                cursor-pointer
                bg-gray-400 
                rounded-lg 
                hover:bg-gray-600 
                text-white
                transition-colors
                w-40
                py-3
                text-xl
                m-auto
                block
            "
            onClick={ onClickPlayAgain } // Attach the onClick handler to the button to handle user interactions
        >Jugar de nuevo
        </button>
    );
}

export default GameOverModule;

// The GameOverModule component is responsible for rendering a button that allows 
// the player to restart the game. When the button is clicked, it triggers the 
// onClickPlayAgain function, which updates the game state to set the current step 
// back to the selection phase, allowing the player to start a new game.