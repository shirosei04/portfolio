import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { profile } from "../data/profile.js";

const links = [
  { label: "GitHub", href: profile.socials.github, Icon: FaGithub },
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: FaLinkedin },
  {
    label: "Email",
    href: `mailto:${profile.socials.email}`,
    Icon: HiOutlineMail,
  },
];

export const SocialLinks = ({
  className = "",
  linkClassName = "text-white/50 hover:text-olive",
}) => {
  return (
    <div className={`flex gap-6 ${className}`}>
      {links.map(({ label, href, Icon }) => {
        const isExternal = href.startsWith("http");
        return (
          <a
            key={label}
            href={href}
            aria-label={label}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className={`transition-colors ${linkClassName}`}
          >
            <Icon className="size-6" />
          </a>
        );
      })}
    </div>
  );
};
