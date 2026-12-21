export const Section = ({ id, title, children }) => {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <h2 className="mb-10 flex items-center gap-4 text-3xl font-bold tracking-tight text-gray-900">
        {title}
        <span className="h-px flex-1 bg-gray-200" />
      </h2>
      {children}
    </section>
  );
};
