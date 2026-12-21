import { projects } from "../data/projects.js";
import { ProjectCard } from "./ProjectCard.jsx";
import { Section } from "./Section.jsx";

export const Projects = () => {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </Section>
  );
};
