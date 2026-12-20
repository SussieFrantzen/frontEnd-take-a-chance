import "../css/Stylesheet.css";
export default function GameDisplay({ game, isSelected, onSelect }) {

    return (
        <div
            className={`game-display ${isSelected ? "selected" : ""}`}
            onClick={onSelect}
        >
            {game.image ? (
                <img
                    src={game.image}
                    alt={game.name}
                    className="game-display-image"
                />
            ) : (
                <div className="game-display-image" />
            )}

            <div className="game-display-content">
                <h3>{game.name}</h3>

                <p>{game.description}</p>

                <button className="button-Style" type="button">
                    {isSelected ? "Valgt" : "Vælg"}
                </button>
            </div>
        </div>
    );
}
