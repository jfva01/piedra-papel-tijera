import { create } from "zustand";

type ScoreStoreState = {
    score: number; // The current score of the player
    maxScore: number; // The maximum score achieved by a player
    increaseScore: () => void; // Function to increase the player's score
    resetScore: () => void; // Function to reset the player's score to zero
}

const useScoreState = create<ScoreStoreState>((set, get) => ({
    score: 0, // Initialize the player's score to zero
    maxScore: localStorage.getItem("maxScore") ? parseInt(localStorage.getItem("maxScore") as string) : 0, // Initialize the maximum score to zero or retrieve it from localStorage if it exists
    increaseScore: () => {
        const newScore = get().score + 1;
        if (newScore > get().maxScore) { 
            localStorage.setItem("maxScore", newScore.toString());
            set(() => ({ score: newScore, maxScore: newScore }));
        }else {
            set(() => ({ score: newScore }));
        }
    },
    resetScore: () => set({ score: 0 }) // Reset the player's score to zero without affecting the maximum score
})); 

// Create a Zustand store for managing the player's score, initializing the state with default values and providing functions to update the score

export default useScoreState;