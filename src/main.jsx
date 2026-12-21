import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "./index.css";
import { App } from "./App.jsx";
import { AiModeProvider } from "./context/AiModeProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AiModeProvider>
      <App />
    </AiModeProvider>
  </StrictMode>,
);
