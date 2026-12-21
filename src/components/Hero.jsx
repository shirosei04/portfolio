export const Hero = () => {
  return (
    <section
      id="hero"
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <p className="text-lg text-gray-500">Hi, I'm</p>
      <h1 className="mt-2 text-5xl font-bold md:text-7xl">Johndy Sadac</h1>
      <h2 className="mt-4 text-2xl text-blue-600 md:text-3xl">
        Software Developer
      </h2>
      <p className="mt-6 max-w-xl text-gray-600">
        I build clean, fast web apps with React.
      </p>

      <div className="mt-8 flex gap-4">
        <a
          href="#projects"
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
        >
          View my work
        </a>
        <a
          href="#contact"
          className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-100"
        >
          Contact me
        </a>
      </div>
    </section>
  );
};
