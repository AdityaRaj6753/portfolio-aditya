export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'ai' | 'tools' | 'analytics';
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  details: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  stars: number;
  date: string;
}
