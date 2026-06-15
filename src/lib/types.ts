export interface HeroData {
  id?: string;
  name: string;
  title: string;
  subtitle: string;
  description: string;
  cta_primary_text: string;
  cta_primary_link: string;
  cta_secondary_text: string;
  cta_secondary_link: string;
  resume_url: string;
  avatar_url: string;
}

export interface AboutData {
  id?: string;
  bio: string;
  image_url: string;
  location: string;
  availability: string;
  years_experience: number;
  projects_count: number;
  clients_count: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech_stack: string[];
  github_url: string;
  live_url: string;
  image_url: string;
  featured: boolean;
  order_index: number;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  start_date: string;
  end_date: string | null;
  description: string;
  logo_url: string;
  location: string;
  order_index: number;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  icon: string;
  order_index: number;
}

export interface ContactData {
  id?: string;
  email: string;
  phone: string;
  location: string;
  availability_message: string;
  github_url: string;
  linkedin_url: string;
  twitter_url: string;
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  projects: Project[];
  experience: Experience[];
  skills: Skill[];
  contact: ContactData;
}
