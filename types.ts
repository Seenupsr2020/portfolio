
export interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  image: string;
  category: string;
}

export interface Skill {
  name: string;
  icon: string;
  level: number;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  image?: string;
}
