import { useEffect, useState } from "react";
import { Choice } from "../components/Choice";
import usePlayGame from "../hooks/usePlayGame";
import useGameStore from "../store/GameStore";
import { Result } from "../components/Result";
import Button from "../components/Button";

const PlayModule = () => {
    const choice = useGameStore(state => state.playerChoice);
    const { status, cpuAnswer, generateCPUChoice } = usePlayGame();
    const [countdown, setCountdown] = useState(3);

    useEffect(() => {
        if (choice) {// When the player's choice is set, start the countdown and generate the CPU's choice
            generateCPUChoice(choice);
        }
    }, [choice, generateCPUChoice]);

    useEffect(() => {// Countdown effect that decreases the countdown state every second until it reaches 0
        if(countdown > 0) {
            const timer= setTimeout(() => { 
                setCountdown(countdown - 1) 
            }, 1000);

            return () => clearTimeout(timer); // Clear the timeout if the component unmounts or if the countdown changes before the timeout completes
        }
    }, [countdown]);

    if(countdown > 0) { // If the countdown is still active, display the countdown number instead of the choices
        return (
            <span className="text-5xl text-center font-bold block">{countdown}</span>
        );
    }

    return (
        <>
            <Result status={status} /> {/* Display the result of the game based on the current status */}
            <div className="play-module flex justify-around">
                <div className="flex flex-col align-center">
                    <span className="text-3lg text-center pb-5">Jugador:</span>
                    <Choice choice={choice} />
                </div>
                <div className="flex flex-col align-center">
                    <span className="text-3lg text-center pb-5">CPU:</span>
                    <Choice choice={cpuAnswer} />
                </div>
            </div>
            <Button status={status} /> {/* Render the Button component, passing the current game status as a prop to determine its behavior */}
        </>
    )
}

export default PlayModule;