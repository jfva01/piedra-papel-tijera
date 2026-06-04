import { useCallback, useState } from "react";
import type { Answer } from "../types/answer";
import type { Status } from "../types/status";
import { ANSWERS } from "../constants/answers";
import { STATUS } from "../constants/status";

const usePlayGame = () => {
    const [status, setStatus] = useState<Status | null>(null);
    const [cpuAnswer, setCpuAnswer] = useState<Answer | null>(null);

    const generateCPUChoice = useCallback((choice: Answer) => {
        // Implementation for generating CPU choice
        const randomIndex = Math.floor(Math.random() * ANSWERS.length); // Randomly select an index for the CPU's choice
        const cpuChoice = ANSWERS[randomIndex]; // Get the CPU's choice based on the random index

        setCpuAnswer(cpuChoice);

        if (choice === cpuChoice) {
            setStatus(STATUS.DRAW);
            return;
        }
        if (choice === ANSWERS[2] && cpuChoice === ANSWERS[1]) { // Player chooses scissors and CPU chooses paper
            setStatus(STATUS.PLAYER_WINS);
            return;
        }
        if (choice === ANSWERS[1] && cpuChoice === ANSWERS[0]) { // Player chooses paper and CPU chooses rock
            setStatus(STATUS.PLAYER_WINS);
            return;
        }
        if (choice === ANSWERS[0] && cpuChoice === ANSWERS[2]) { // Player chooses rock and CPU chooses scissors
            setStatus(STATUS.PLAYER_WINS);
            return;
        }
        setStatus(STATUS.CPU_WINS);
    }, [])
    return { status, cpuAnswer, generateCPUChoice };
};
export default usePlayGame;

// This custom hook manages the game logic for a rock-paper-scissors game. 
// It keeps track of the game status and the CPU's choice, and provides a 
// function to generate the CPU's choice based on the player's selection.
// The generateCPUChoice function randomly selects an answer for the CPU and
// determines the game outcome based on the player's choice and the CPU's choice. 
// The game status is updated accordingly, indicating whether it's a draw, 
// a player win, or a CPU win.