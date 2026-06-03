// src/types/lab.ts

export type LabDifficulty = "débutant" | "intermédiaire" | "avancé";

export type StepType = "none" | "checklist" | "text" | "qcm" | "file";

/** Étape "none" — juste du contenu à lire (intro, récap) */
export interface StepNone {
  type: "none";
  id: string;
  title: string;
  content: string; // markdown
}

/** Étape "checklist" — l'user coche manuellement qu'il a fait les actions */
export interface StepChecklist {
  type: "checklist";
  id: string;
  title: string;
  content: string;
  items: string[]; // liste des cases à cocher
}

/** Étape "text" — l'user doit taper une réponse texte courte */
export interface StepText {
  type: "text";
  id: string;
  title: string;
  content: string;
  validation: "exact" | "contains" | "regex";
  expected: string[]; // une ou plusieurs réponses acceptées
  caseSensitive?: boolean;
  hint?: string;
}

/** Étape "qcm" — question à choix multiples */
export interface StepQcm {
  type: "qcm";
  id: string;
  title: string;
  content: string;
  choices: string[];
  correct: number[]; // index des bonnes réponses (multi possible)
  explanation?: string;
}

/** Étape "file" — l'user doit écrire le contenu d'un fichier de config */
export interface StepFile {
  type: "file";
  id: string;
  title: string;
  content: string;
  filename: string;
  validation: "contains" | "regex";
  expected: string[]; // patterns à trouver
  hint?: string;
  template?: string; // contenu pré-rempli dans la textarea
}

export type LabStep =
  | StepNone
  | StepChecklist
  | StepText
  | StepQcm
  | StepFile;

export interface LabFrontmatter {
  title: string;
  description: string;
  category: string;
  difficulty: LabDifficulty;
  duration: number; // minutes
  tags?: string[];
  prerequisites?: string[];
}

export interface Lab {
  slug: string;
  frontmatter: LabFrontmatter;
  intro: string; // markdown d'intro avant les étapes
  steps: LabStep[];
}

export interface LabMeta {
  slug: string;
  frontmatter: LabFrontmatter;
  stepCount: number;
}
