export const Section = ({ id, title, subtitle, children }) => {
  return (
    <section id={id} className="scroll-mt-12 pt-28">
      <h2 className="mb-12 text-5xl leading-[0.95] font-extrabold tracking-tight uppercase md:text-6xl">
        <span className="block">{title}</span>
        <span className="block text-sky/40">{subtitle}</span>
      </h2>
      {children}
    </section>
  );
};
