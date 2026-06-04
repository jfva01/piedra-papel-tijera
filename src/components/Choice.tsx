import type { Answer } from "../types/answer";

interface ChoiceProps {
    choice: Answer | null;
    onClick?: (answer: Answer) => void;
}

export const Choice = ({ choice, onClick }: ChoiceProps) => {
    // This function is called when the button is clicked.
    const onClickChoice = () => {
        // If there is no onClick handler or no choice, do nothing.
        if (!onClick || !choice) return;

        onClick(choice);
    };

    return (
        <button 
            aria-label={choice ?? "Sin selección"}
            className="
                cursor-pointer 
                bg-gray-400 
                hover:bg-gray-600 
                rounded-full 
                shadow-lg 
                h-48 
                w-48 
                transition 
                duration-300 
                ease-in-out
            " 
            onClick={onClickChoice}>
                {choice ?? "🤔"}
        </button>
    )
};

// This component represents a choice in the game,
// which can be rock, paper, or scissors.
// It takes a choice and an optional onClick handler as props,
// and renders a button with the corresponding emoji.
// When the button is clicked, it calls the onClick handler with the choice.