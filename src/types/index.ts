// Difficultés
export type Difficulty = "débutant" | "intermédiaire" | "avancé";

// Catégories de fiches
export type FicheCategory =
  | "linux"
  | "réseau"
  | "sécurité"
  | "virtualisation"
  | "scripting"
  | "windows"
  | "autre";

// Statut lab
export type LabStatus = "stable" | "beta" | "draft";

// Frontmatter brut (pour import/parsing)
export interface FicheFrontmatter {
  title: string;
  description?: string;
  category?: FicheCategory;
  tags?: string[];
  date?: string;
  author?: string;
  difficulty?: Difficulty;
  draft?: boolean;
}

export interface LabFrontmatter {
  title: string;
  description?: string;
  category?: string;
  tags?: string[];
  date?: string;
  duration?: string;
  difficulty?: Difficulty;
  draft?: boolean;
}
