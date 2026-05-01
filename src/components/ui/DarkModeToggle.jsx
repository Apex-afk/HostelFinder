import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

/**
 * Dark mode toggle button with smooth icon transition
 */
export default function DarkModeToggle() {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <button
      onClick={toggleDarkMode}
      className="relative p-2 rounded-xl bg-gray-100 dark:bg-dark-800 hover:bg-gray-200 
                 dark:hover:bg-dark-700 transition-all duration-300 group"
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      id="dark-mode-toggle"
    >
      <div className="relative w-5 h-5">
        <Sun
          className={`w-5 h-5 text-yellow-500 absolute inset-0 transition-all duration-300 
                      ${darkMode ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"}`}
        />
        <Moon
          className={`w-5 h-5 text-primary-400 absolute inset-0 transition-all duration-300 
                      ${darkMode ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"}`}
        />
      </div>
    </button>
  );
}
