import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";

export const ProjectCard = ({ title, description, tech, repo, live }) => {
  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      <p className="mt-3 flex-1 text-gray-600">{description}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {tech.map((item) => (
          <li key={item} className="font-mono text-xs text-gray-500">
            {item}
          </li>
        ))}
      </ul>

      {(repo || live) && (
        <div className="mt-5 flex gap-4">
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-blue-600"
            >
              <FaGithub className="size-4" /> Code
            </a>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-blue-600"
            >
              <HiOutlineExternalLink className="size-4" /> Live demo
            </a>
          )}
        </div>
      )}
    </article>
  );
};
