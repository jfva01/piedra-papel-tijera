import useScoreState from "../store/ScoreStore";

const Score = () => {
    const score = useScoreState(state => state.score);
    const maxScore = useScoreState(state => state.maxScore);

    return (
        <div className="m-auto flex justify-center py-12">
            <p className="text-2xl pr-4">Puntuación: {score}</p>  {/* Display the current score */}
            <p className="text-2xl">Puntuación más alta: {maxScore}</p> {/* Display the maximum score achieved by the player */}
        </div>
    );
}

export default Score;

// The Score component is responsible for displaying the player's current score and the maximum score achieved. 
// It uses the useScoreState hook to access the score values from the Zustand store and renders them in a styled div.