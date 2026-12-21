import { profile } from "../data/profile.js";
import { Section } from "./Section.jsx";
import { SocialLinks } from "./SocialLinks.jsx";

export const Contact = () => {
  return (
    <Section id="contact" title="Get in touch">
      <div className="max-w-xl">
        <p className="text-lg text-gray-600">
          I'm open to new opportunities and collaborations. Whether you have a
          question or just want to say hi, my inbox is open.
        </p>
        <a
          href={`mailto:${profile.socials.email}`}
          className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          Say hello
        </a>
        <SocialLinks className="mt-10" />
      </div>
    </Section>
  );
};
