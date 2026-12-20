import { useState } from "react";
import { Outlet, Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from './ThemeToggle';
import "../css/Stylesheet.css";


export default function Layout() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate("/");
  }

  return (
    <>
      <nav className="navbar">
        <div className="top-menu">
          <Link to="/" className="nav-link">Home</Link>
        </div>
        <div className="top-account">
          <ThemeToggle />

          {currentUser ? (
            <>
              <div className="dropdown-container">
                <button onClick={() => setMenuOpen(!menuOpen)}>
                  Menu {menuOpen ? "▲" : "▼"}
                </button>

                {menuOpen && (
                  <div className="dropdown-menu">
                    <Link
                      to="/profile"
                      className="nav-link"
                      onClick={() => setMenuOpen(false)}
                    >
                      Din profil
                    </Link>

                    <Link
                      to="/ChooseGame"
                      className="nav-link"
                      onClick={() => setMenuOpen(false)}
                    >
                      Vælg spil
                    </Link>

                    <Link
                      to="/myGames"
                      className="nav-link"
                      onClick={() => setMenuOpen(false)}
                    >
                      Dine aktuelle spil
                    </Link>
                  </div>
                )}
              </div>

              <button className="logout-button" onClick={handleLogout} >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/createAccount" className="nav-link">Opret bruger</Link>
            </>
          )}
        </div>

      </nav>

      <main >
        <Outlet />
      </main>

      <footer></footer>
    </>
  );
}
