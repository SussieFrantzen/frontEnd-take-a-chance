
import { createContext, useContext, useState } from "react";
import facade from "./apiFacade";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [currentUser, setCurrentUser] = useState(() => {
        const savedUser = localStorage.getItem("currentUser");

        if (!facade.loggedIn() || !savedUser) {
            return null;
        }

        try {
            return JSON.parse(savedUser);
        } catch {
            return null;
        }
    });

    // Login via backend
    async function login(email, password) {
        const data = await facade.login(email, password);

        setCurrentUser(data.user);

        localStorage.setItem(
            "currentUser",
            JSON.stringify(data.user)
        );

        return data;
    }

    // Logout
    function logout() {
        facade.logout();

        setCurrentUser(null);

        localStorage.removeItem("currentUser");
    }

    // Opdater brugeroplysninger
    function updateUser(updatedUser) {
        setCurrentUser(updatedUser);

        localStorage.setItem(
            "currentUser",
            JSON.stringify(updatedUser)
        );
    }

    return (
        <AuthContext.Provider value={{
            currentUser,
            login,
            logout,
            updateUser
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
