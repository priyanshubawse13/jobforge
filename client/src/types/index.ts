export interface Job {
  _id: string; title: string; company: string; location: string; remote: boolean;
  description: string; requirements: string[];
  salary?: { min: number; max: number; currency: string };
  sponsorship: boolean; h1bHistory?: { year: number; approvals: number }[];
  url: string; source: string; postedAt: string; techStack: string[];
  experienceLevel: string; companySize?: string; industry?: string;
  matchScore?: number;
}

export interface Application {
  _id: string; jobId: Job; status: string; matchScore: number; notes: string;
  appliedAt: string; updatedAt: string; autoApplied: boolean;
  interviewDate?: string; followUpDate?: string;
}

export interface UserProfile {
  _id: string; email: string; name: string; phone?: string; skills: string[];
  experience: Experience[]; education: Education[];
  preferences: { locations: string[]; remote: boolean; sponsorship: boolean; minSalary?: number; autoApplyThreshold: number };
  visa: { status: string; optStartDate?: string; stemExtensionEnd?: string; h1bLotteryYear?: number; eadExpiry?: string; notes: string };
  resumeSections: { summary?: string; projects: Project[] };
}

export interface Experience { title: string; company: string; duration: string; location: string; bullets: string[] }
export interface Education { degree: string; school: string; year: string; gpa?: string }
export interface Project { name: string; techStack: string; description: string; bullets: string[] }
export interface Analytics { totalApplications: number; pipeline: Record<string, number>; responseRate: number; recentApplications: Application[]; weeklyActivity: { _id: string; count: number }[] }
