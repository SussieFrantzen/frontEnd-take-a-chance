import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import facade from "../context/apiFacade";

export default function useGameData(gameId, setTurnResult) {
  const navigate = useNavigate();

  const [game, setGame] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadGame() {
      if (!facade.loggedIn()) {
        navigate("/login");
        return;
      }

      try {
        const data = await facade.fetchData(`/games/${gameId}`);

        const lastField = data.totalFields
          ? data.totalFields - 1
          : 20;

        const alreadyFinished = data.players?.some(
          (player) => player.position >= lastField
        );

        if (alreadyFinished) {
          navigate("/myGames");
          return;
        }

        setGame(data);

        if (data.activeQuestionCard) {
          setTurnResult({
            questionCard: data.activeQuestionCard,
          });
        }
      } catch (err) {
        console.error(err);
        setError(err.message || "Kunne ikke hente spillet.");
      } finally {
        setIsLoading(false);
      }
    }

    loadGame();
  }, [gameId, navigate, setTurnResult]);

  return {
    game,
    setGame,
    error,
    isLoading,
  };
}