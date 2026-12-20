
import styles from '../css/ThemeToggle.module.css';
import { useTheme } from '../context/ThemeContext.jsx';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className={styles.button} onClick={toggleTheme}>
      <svg width="28" height="28" viewBox="0 0 24 24">
        {theme === 'light' ? (
          <path
            d="M20 15.5A8.5 8.5 0 0 1 8.5 4
            8.5 8.5 0 1 0 20 15.5Z"
            fill="#1b1036"
          />
        ) : (
          <g fill="#fbbf24">
            <circle cx="12" cy="12" r="5" />
            <path
              d="M12 1v3 M12 20v3 M1 12h3 M20 12h3 M4.22 4.22l2.12 2.12 M17.66 17.66l2.12 2.12 M19.78 4.22l-2.12 2.12 M6.34 17.66l-2.12 2.12"
              stroke="#fbbf24"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>
    </button>
  );
}
