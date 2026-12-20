
import { useParams, useNavigate } from "react-router";
import { useState, useCallback, useEffect } from "react";

import usePlayTurn from "../hooks/usePlayTurn";
import useGameData from "../hooks/useGameData";
import useGameActions from "../hooks/useGameActions";

import PlayersGrid from "../components/game/PlayersGrid";
import TurnResult from "../components/game/TurnResult";
import WinnerBanner from "../components/game/WinnerBanner";
import GameBoard from "../components/game/GameBoard";
import GameServicePanel from "../components/game/GameServicePanel";

import "../css/Stylesheet.css";
import styles from "../css/game.module.css";

import { getGameButtonConfig } from "../util/gameButtonConfig";
import facade from "../context/apiFacade";

export default function Game() {
  const { gameId } = useParams();
  const navigate = useNavigate();

  // Styrer om spørgsmålsresultatet stadig vises
  const [showAnswerResult, setShowAnswerResult] = useState(false);

  // Gemmer eventuelt aktivt spørgsmålskort fra indlæsningen
  const [initialTurnResult, setInitialTurnResult] = useState(null);

  // Hent spillet
  const {
    game,
    setGame,
    error,
    isLoading,
  } = useGameData(gameId, setInitialTurnResult);

  // Central metode til opdatering af spillet
  const refreshGame = useCallback(async () => {
    try {
      const updatedGame = await facade.fetchData(
        `/games/${gameId}`
      );

      if (!updatedGame) {
        throw new Error("Kunne ikke hente det opdaterede spil.");
      }

      setGame({
        ...updatedGame,
        players: [...(updatedGame.players || [])],
        fields: [...(updatedGame.fields || [])],
      });

      console.log("DISPLAY OPDATERET:", updatedGame);

      return updatedGame;

    } catch (err) {
      console.error("Fejl ved opdatering af spillet:", err);
      throw err;
    }
  }, [gameId, setGame]);


  // Tur-logik
  const {
    turnResult,
    setTurnResult,
    buttonState,
    setButtonState,
    playerAnswer,
    setPlayerAnswer,
    answerResult,
    setAnswerResult,
    handlePlayTurn,
  } = usePlayTurn(gameId, refreshGame);

  // Genopret aktivt spørgsmålskort efter indlæsning
  useEffect(() => {
    if (initialTurnResult) {
      setTurnResult(initialTurnResult);
    }
  }, [initialTurnResult, setTurnResult]);


  // Handlinger
  const {
    handleAnswerSubmit,
    handleCompleteFateCard,
    handleSaveAndExit,
  } = useGameActions({
    gameId,
    playerAnswer,
    turnResult,
    setAnswerResult,
    setButtonState,
    setTurnResult,
    setGame,
    setShowAnswerResult,
    refreshGame,

  });

  // Lukker kun resultatvisningen
  function handleCloseResult() {
    setShowAnswerResult(false);
    setAnswerResult(null);
    setPlayerAnswer("");
    setTurnResult(null);
  }



  // Loading og fejl
  if (isLoading) {
    return <p className="page-title">Indlæser spil...</p>;
  }

  if (error) {
    return <p className="page-title">❌ {error}</p>;
  }

  if (!game) return null;

  // Spillets status
  const lastFieldIndex = game.totalFields - 1;

  const winner = game.players?.find(
    (player) => player.position >= lastFieldIndex
  );

  const waitingForAction =
    (Boolean(turnResult?.questionCard) && !answerResult) ||
    Boolean(turnResult?.fateCard) || showAnswerResult;

  const { buttonClass, buttonText } =
    getGameButtonConfig(buttonState, styles);



  return (
    <div className={`page-container ${styles.gamePage}`}>

      <h1 className="page-title">
        {game.boardName || "Spilleplade"}
      </h1>

      <div className={styles.gameLayout}>

        {/* SPILLERSTATUS */}
        <aside className={styles.playersColumn}>
          <PlayersGrid
            players={game.players}
            currentPlayerIndex={game.currentPlayerIndex}
            lastFieldIndex={lastFieldIndex}
          />
        </aside>

        {/* SPILLEPLADE */}
        <main className={styles.boardColumn}>

          <div className={styles.winnerOverlay}>
            <WinnerBanner
              winner={winner}
              onBack={() => navigate("/myGames")}
            />
          </div>

          <div className={styles.boardStage}>

            <GameBoard
              gameBoardId={game.gameBoardId}
              fields={game.fields}
              players={game.players}
              currentPlayerId={game.players?.[game.currentPlayerIndex]?.id}
            />

            <div className={styles.turnResultOverlay}>
              <TurnResult
                turnResult={turnResult}
                answerResult={answerResult}
                playerAnswer={playerAnswer}
                setPlayerAnswer={setPlayerAnswer}
                onAnswerSubmit={handleAnswerSubmit}
                onCompleteFateCard={handleCompleteFateCard}
                onClose={handleCloseResult}
                showAnswerResult={showAnswerResult}

                displayMode="cards"
              />
            </div>

          </div>
        </main>

        {/* SPILHANDLINGER */}
        <GameServicePanel
          turnResult={turnResult}
          onPlayTurn={handlePlayTurn}
          buttonClass={buttonClass}
          buttonText={buttonText}
          waitingForAction={waitingForAction}
          winner={winner}
          onSaveAndExit={handleSaveAndExit}
        />

      </div>
    </div>
  );
}
