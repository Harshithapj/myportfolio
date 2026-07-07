export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  techStack: string[];
  category: 'all' | 'ai-ml' | 'java-sql' | 'network-security';
  liveUrl?: string;
  githubUrl?: string;
}

export interface TimelineEntry {
  id: string;
  title: string;
  institution: string;
  subtitle?: string;
  period: string;
  description?: string;
  responsibilities?: string[];
  grade?: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100 for visual animation
  iconName: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  description: string;
  iconName: string;
}
