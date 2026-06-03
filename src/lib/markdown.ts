import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";
import remarkGfm from "remark-gfm";
import { Fiche, FicheFrontmatter, Lab, LabFrontmatter } from "@/types";
import { calculateReadingTime } from "@/lib/utils";

// Chemins vers les dossiers de contenu
const FICHES_DIR = path.join(process.cwd(), "content/fiches");
const LABS_DIR = path.join(process.cwd(), "content/labs");

// ============================================
// CONVERTIR MARKDOWN → HTML
// ============================================

async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark()
    .use(remarkGfm)      // support tableaux, cases à cocher...
    .use(remarkHtml)     // convertit en HTML
    .process(markdown);
  return result.toString();
}

// ============================================
// FICHES
// ============================================

// Récupère toutes les fiches (sans le contenu complet)
export function getAllFiches(): Fiche[] {
  if (!fs.existsSync(FICHES_DIR)) return [];

  const files = fs.readdirSync(FICHES_DIR).filter(f => f.endsWith(".md"));

  const fiches = files.map((filename) => {
    const slug = filename.replace(".md", "");
    const filePath = path.join(FICHES_DIR, filename);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);

    return {
      slug,
      content,
      readingTime: calculateReadingTime(content),
      ...(data as FicheFrontmatter),
    };
  });

  // Trie par date (plus récent en premier), ignore les drafts
  return fiches
    .filter(f => !f.draft)
    .sort((a, b) => new Date(b.date ?? "").getTime() - new Date(a.date ?? "").getTime());

}

// Récupère UNE fiche par son slug (avec contenu HTML)
export async function getFicheBySlug(slug: string): Promise<Fiche | null> {
  const filePath = path.join(FICHES_DIR, `${slug}.md`);

  if (!fs.existsSync(filePath)) return null;

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);
  const htmlContent = await markdownToHtml(content);

  return {
    slug,
    content: htmlContent,
    readingTime: calculateReadingTime(content),
    ...(data as FicheFrontmatter),
  };
}

// ============================================
// LABS
// ============================================

export function getAllLabs(): Lab[] {
  if (!fs.existsSync(LABS_DIR)) return [];

  const files = fs.readdirSync(LABS_DIR).filter(f => f.endsWith(".md"));

  const labs = files.map((filename) => {
    const slug = filename.replace(".md", "");
    const filePath = path.join(LABS_DIR, filename);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);

    return {
      slug,
      content,
      ...(data as LabFrontmatter),
    };
  });

  return labs
    .filter(l => !(l as any).draft)
    .sort((a, b) => new Date(b.date ?? "").getTime() - new Date(a.date ?? "").getTime());
}

export async function getLabBySlug(slug: string): Promise<Lab | null> {
  const filePath = path.join(LABS_DIR, `${slug}.md`);

  if (!fs.existsSync(filePath)) return null;

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);
  const htmlContent = await markdownToHtml(content);

  return {
    slug,
    content: htmlContent,
    ...(data as LabFrontmatter),
  };
}
