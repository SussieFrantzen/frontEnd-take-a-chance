
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Playerformular from "../components/Playerformular";
import GameDisplay from "../components/GameDisplay";
import facade from "../context/apiFacade";
import "../css/Stylesheet.css";
import styles from "../css/games.module.css";
import imageTakeAChance from "../assets/gameboards/take-a-chance-plade-test.png";



const DEFAULT_GAMES = [
  {
    id: 1,
    name: "Take a Chance",
    description:
      "Føler du dig heldig? Så besøg den mystiske sandsynlighedsø. Hvor held er din bedste ven, når det kommer til øens mange udfordringer.",
    image: imageTakeAChance,
  },

];



export default function Games() {
  const navigate = useNavigate();

  const [availableGames, setAvailableGames] = useState(DEFAULT_GAMES);
  const [selectedGame, setSelectedGame] = useState(null);

  const [gameBoards, setGameBoards] = useState([]);
  const [selectedBoardId, setSelectedBoardId] = useState("");

  const [numberOfPlayers, setNumberOfPlayers] = useState(1);
  const [players, setPlayers] = useState([
    { name: "", age: "", isSelf: false, pieceId: "" },
  ]);

  const [statusMessage, setStatusMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Prøver at hente spil fra backend;
  useEffect(() => {
    async function loadGames() {
      try {
        const data = await facade.fetchData("/game-selection/names");
        if (data && data.length > 0) {
          setAvailableGames(
            data.map((g) => {
              const defaultGame = DEFAULT_GAMES.find(
                (game) => game.id === g.id
              );

              return {
                ...defaultGame,
                ...g,
                image: defaultGame?.image || null,
              };

            })
          );
        }
      } catch (err) {
        console.warn("Bruger standard-spil, da /game-selection/names fejlede:", err);
      }
    }

    loadGames();
  }, []);

  // Når du klikker på spilkortet -> hent spillepladerne for spillet
  async function handleSelectGame(game) {
    setSelectedGame(game);
    setSelectedBoardId("");
    setGameBoards([]);
    setStatusMessage("");

    try {
      const boards = await facade.fetchData(
        `/game-selection/boards?gameNameId=${game.id}`
      );
      setGameBoards(boards || []);

      if (boards && boards.length > 0) {
        setSelectedBoardId(boards[0].id);
      } else {
        setStatusMessage("Ingen spilleplader fundet i databasen for dette spil.");
      }
    } catch (err) {
      console.error("Kunne ikke hente spilleplader:", err);
      setStatusMessage(`❌ Kunne ikke hente spilleplader: ${err.message}`);
    }
  }

  function handleNumberOfPlayers(event) {
    const number = Number(event.target.value);
    setNumberOfPlayers(number);

    setPlayers((currentPlayers) =>
      Array.from({ length: number }, (_, index) =>
        currentPlayers[index] || {
          name: "",
          age: "",
          isSelf: false,
          pieceId: "",
        }
      )
    );
  }

  function handlePlayerChange(index, updatedPlayer) {
    setPlayers((currentPlayers) =>
      currentPlayers.map((player, playerIndex) =>
        playerIndex === index ? updatedPlayer : player
      )
    );
  }

  async function createGame() {
    setStatusMessage("");

    if (!facade.loggedIn()) {
      setStatusMessage("Du skal være logget ind for at oprette et spil.");
      navigate("/login");
      return;
    }

    if (!selectedGame || !selectedBoardId) {
      setStatusMessage("Du skal vælge et spil og en spilleplade.");
      return;
    }

    for (const player of players) {
      if (!player.name.trim()) {
        setStatusMessage("Alle deltagere skal have et navn.");
        return;
      }

      const age = Number(player.age);
      if (!age || age < 6 || age > 120) {
        setStatusMessage("Spillerens alder skal være mellem 6 og 120 år.");
        return;
      }
    }

    setIsLoading(true);
    setStatusMessage("Opretter spil og forbereder spørgsmålskort...");

    try {
      const requestBody = {
        gameBoardId: Number(selectedBoardId),
        players: players.map((player) => ({
          name: player.name.trim(),
          age: Number(player.age),
          pieceId: player.pieceId || null,
        })),
      };

      const savedGame = await facade.fetchData("/games", "POST", requestBody);

      setStatusMessage("✅ Spillet er oprettet! Sender dig ind i spillet...");

      setTimeout(() => {
        navigate(`/game/${savedGame.id}`);
      }, 1000);
    } catch (error) {
      console.error("Fejl ved oprettelse af spil:", error);
      setStatusMessage(`❌ ${error.message || "Kunne ikke oprette spillet."}`);
    } finally {
      setIsLoading(false);
    }
  }

  const isSelfSelected = players.some((player) => player.isSelf);

  return (
    <div className="page-container">
      <h1 className="page-title">Vælg spil</h1>

      <div className={styles.gamesContainer}>
        {availableGames.map((game) => (
          <GameDisplay
            key={game.id}
            game={game}
            isSelected={selectedGame?.id === game.id}
            onSelect={() => handleSelectGame(game)}
          />
        ))}
      </div>

      {statusMessage && !selectedGame && (
        <p style={{ textAlign: "center", fontWeight: "bold" }}>{statusMessage}</p>
      )}

      {selectedGame && (
        <div className={`box ${styles.registreBox}`}>
          <h2 className="page-title">Du har valgt: {selectedGame.name}</h2>

          <div className={styles.selectGroup}>
            <label htmlFor="gameBoard">Vælg spilleplade / emne</label>
            <select
              id="gameBoard"
              value={selectedBoardId}
              onChange={(e) => setSelectedBoardId(e.target.value)}
            >
              {gameBoards.length === 0 && (
                <option value="">Ingen spilleplader fundet</option>
              )}
              {gameBoards.map((board) => (
                <option key={board.id} value={board.id}>
                  {board.boardName} ({board.subject} - {board.boardLength})
                </option>
              ))}
            </select>
          </div>

          <div className={styles.selectGroup}>
            <label htmlFor="numberOfPlayers">Antal spillere</label>
            <select
              id="numberOfPlayers"
              value={numberOfPlayers}
              onChange={handleNumberOfPlayers}
            >
              <option value={1}>1 spiller</option>
              <option value={2}>2 spillere</option>
              <option value={3}>3 spillere</option>
              <option value={4}>4 spillere</option>
            </select>
          </div>

          <h2>Deltagere</h2>

          <div className={styles.playersList}>
            {players.map((player, index) => (
              <Playerformular
                key={index}
                playerNumber={index + 1}
                player={player}
                isSelfSelected={isSelfSelected}
                takenPieceIds={players
                  .filter((_, i) => i !== index)
                  .map((p) => p.pieceId)
                  .filter(Boolean)}
                onChange={(updatedPlayer) =>
                  handlePlayerChange(index, updatedPlayer)
                }
              />
            ))}
          </div>

          <button
            type="button" className={styles.submitButton}
            onClick={createGame}
            disabled={isLoading || !selectedBoardId}
          >
            {isLoading ? "Opretter spil..." : "Opret spil"}
          </button>

          {statusMessage && (
            <p
              style={{
                marginTop: "15px",
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              {statusMessage}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
