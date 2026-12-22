import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import { revealTransition } from "../utils/revealTransition.js";
import { ThemeContext } from "./themeContext.js";

const STORAGE_KEY = "theme"; // also read by the inline script in index.html

const readStoredTheme = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(readStoredTheme);

  // Layout effect so the attribute is in place before the view transition snapshots the new state
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage can be unavailable (e.g. private browsing); the toggle still works for this visit
    }
  }, [theme]);

  const toggleTheme = useCallback((origin) => {
    revealTransition(
      () => setTheme((current) => (current === "light" ? "dark" : "light")),
      origin,
    );
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
