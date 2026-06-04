import { ANSWERS } from "../constants/answers";
import { Choice } from "../components/Choice";
import type { Answer } from "../types/answer";
import useGameStore from "../store/GameStore";
import { STEPS } from "../constants/steps";

const SelectionModule = () => { // Component for the selection step of the game, where the player chooses rock, paper, or scissors
    const setPlayerChoice = useGameStore((state) => state.setPlayerChoice); // Access the function to set the player's choice in the global state using a custom hook
    const setStep = useGameStore((state) => state.setStep); // Access the function to set the current game step in the global state using a custom hook

    const onClickChoice = (choice: Answer) => { // Handler function for when the player clicks on a choice (rock, paper, or scissors)
        setPlayerChoice(choice); // Update the player's choice in the global state
        setStep(STEPS.PLAY); // Transition to the play step of the game by updating the current step in the global state
    };

    return (
        <div className="flex row justify-around">
        {ANSWERS.map((answer) => ( // Map through the available answers (rock, paper, scissors) and render a Choice component for each one
            <Choice 
                key={answer} 
                choice={answer} 
                onClick={onClickChoice} 
            /> 
            // Render the Choice component for each answer, passing the answer as a prop and the onClick handler to handle the player's selection
        ))}
        </div>
    );
};

export default SelectionModule;

// This component renders the selection screen for the game,
// allowing the player to choose between rock, paper, or scissors.
