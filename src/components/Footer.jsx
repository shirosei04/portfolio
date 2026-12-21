import { profile } from "../data/profile.js";

export const Footer = () => {
  return (
    <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind
      CSS.
    </footer>
  );
};
