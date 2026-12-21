import { profile } from "../data/profile.js";

export const Footer = () => {
  return (
    <footer className="mt-28 border-t border-white/10 pt-8 pb-28 text-center text-sm text-white/40 md:pb-8">
      © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind
      CSS.
    </footer>
  );
};
