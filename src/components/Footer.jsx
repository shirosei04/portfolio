import { profile } from "../data/profile.js";

export const Footer = () => {
  return (
    <footer className="mt-28 border-t border-fg/10 pt-8 pb-28 text-center text-sm text-fg/40 light:text-fg/75">
      © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind
      CSS.
    </footer>
  );
};
