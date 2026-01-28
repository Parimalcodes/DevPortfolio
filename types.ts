
export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  image: string;
}

export interface Skill {
  name: string;
  category: 'Core Web' | 'MERN Stack' | 'Product Skills';
  icon: string;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  board?: string;
}
