import { lazy, Suspense } from "react";
import { useAiMode } from "../context/aiModeContext.js";
import { profile } from "../data/profile.js";
import { AiToggle } from "./AiToggle.jsx";

const AiTagline = lazy(() =>
  import("./ai/AiTagline.jsx").then((module) => ({
    default: module.AiTagline,
  })),
);

export const Hero = () => {
  const [firstLine, secondLine] = profile.titleLines;
  const { aiMode } = useAiMode();

  return (
    <section id="hero" className="pt-12 lg:pt-0">
      <AiToggle />

      <h1 className="mt-10 text-[clamp(3rem,10vw,5.5rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
        <span className="block">{firstLine}</span>
        <span className="block text-sky/40 light:text-sky/75">
          {secondLine}
        </span>
      </h1>

      {aiMode ? (
        // The invisible copy holds the space while the component loads
        <Suspense
          fallback={
            <p className="invisible mt-8 max-w-xl text-lg">
              {profile.ai_tagline}
            </p>
          }
        >
          <AiTagline text={profile.ai_tagline} />
        </Suspense>
      ) : (
        <p className="mt-8 max-w-xl text-lg text-fg/50 light:text-fg/75">
          {profile.tagline}
        </p>
      )}
    </section>
  );
};
