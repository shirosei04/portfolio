import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import { revealTransition } from "../utils/revealTransition.js";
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

      revealTransition(() => setAiMode((current) => !current), origin);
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
