// ============================================
// FICHES TECHNIQUES
// ============================================

export type Difficulty = "débutant" | "intermédiaire" | "avancé";

export type FicheCategory =
  | "linux"
  | "réseau"
  | "sécurité"
  | "virtualisation"
  | "scripting"
  | "windows"
  | "autre";

export interface FicheFrontmatter {
  title: string;
  description: string;
  category: FicheCategory;
  tags: string[];
  difficulty: Difficulty;
  date: string;
  draft?: boolean;
}

export interface Fiche extends FicheFrontmatter {
  slug: string;
  contentHtml: string;
  readingTime: number;
}

// ============================================
// LABS PRATIQUES
// ============================================

export type LabStatus = "non_commencé" | "en_cours" | "terminé";

export type LabCategory =
  | "installation"
  | "configuration"
  | "sécurité"
  | "réseau"
  | "scripting"
  | "autre";

export interface LabFrontmatter {
  title: string;
  description: string;
  category: LabCategory;
  tags: string[];
  difficulty: Difficulty;
  duration: string;
  date: string;
  draft?: boolean;
}

export interface Lab extends LabFrontmatter {
  slug: string;
  content: string;
}

// ============================================
// PROGRESSION
// ============================================

export interface ProgressEntry {
  id: string;
  slug: string;
  type: "fiche" | "lab";
  status: LabStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProgressStats {
  totalFiches: number;
  completedFiches: number;
  totalLabs: number;
  completedLabs: number;
  percentageFiches: number;
  percentageLabs: number;
}

// ============================================
// NAVIGATION
// ============================================

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

// ============================================
// API RESPONSES
// ============================================

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}
