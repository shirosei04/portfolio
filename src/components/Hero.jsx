import { profile } from "../data/profile.js";
import { AiToggle } from "./AiToggle.jsx";

export const Hero = () => {
  const [firstLine, secondLine] = profile.titleLines;

  return (
    <section id="hero" className="pt-12 lg:pt-0">
      <AiToggle />

      <h1 className="mt-10 text-[clamp(3rem,10vw,5.5rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
        <span className="block">{firstLine}</span>
        <span className="block text-sky/40 light:text-sky/75">
          {secondLine}
        </span>
      </h1>

      <p className="mt-8 max-w-xl text-lg text-fg/50 light:text-fg/75">
        {profile.tagline}
      </p>
    </section>
  );
};
