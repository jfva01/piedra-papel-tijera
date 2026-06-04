import { create } from "zustand";
import type { Answer } from "../types/answer";
import { STEPS } from "../constants/steps";

type GameStoreState = {
    step: STEPS;
    playerChoice: Answer | null;
    setStep: (step: STEPS) => void;
    setPlayerChoice: (choice: Answer) => void;
};

const useGameStore = create<GameStoreState>((set) => ({
    step: STEPS.SELECTION,
    playerChoice: null,
    setStep: (step) => set({ step }),
    setPlayerChoice: (choice: Answer) => set({ playerChoice: choice }),
}));

export default useGameStore;

// This file defines a Zustand store for managing the game state,
// including the current step and the player's choice. It provides
// functions to update these states, which can be used across the
// application to maintain a consistent game state.
