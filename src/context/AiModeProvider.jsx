import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { AiModeContext } from "./aiModeContext.js";

const STORAGE_KEY = "aiMode";

const readStoredMode = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    return false;
  }
};

export const AiModeProvider = ({ children }) => {
  const [aiMode, setAiMode] = useState(readStoredMode);
  const [isBooting, setIsBooting] = useState(false);

  // Layout effect so the attribute is in place before the view transition snapshots the new state
  useLayoutEffect(() => {
    document.documentElement.dataset.mode = aiMode ? "ai" : "minimal";
    try {
      localStorage.setItem(STORAGE_KEY, aiMode ? "on" : "off");
    } catch {
      // Storage can be unavailable (e.g. private browsing); the toggle still works for this visit
    }
  }, [aiMode]);

  const toggleAiMode = useCallback(
    (origin) => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Turning on: the boot sequence covers the screen while the site switches underneath
      if (!aiMode && !reduceMotion) {
        setIsBooting(true);
        setAiMode(true);
        return;
      }

      const update = () => flushSync(() => setAiMode((current) => !current));
      if (!document.startViewTransition || reduceMotion) {
        update();
        return;
      }

      if (origin) {
        const root = document.documentElement;
        root.style.setProperty("--reveal-x", `${origin.x}px`);
        root.style.setProperty("--reveal-y", `${origin.y}px`);
      }
      document.startViewTransition(update);
    },
    [aiMode],
  );

  const finishBoot = useCallback(() => setIsBooting(false), []);

  const value = useMemo(
    () => ({ aiMode, toggleAiMode, isBooting, finishBoot }),
    [aiMode, toggleAiMode, isBooting, finishBoot],
  );

  return (
    <AiModeContext.Provider value={value}>{children}</AiModeContext.Provider>
  );
};
