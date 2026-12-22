import { useAiMode } from "../../context/aiModeContext.js";
import "./tagline.css";

const WORD_DELAY = 45; // ms between words

export const AiTagline = ({ text }) => {
  const { isBooting } = useAiMode();
  const sentences = text.split(/(?<=[.?!])\s+/);
  const closing = sentences.pop();
  const words = sentences.join(" ").split(" ");

  return (
    <div
      // Held until the boot screen is gone, otherwise the reveal plays unseen behind it
      className={`ai-tagline relative mt-8 max-w-xl pl-6 ${isBooting ? "is-waiting" : ""}`}
      style={{ "--closing-delay": `${words.length * WORD_DELAY + 300}ms` }}
    >
      <span
        aria-hidden="true"
        className="ai-tagline-line absolute inset-y-0 left-0 w-1 rounded-full bg-linear-to-b from-olive via-sage to-sky"
      />
      <p className="text-lg font-medium text-fg/85">
        {words.map((word, index) => (
          <span
            key={index}
            className="ai-tagline-word"
            style={{ animationDelay: `${index * WORD_DELAY}ms` }}
          >
            {word}{" "}
          </span>
        ))}
      </p>
      <p className="ai-tagline-closing mt-4 bg-linear-to-r from-olive to-sky bg-clip-text text-2xl font-bold text-transparent">
        {closing}
      </p>
    </div>
  );
};
