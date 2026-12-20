
import { useState } from "react";
import facade from "../context/apiFacade";

export default function usePlayTurn(gameId, refreshGame) {
  const [turnResult, setTurnResult] = useState(null);
  const [buttonState, setButtonState] = useState("NEUTRAL");
  const [playerAnswer, setPlayerAnswer] = useState("");
  const [answerResult, setAnswerResult] = useState(null);

  async function handlePlayTurn() {
    setAnswerResult(null);
    setPlayerAnswer("");

    try {
      const result = await facade.fetchData(
        `/games/${gameId}/turn`,
        "POST"
      );

      setTurnResult(result);

      if (result.outcome === "GO") {
        setButtonState("GO");
      } else if (result.outcome === "BAD LUCK") {
        setButtonState("BAD_LUCK");
        setTimeout(() => setButtonState("NEUTRAL"), 1500);
      }
      
      await refreshGame();



    } catch (err) {
      console.error(err);
      alert(err.message || "Kunne ikke udføre turen.");
    }
  }

  return {
    turnResult,
    setTurnResult,
    buttonState,
    setButtonState,
    playerAnswer,
    setPlayerAnswer,
    answerResult,
    setAnswerResult,
    handlePlayTurn,
  };
}
