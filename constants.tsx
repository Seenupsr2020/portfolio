
import { Project, Skill, Certification } from './types';

export const PERSONAL_INFO = {
  name: "Seenivasaperumal G",
  role: "Website Developer",
  email: "seenupsr2020@gmail.com",
  phone: "+91 8428470009",
  location: "Srivilliputtur, Tamil Nadu",
  github: "github.com/Seenupsr2020",
  linkedin: "linkedin.com/in/g-seenivasa-perumal-783147266",
  canva: "#"
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    name: "Ratan Stores",
    description: "A comprehensive E-commerce platform featuring dynamic product listings and seamless checkout.",
    technologies: ["WordPress", "WooCommerce", "CSS"],
    liveUrl: "https://ratanstores.com/",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800&auto=format&fit=crop",
    category: "E-commerce"
  },
  {
    id: 2,
    name: "Sree Sudarsana Milk Kova",
    description: "A modern business website for a traditional dairy product manufacturer with online ordering capabilities.",
    technologies: ["WordPress", "PHP", "Elementor"],
    liveUrl: "https://sreesudarsanamilkkova.com/",
    image: "https://images.unsplash.com/photo-1550583760-5868b0dd3f71?q=80&w=800&auto=format&fit=crop",
    category: "Business"
  },
  {
    id: 3,
    name: "VJ Rack",
    description: "Industrial website focused on inventory management solutions and industrial shelving systems.",
    technologies: ["HTML5", "CSS3", "Bootstrap"],
    liveUrl: "https://vjrack.com/",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
    category: "Industrial"
  },
  {
    id: 4,
    name: "Thangam Crackers",
    description: "High-performance catalog website for seasonal crackers with real-time stock updates.",
    technologies: ["HTML", "JavaScript", "PHP"],
    liveUrl: "https://thangamcrackers.in/",
    image: "https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?q=80&w=800&auto=format&fit=crop",
    category: "E-commerce"
  },
  {
    id: 5,
    name: "Technonut",
    description: "Sleek corporate presence with service portfolios and lead generation systems.",
    technologies: ["WordPress", "Bootstrap"],
    liveUrl: "https://technonut.in/",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    category: "Corporate"
  },
  {
    id: 6,
    name: "Uddha",
    description: "Brand identity website featuring high-end animations and premium UI/UX design.",
    technologies: ["HTML", "CSS", "JS"],
    liveUrl: "https://uddha.in/",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop",
    category: "Branding"
  }
];

export const SKILLS: Skill[] = [
  { name: "Html", icon: "html", level: 100 },
  { name: "Css", icon: "css", level: 100 },
  { name: "Javascript", icon: "js", level: 100 },
  { name: "Json", icon: "json", level: 100 },
  { name: "Bootstrap", icon: "bs", level: 100 },
  { name: "Wordpress", icon: "wp", level: 100 },
  { name: "Mysql", icon: "sql", level: 100 }
];

export const EDUCATION = [
  {
    degree: "B.E Cse",
    school: "P.S.R Engineering College",
    period: "2020 – 2024",
    location: "Sivakasi"
  },
  {
    degree: "HSE",
    school: "Thiyagaraja Higher Secondary School",
    period: "2019 – 2020",
    location: "Srivilliputtur"
  },
  {
    degree: "SSLC",
    school: "Thiyagaraja Higher Secondary School",
    period: "2017 – 2018",
    location: "Srivilliputtur"
  }
];

export const CERTIFICATIONS: Certification[] = [
  { title: "Front End Development Certificate", issuer: "Tuticorin Internship", date: "2024" },
  { title: "B.E. Computer Science Degree", issuer: "P.S.R Engineering College", date: "2024" }
];
