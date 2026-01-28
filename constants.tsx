
import { Project, Skill, Experience, Education } from './types';

export const PROJECTS: Project[] = [
  {
    title: "Trade Bite",
    description: "A global food trading platform built with the MERN stack. Showcases products like dehydrated onion and onion powder with an inquiry system and secure authentication.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Email Integration"],
    link: "https://tradebite.in",
    image: "https://picsum.photos/seed/trade/800/600"
  },
  {
    title: "Rakt",
    description: "Blood donation and request platform. Connects users with nearby blood banks featuring real-time availability checks and intuitive request forms.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB", "Auth"],
    image: "https://picsum.photos/seed/rakt/800/600"
  }
];

export const SKILLS: Skill[] = [
  { name: "HTML5", category: "Core Web", icon: "fa-brands fa-html5" },
  { name: "CSS3", category: "Core Web", icon: "fa-brands fa-css3-alt" },
  { name: "JavaScript", category: "Core Web", icon: "fa-brands fa-js" },
  { name: "React.js", category: "MERN Stack", icon: "fa-brands fa-react" },
  { name: "Node.js", category: "MERN Stack", icon: "fa-brands fa-node-js" },
  { name: "Express.js", category: "MERN Stack", icon: "fa-solid fa-server" },
  { name: "MongoDB", category: "MERN Stack", icon: "fa-solid fa-database" },
  { name: "REST APIs", category: "Product Skills", icon: "fa-solid fa-gears" },
  { name: "JWT Auth", category: "Product Skills", icon: "fa-solid fa-lock" },
  { name: "Git & GitHub", category: "Product Skills", icon: "fa-brands fa-github" }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Intern - MERN Stack Developer",
    company: "Izonnent Web Solution Pvt. Ltd.",
    duration: "July 2025 - Present",
    location: "Chikhli, Gujarat",
    description: [
      "Developed an e-commerce project named Rakt using the MERN stack.",
      "Worked on various aspects including real-time updates, order tracking, and user authentication."
    ]
  }
];

export const EDUCATIONS: Education[] = [
  {
    degree: "Bachelor of Engineering",
    institution: "S S Agrawal College, Navsari",
    location: "Navsari, Gujarat (GTU)"
  },
  {
    degree: "Higher Secondary High School",
    institution: "BAPS Swaminarayan Vidyamandir",
    location: "Valsad, Gujarat (GSEB)"
  }
];
