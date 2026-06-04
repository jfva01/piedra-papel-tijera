import { STEPS } from "../constants/steps";
import useGameStore from "../store/GameStore";
import type { Status } from "../types/status";
import { STATUS } from "../constants/status";
import useScoreState from "../store/ScoreStore";

interface ButtonProps {
    status: Status | null;
}

// This component renders a button that allows the player to proceed to the next step of the game based on the current status.
const Button = ({ status }: ButtonProps) => {
    
    // Access the setStep function from the global state using a custom hook to update the current step of the game
    const setStep = useGameStore(state => state.setStep);
    const increaseScore = useScoreState(state => state.increaseScore);

    const onClick = () => { 
        // Handle the button click event based on the current status of the game. 
        // Depending on whether the player wins, it's a draw, or the CPU wins, 
        // the game will transition to the appropriate next step.
        if (status === STATUS.PLAYER_WINS) {
            increaseScore();
            setStep(STEPS.SELECTION);
            return;
        }

        if (status === STATUS.DRAW) {
            setStep(STEPS.SELECTION);
            return;
        }

        if (status === STATUS.CPU_WINS) {
            setStep(STEPS.GAME_OVER);
        }
    }

    return (
        <button 
            disabled={!status}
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
                disabled:opacity-50
                disabled:cursor-not-allowed
            " 
            onClick={ onClick } // Attach the onClick handler to the button to handle user interactions
        >Continuar
        </button>
    );
}

export default Button;

// The Button component is responsible for rendering a button that allows 
// the player to continue to the next step of the game based on the current 
// status. It uses a custom hook to access the global state and update the 
// game step accordingly when the button is clicked. The button's appearance 
// changes on hover to enhance user experience.