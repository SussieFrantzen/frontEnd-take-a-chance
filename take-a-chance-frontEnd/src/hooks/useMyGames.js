import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import facade from "../context/apiFacade";

function useMyGames() {
  const { currentUser } = useAuth();
  const [games, setGames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchGames() {
      if (!currentUser || !facade.loggedIn()) {
        setGames([]);
        setIsLoading(false);
        return;
      }

      try {
        setError("");
        const data = await facade.fetchData("/games");
        setGames(data || []);
      } catch (err) {
        console.error("Fejl ved hentning af spil:", err);
        setError(err.message || "Kunne ikke hente dine spil.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchGames();
  }, [currentUser]);

  // Sletter et spil
  async function deleteGame(gameId) {
    try {
      await facade.fetchData(`/games/${gameId}`, "DELETE");

      setGames((previousGames) =>
        previousGames.filter((game) => game.id !== gameId)
      );

      return true;
    } catch (err) {
      console.error("Fejl ved sletning af spil:", err);
      alert(err.message || "Kunne ikke slette spillet.");
      return false;
    }
  }

  return {
    games,
    isLoading,
    error,
    deleteGame,
  };
}

export default useMyGames;
