import { profile } from "../data/profile.js";
import { ContactForm } from "./ContactForm.jsx";
import { Section } from "./Section.jsx";
import { SocialLinks } from "./SocialLinks.jsx";

export const Contact = () => {
  return (
    <Section id="contact" title="Let's work" subtitle="Together">
      <p className="max-w-xl text-lg text-fg/60 light:text-fg/75">
        I'm open to new opportunities and collaborations. Whether you have a
        question or just want to say hi, my inbox is open.
      </p>
      <ContactForm />
      <p className="mt-6 text-fg/60 light:text-fg/75">
        Or you can also email me at{" "}
        <span className="select-all">{profile.socials.email}</span>
      </p>
      <SocialLinks className="mt-10" />
    </Section>
  );
};
