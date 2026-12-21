import { createContext, useContext } from "react";

export const AiModeContext = createContext(null);

export const useAiMode = () => {
  const context = useContext(AiModeContext);
  if (!context) {
    throw new Error("useAiMode must be used inside <AiModeProvider>");
  }
  return context;
};
