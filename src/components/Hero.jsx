import { profile } from "../data/profile.js";
import { SocialLinks } from "./SocialLinks.jsx";

export const Hero = () => {
  return (
    <section
      id="hero"
      className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 pt-20"
    >
      <p className="font-mono text-sm text-blue-600">Hi, my name is</p>
      <h1 className="mt-3 text-5xl font-bold tracking-tight text-gray-900 md:text-7xl">
        {profile.name}
      </h1>
      <h2 className="mt-3 text-3xl font-semibold text-gray-500 md:text-5xl">
        {profile.title}
      </h2>
      <p className="mt-6 max-w-xl text-lg text-gray-600">{profile.tagline}</p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          View my work
        </a>
        <a
          href="#contact"
          className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition-colors hover:border-blue-600 hover:text-blue-600"
        >
          Contact me
        </a>
      </div>

      <SocialLinks className="mt-10" />
    </section>
  );
};
