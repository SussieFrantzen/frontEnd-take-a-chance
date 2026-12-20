import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import facade from "../context/apiFacade";

export default function Profile() {

    const { currentUser, updateUser } = useAuth();

    const [age, setAge] = useState(
        currentUser?.age ?? ""
    );

    const [message, setMessage] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            const savedUser = await facade.fetchData(
                "/users/me",
                "PATCH",
                {
                    age: Number(age)
                }
            );

            updateUser(savedUser);

            setAge(savedUser.age);
            setMessage("Din alder er blevet gemt!");

        } catch (error) {
            console.error("Fejl ved opdatering af alder:", error);
            setMessage(error.message || "Der opstod en fejl. Prøv igen.");
        }
    }

    if (!currentUser) {
        return <p>Du skal være logget ind for at se din profil.</p>;
    }

    return (
        <div className="box">
            <h1>Din profil</h1>

            <p>Brugernavn: {currentUser.username}</p>
            <p>Email: {currentUser.email}</p>
            <p>Alder: {currentUser.age ?? "Ikke angivet"}</p>

            <h3>Tilføj /rediger alder</h3>

            <form onSubmit={handleSubmit}>

                <label htmlFor="age">Alder</label>

                <input 
                    type="number"
                    id="age"
                    value={age}
                    onChange={(event) => setAge(event.target.value)}
                    min="1"
                    max="120"
                    required
                />

                <button className="button-Style" type="submit">
                    Gem
                </button>

            </form>

            {message && <p>{message}</p>}
        </div>
    );
}
