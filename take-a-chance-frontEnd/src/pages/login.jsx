
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import styles from "../css/login.module.css";

export default function Login() {

    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate();

    function handleChange(event) {
        const { name, value } = event.target;

        setUser({
            ...user,
            [name]: value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        try {
            await login(user.email, user.password);

            navigate("/");
            alert("Du er nu logget ind!");

        } catch (error) {
            console.error(error);
            setError(error.message || "Der opstod en fejl ved login.");
        }
    }

     return (
    <div className={styles.pageWrapper}>
      <div className={styles.loginBox}>
        <h1>Login</h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Indtast email"
              value={user.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Indtast password"
              value={user.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Log ind
          </button>

          {error && <p className={styles.errorMessage}>{error}</p>}
        </form>
      </div>
    </div>
  );
}
