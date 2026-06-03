import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Difficulty, LabStatus } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function getDifficultyColor(difficulty: Difficulty): string {
  const colors: Record<string, string> = {
    "débutant": "bg-green-100 text-green-800",
    "intermédiaire": "bg-yellow-100 text-yellow-800",
    "avancé": "bg-red-100 text-red-800",
  };
  return colors[difficulty] ?? "bg-gray-100 text-gray-800";
}

export function getStatusColor(status: LabStatus): string {
  const colors: Record<string, string> = {
    "non_commencé": "bg-gray-100 text-gray-600",
    "en_cours": "bg-blue-100 text-blue-800",
    "terminé": "bg-green-100 text-green-800",
  };
  return colors[status] ?? "bg-gray-100 text-gray-800";
}

export function getStatusLabel(status: LabStatus): string {
  const labels: Record<string, string> = {
    "non_commencé": "Non commencé",
    "en_cours": "En cours",
    "terminé": "Terminé",
  };
  return labels[status] ?? status;
}
