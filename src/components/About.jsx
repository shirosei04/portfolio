import { profile } from "../data/profile.js";
import { Section } from "./Section.jsx";

export const About = () => {
  return (
    <Section id="about" title="About" subtitle="Me">
      <div className="space-y-4 text-lg text-fg/60 light:text-fg/75">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <h3 className="mt-10 mb-4 text-sm font-medium text-sage uppercase">
        Tech I work with
      </h3>
      <ul className="grid gap-2 sm:grid-cols-2">
        {profile.skills.map(
          ({ name, category, Icon, color, lightColor = color }) => (
            <li
              key={name}
              className="flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-surface"
            >
              <span
                className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-[color-mix(in_srgb,var(--brand)_30%,transparent)] bg-[color-mix(in_srgb,var(--brand)_16%,var(--color-surface))] [--brand:var(--brand-dark)] light:[--brand:var(--brand-light)]"
                style={{ "--brand-dark": color, "--brand-light": lightColor }}
              >
                <Icon
                  className="size-8 text-(--brand) light:text-[color-mix(in_srgb,var(--brand)_80%,var(--color-fg))]"
                  aria-hidden="true"
                />
              </span>
              <span>
                <span className="block text-lg font-semibold">{name}</span>
                <span className="block text-fg/50 light:text-fg/75">
                  {category}
                </span>
              </span>
            </li>
          ),
        )}
      </ul>
    </Section>
  );
};
