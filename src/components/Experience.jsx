import { profile } from "../data/profile.js";
import { Section } from "./Section.jsx";

export const Experience = () => {
  return (
    <Section id="experience" title="Experience" subtitle="& Education">
      <ol className="space-y-10 border-l border-teal/40 pl-6">
        {profile.experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[1.85rem] size-3 rounded-full bg-olive"
            />
            <p className="text-sm font-medium text-sage uppercase">
              {job.period}
            </p>
            <h3 className="mt-1 text-xl font-semibold">
              {job.role}
              <span className="text-fg/50 light:text-fg/75">
                {" "}
                @ {job.company}
              </span>
            </h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-fg/60 marker:text-teal light:text-fg/75">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {profile.education.map((item) => (
          <div
            key={item.degree}
            className="rounded-2xl border border-fg/5 bg-surface p-6"
          >
            <p className="text-sm font-medium text-sage uppercase">
              {item.period}
            </p>
            <h3 className="mt-1 text-lg font-semibold">{item.degree}</h3>
            <p className="text-fg/50 light:text-fg/75">{item.school}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};
