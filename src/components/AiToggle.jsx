import { HiSparkles } from "react-icons/hi";
import { useAiMode } from "../context/aiModeContext.js";

export const AiToggle = () => {
  const { aiMode, toggleAiMode } = useAiMode();

  const handleClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    toggleAiMode({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={aiMode}
      onClick={handleClick}
      className="ai-toggle group inline-flex items-center gap-3 rounded-full py-2.5 pr-3 pl-5 text-sm font-semibold text-fg sm:text-base"
    >
      <HiSparkles
        className="ai-toggle-icon size-5 text-olive"
        aria-hidden="true"
      />
      {aiMode ? "Go Minimalist" : "Maximize potential with AI"}
      <span
        aria-hidden="true"
        className={`relative h-6 w-11 rounded-full transition-colors ${
          aiMode ? "bg-olive" : "bg-fg/15"
        }`}
      >
        <span
          className={`ai-toggle-knob absolute top-1 left-1 size-4 rounded-full bg-white transition-transform ${
            aiMode ? "translate-x-5" : ""
          }`}
        />
      </span>
    </button>
  );
};
