import { profile } from "../data/profile.js";
import { Section } from "./Section.jsx";
import { SocialLinks } from "./SocialLinks.jsx";

export const Contact = () => {
  return (
    <Section id="contact" title="Let's work" subtitle="Together">
      <p className="max-w-xl text-lg text-fg/60 light:text-fg/75">
        I'm open to new opportunities and collaborations. Whether you have a
        question or just want to say hi, my inbox is open.
      </p>
      <a
        href={`mailto:${profile.socials.email}`}
        className="mt-8 inline-block rounded-xl bg-olive px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-olive/85 light:text-surface"
      >
        Say hello
      </a>
      <SocialLinks className="mt-10" />
    </Section>
  );
};
