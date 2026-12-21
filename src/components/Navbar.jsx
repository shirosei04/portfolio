import { navLinks } from "../data/profile.js";

export const Navbar = () => {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-4 z-50 flex justify-center md:inset-x-auto md:top-1/2 md:right-6 md:bottom-auto md:-translate-y-1/2"
    >
      <ul className="flex gap-2 rounded-3xl border border-white/10 bg-surface/80 p-2 backdrop-blur md:flex-col">
        {navLinks.map(({ label, href, Icon }) => (
          <li key={href}>
            <a
              href={href}
              aria-label={label}
              title={label}
              className="group relative flex size-16 items-center justify-center rounded-2xl text-white/60 transition-colors hover:bg-denim/40 hover:text-olive md:size-20"
            >
              <Icon className="size-8 md:size-10" />

              <span className="pointer-events-none absolute right-full mr-3 hidden rounded-md bg-surface px-2.5 py-1 text-sm whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100 md:block">
                {label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
