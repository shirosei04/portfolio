import { FaAws } from "react-icons/fa6";
import { HiFolder, HiHome, HiMail, HiUser } from "react-icons/hi";
import {
  SiBootstrap,
  SiClaude,
  SiDocker,
  SiGit,
  SiGithub,
  SiLaravel,
  SiLivewire,
  SiMysql,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import mePhoto from "../assets/img/real.jpeg";

export const profile = {
  name: "JOHNDY SADAC",
  initials: "JS",
  photo: mePhoto,
  titleLines: ["Software", "Developer"],
  shortBio: "The only limit to creativity is your imagination",
  tagline:
    "Have a passion for building intuitive and engaging web systems. Specializes in transforming your ideas into an actual robust design.",
  ai_tagline:
    "AI has changed what one developer can build. Ideas that used to stay in our heads, we can now explore, design and bring to life. Take the cat wandering across your screen: nobody asked for it, but here it is. So, what should we build next?",
  about: [
    "I'm a full-stack software developer, with solid experience on building and maintaining enterprise web systems from database design to deployment.",
    "I specialize in PHP Laravel and work across the stack with React.js for my front-end.",
  ],
  // Brand colors are part of each logo, not the site theme. Light variants are used
  // where the main brand color is too dark to read on the dark tiles. `lightColor` replaces
  // `color` in the light theme when the logo would disappear there.
  skills: [
    { name: "PHP", category: "Language", Icon: SiPhp, color: "#8892BF" },
    {
      name: "Laravel",
      category: "PHP Framework",
      Icon: SiLaravel,
      color: "#FF2D20",
    },
    {
      name: "React",
      category: "JavaScript Library",
      Icon: SiReact,
      color: "#61DAFB",
    },
    {
      name: "Livewire",
      category: "Laravel UI Framework",
      Icon: SiLivewire,
      color: "#FB70A9",
    },
    {
      name: "PostgreSQL",
      category: "Database",
      Icon: SiPostgresql,
      color: "#6B8FEF",
    },
    { name: "MySQL", category: "Database", Icon: SiMysql, color: "#5E9AD0" },
    {
      name: "Tailwind CSS",
      category: "CSS Framework",
      Icon: SiTailwindcss,
      color: "#06B6D4",
    },
    {
      name: "Bootstrap",
      category: "CSS Framework",
      Icon: SiBootstrap,
      color: "#9B7AD8",
    },
    { name: "AWS", category: "Cloud Platform", Icon: FaAws, color: "#FF9900" },
    {
      name: "Docker",
      category: "Containers",
      Icon: SiDocker,
      color: "#2496ED",
    },
    { name: "Git", category: "Version Control", Icon: SiGit, color: "#F05032" },
    {
      name: "GitHub",
      category: "Code Hosting",
      Icon: SiGithub,
      color: "#FFFFFF",
      lightColor: "#181717",
    },
    {
      name: "Claude AI",
      category: "AI Assistant",
      Icon: SiClaude,
      color: "#D97757",
    },
  ],
  archictures: ["MVC", "SDLC", "RESTful API"],
  experience: [
    {
      role: "Software Developer",
      company: "Intellect Engineering Pte Ltd",
      period: "2024 - Present",
      highlights: [
        "Build enterprise web systems for various processes such as procurements, e-learning and asset management.",
        "Integrate third-party APIs and OAuth 2.0 authentication.",
        "Optimize backend performance and database design, as well as maintenance and upgrade of legacy systems.",
      ],
    },
  ],
  education: [
    {
      degree: "BS Computer Science",
      school: "University of Baguio",
      period: "2019 - 2024",
    },
  ],
  awards: ["3rd Place, Best Research · 16th SIT Research Presentation"],
  socials: {
    github: "https://github.com/shirosei04",
    linkedin: "https://www.linkedin.com/in/js04",
    email: "sadacj03@gmail.com",
  },
};

export const navLinks = [
  { label: "Home", href: "#top", Icon: HiHome },
  { label: "About", href: "#about", Icon: HiUser },
  { label: "Projects", href: "#projects", Icon: HiFolder },
  { label: "Contact", href: "#contact", Icon: HiMail },
];
