
import { useAuth } from "../context/AuthContext";
import styles from "../css/pieces.module.css";
import kevin from "../assets/pieces/kevin.png";
import lemuren from "../assets/pieces/lemuren.png";
import lennart from "../assets/pieces/lennart.png";
import odder from "../assets/pieces/odder.png";

const pieces = [
  { id: "kevin", image: kevin, name: "Kevin" },
  { id: "lemuren", image: lemuren, name: "Lemuren" },
  { id: "lennart", image: lennart, name: "Lennart" },
  { id: "odder", image: odder, name: "Odder" },
];

export default function Playerformular({
  playerNumber,
  player,
  onChange,
  isSelfSelected,
  takenPieceIds = [],
}) {
  const { currentUser } = useAuth();

  function handleSelfParticipation(event) {
    if (event.target.checked && currentUser) {
      const userName = currentUser.name || currentUser.username || "";
      const userAge = currentUser.age ?? "";

      onChange({
        ...player,
        name: userName,
        age: userAge,
        isSelf: true,
      });
    } else {
      onChange({
        ...player,
        name: "",
        age: "",
        isSelf: false,
      });
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;

    onChange({
      ...player,
      [name]: value,
    });
  }

  const hasSavedAge = Boolean(currentUser?.age);

  return (
    <div>
      <h3>Deltager {playerNumber}</h3>

      {playerNumber === 1 && currentUser && (
        <label>
          <input
            type="checkbox"
            checked={player.isSelf}
            disabled={isSelfSelected && !player.isSelf}
            onChange={handleSelfParticipation}
          />
          Jeg deltager selv
        </label>
      )}

      <div>
        <label>Navn</label>
        <input
          type="text"
          name="name"
          value={player.name}
          onChange={handleChange}
          disabled={player.isSelf}
          required
        />
      </div>

      <div>
        <label>Alder</label>
        <input
          type="number"
          name="age"
          value={player.age}
          onChange={handleChange}
          disabled={player.isSelf && hasSavedAge}
          min="6"
          max="120"
          required
        />
      </div>

      <div>
        <h4>Vælg spillebrik (valgfrit)</h4>

        <div className={styles.pieceSelection}>
          {pieces.map((piece) => {
            const isTaken = takenPieceIds.includes(piece.id);
            const isSelected = player.pieceId === piece.id;

            return (
              <button
                key={piece.id}
                type="button"
                disabled={isTaken && !isSelected}
                onClick={() =>
                  onChange({
                    ...player,
                    pieceId: isSelected ? null : piece.id,
                  })
                }
                className={[
                  styles.pieceOption,
                  isSelected && styles.pieceSelected,
                  isTaken && !isSelected && styles.pieceTaken,
                ]
                  .filter(Boolean)
                  .join(" ")}


                title={piece.name}
              >
                <img
                  src={piece.image}
                  alt={piece.name}
                  width="65"
                  height="65"
                />

                <span>{piece.name}</span>
              </button>
            );
          })}
        </div>

  
      </div>
    </div>
  );
}
