export const STEPS = {
    SELECTION: 0,
    PLAY: 1,
    GAME_OVER: 2
} as const;

export type STEPS = typeof STEPS[keyof typeof STEPS];

// This file defines the different steps of the game,
// which are selection, play, and game over.
// These steps can be used to manage the flow of the game and
// determine which component to render based on the current step.
