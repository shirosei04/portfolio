import { navLinks } from "../data/profile.js";
import { useActiveSection } from "../hooks/useActiveSection.js";

const sectionIds = navLinks.map((link) => link.href.slice(1));

export const Navbar = () => {
  const activeId = useActiveSection(sectionIds);

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-4 z-50 flex justify-center md:inset-x-auto md:top-1/2 md:right-6 md:bottom-auto md:-translate-y-1/2"
    >
      <ul className="flex gap-2 rounded-3xl border border-white/10 bg-surface/80 p-2 backdrop-blur md:flex-col ai:bg-surface/95 ai:backdrop-blur-none">
        {navLinks.map(({ label, href, Icon }) => {
          const isActive = href.slice(1) === activeId;
          return (
            <li key={href}>
              <a
                href={href}
                aria-label={label}
                aria-current={isActive ? "location" : undefined}
                title={label}
                className={`group relative flex size-16 items-center justify-center rounded-2xl transition-colors duration-300 md:size-20 ${
                  isActive
                    ? "bg-denim/40 text-olive ai:shadow-[0_0_24px_-4px_var(--color-olive)]"
                    : "text-white/60 hover:bg-denim/40 hover:text-olive"
                }`}
              >
                <Icon className="size-8 md:size-10" />

                <span
                  aria-hidden="true"
                  className={`absolute rounded-full bg-olive transition-all duration-300 max-md:-top-1 max-md:left-1/2 max-md:h-1 max-md:-translate-x-1/2 md:top-1/2 md:-left-1 md:w-1 md:-translate-y-1/2 ${
                    isActive
                      ? "opacity-100 max-md:w-6 md:h-8"
                      : "opacity-0 max-md:w-0 md:h-0"
                  }`}
                />

                <span className="pointer-events-none absolute right-full mr-3 hidden rounded-md bg-surface px-2.5 py-1 text-sm whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100 md:block">
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
