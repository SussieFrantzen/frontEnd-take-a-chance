import takeAChanceImage from "../assets/gameboards/take-a-chance-plade-test.png";

// Her samles alle spillepladernes billeder
const gameBoardImages = {
  2: takeAChanceImage,

  // Flere spilleplader kan tilføjes her senere:
  
};

export function getGameBoardImage(gameBoardId) {
  return gameBoardImages[gameBoardId] || null;
}