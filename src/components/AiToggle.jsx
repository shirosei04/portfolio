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
      className="ai-toggle group inline-flex items-center gap-3 rounded-full border border-white/10 bg-surface py-2 pr-2 pl-4 text-sm font-medium text-white/80 transition-colors hover:border-white/25 hover:text-white"
    >
      <HiSparkles className="size-4 text-olive" aria-hidden="true" />
      Maximize my potential with AI
      <span
        aria-hidden="true"
        className={`relative h-6 w-11 rounded-full transition-colors ${
          aiMode ? "bg-olive" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute top-1 left-1 size-4 rounded-full bg-white transition-transform ${
            aiMode ? "translate-x-5" : ""
          }`}
        />
      </span>
    </button>
  );
};
