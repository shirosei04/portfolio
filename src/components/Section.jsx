import { Reveal } from "./Reveal.jsx";

export const Section = ({ id, title, subtitle, children }) => {
  return (
    <section id={id} className="scroll-mt-12 pt-28">
      <Reveal>
        <h2 className="mb-12 text-5xl leading-[0.95] font-extrabold tracking-tight uppercase md:text-6xl">
          <span className="block">{title}</span>
          <span className="block text-sky/40 light:text-sky/75">
            {subtitle}
          </span>
        </h2>
      </Reveal>
      <Reveal delay={150}>{children}</Reveal>
    </section>
  );
};
