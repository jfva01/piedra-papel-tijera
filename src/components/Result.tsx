import { STATUS } from "../constants/status";
import type { Status } from "../types/status";

interface ResultProps {
    status: Status; // The status of the game result, which can be "Win", "Lose", "Draw" or null
}

export function Result({ status }: ResultProps) { // Component that displays the result of the game based on the status prop it receives
    if (status === null) {
        return null;
    }
    // Render different messages based on the game status
    switch (status) {
        case STATUS.PLAYER_WINS:
            return <span className="text-4xl text-center text-green-500 font-bold block">¡Ganaste!</span>;
        case STATUS.CPU_WINS:
            return <span className="text-4xl text-center text-red-500 font-bold block">¡Perdiste!</span>;
        case STATUS.DRAW:
            return <span className="text-4xl text-center text-gray-500 font-bold block">¡Empate!</span>;
        default:
            return null;
    }
}

// This component is responsible for displaying the result of the game based on 
// the status prop it receives. It uses conditional rendering to show different 
// messages for winning, losing, or drawing scenarios.