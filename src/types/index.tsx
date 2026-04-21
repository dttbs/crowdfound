export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  goal: number;
  raised: number;
  image: string;
  category: ProjectCategory;
  status: "active" | "completed";
  createdAt: string;
  author: string;
  authorInfo: string;
}

export type ProjectCategory =
  | "education"
  | "medical"
  | "ecology"
  | "social"
  | "sport"
  | "culture";

export interface Donation {
  id: string;
  projectId: string;
  amount: number;
  donorName: string;
  message?: string;
  createdAt: string;
}

export interface Admin {
  username: string;
  password: string;
}

export interface AppState {
  projects: Project[];
  donations: Donation[];
  isAdminLoggedIn: boolean;
}

export const categoryLabels: Record<ProjectCategory, string> = {
  education: "Образование",
  medical: "Медицина",
  ecology: "Экология",
  social: "Социальная помощь",
  sport: "Спорт",
  culture: "Культура",
};
export const categoryImages: Record<ProjectCategory, string> = {
  education: "/project-education.jpg",
  medical: "/project-medical.jpg",
  ecology: "/project-ecology.jpg",
  social: "/project-elderly.jpg",
  sport: "/project-sport.jpg",
  culture: "/project-culture.jpg",
};
