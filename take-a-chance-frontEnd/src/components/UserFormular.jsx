import { useState } from "react";


const userToCreate = {
    name: "",
    email: "",
    password: ""
};

export default function UserFormular({ onSubmit }) {

    const [user, setUser] = useState({ ...userToCreate })

    function handleChange(event) {
        const { name, value } = event.target;

        setUser({
            ...user,
            [name]: value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const success = await onSubmit(user);

        if (success) {
            setUser({ ...userToCreate });
        }
    }


    return (
        <div>

            <form onSubmit={handleSubmit}>
                <label>Brugernavn</label>
                <input
                    name="name"
                    value={user.name ?? ""}
                    onChange={handleChange}
                    required
                />

                <label>Email</label>
                <input
                    name="email"
                    type="email"
                    value={user.email ?? ""}
                    onChange={handleChange}
                    required
                />

                <label>Password</label>
                <input
                    name="password"
                    type="password"
                    value={user.password ?? ""}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Opret bruger</button>

            </form>
        </div>
    );
}

