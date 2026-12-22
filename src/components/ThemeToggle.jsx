import { HiMoon, HiSun } from "react-icons/hi";
import { useAiMode } from "../context/aiModeContext.js";
import { useTheme } from "../context/themeContext.js";

export const ThemeToggle = () => {
  const { aiMode } = useAiMode();
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  // AI mode is set in outer space, so it's always dark
  if (aiMode) return null;

  const handleClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label="Light mode"
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      onClick={handleClick}
      className="absolute top-1 right-6 z-50 flex h-10 w-19 items-center justify-between rounded-full border border-fg/10 bg-surface/80 px-1 backdrop-blur transition-colors hover:border-fg/25 md:fixed md:top-6 md:h-12 md:w-24"
    >
      <span
        aria-hidden="true"
        className={`absolute top-1/2 left-1 size-8 -translate-y-1/2 rounded-full bg-olive transition-transform duration-300 motion-reduce:transition-none md:size-10 ${
          isLight ? "" : "translate-x-8.5 md:translate-x-11.5"
        }`}
      />
      {[
        { Icon: HiSun, isActive: isLight },
        { Icon: HiMoon, isActive: !isLight },
      ].map(({ Icon, isActive }, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={`relative flex size-8 items-center justify-center transition-colors md:size-10 ${
            isActive ? "text-ink" : "text-fg/50"
          }`}
        >
          <Icon className="size-5 md:size-6" />
        </span>
      ))}
    </button>
  );
};
