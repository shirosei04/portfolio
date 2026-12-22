import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";

export const ProjectCard = ({ title, description, tech, repo, live }) => {
  return (
    <article className="rounded-2xl border border-fg/5 bg-surface p-7 transition-colors hover:border-sky/40">
      <h3 className="text-2xl font-semibold">{title}</h3>
      <p className="mt-3 text-fg/50 light:text-fg/75">{description}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {tech.map((item) => (
          <li
            key={item}
            className="rounded-md bg-denim/30 px-2.5 py-1 text-xs font-medium text-sky light:text-sage"
          >
            {item}
          </li>
        ))}
      </ul>

      {(repo || live) && (
        <div className="mt-6 flex gap-5">
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-fg/70 hover:text-olive"
            >
              <FaGithub className="size-4" /> Code
            </a>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-fg/70 hover:text-olive"
            >
              <HiOutlineExternalLink className="size-4" /> Live demo
            </a>
          )}
        </div>
      )}
    </article>
  );
};
