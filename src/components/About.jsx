import { profile } from "../data/profile.js";
import { Section } from "./Section.jsx";

export const About = () => {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 md:grid-cols-3">
        <div className="space-y-4 text-lg text-gray-600 md:col-span-2">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-gray-900">Tech I work with</h3>
          <ul className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};
