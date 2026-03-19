export interface Project {
  id: string;
  title: string;
  year: string;
  location: string;
  client: string;
  role: string;
  discipline: 'Highway' | 'Bridges/Drainage' | 'Buildings/Industrial' | 'Ports' | 'Utilities';
  summary: string;
  metrics?: string;
  software?: string[];
  standards?: string;
  status: 'Completed' | 'Ongoing';
  featured?: boolean;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface Certification {
  name: string;
  issuer: string;
}
