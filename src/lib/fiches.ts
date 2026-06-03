import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";
import type { FicheCategory, Difficulty } from "@/types";

const fichesDirectory = path.join(process.cwd(), "content/fiches");

export type FicheMetadata = {
  slug: string;
  title: string;
  description: string;
  category: FicheCategory;
  subcategory: string;
  tags: string[];
  difficulty: Difficulty;
  date: string;
};

export type Fiche = FicheMetadata & {
  contentHtml: string;
  readingTime: number;
};

export function getAllFiches(): FicheMetadata[] {
  if (!fs.existsSync(fichesDirectory)) return [];

  const fileNames = fs.readdirSync(fichesDirectory);
  const fiches = fileNames
    .filter((f) => f.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(fichesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || "Sans titre",
        description: data.description || "",
        category: (data.category as FicheCategory) || "autre",
        subcategory: data.subcategory || "",
        tags: data.tags || [],
        difficulty: (data.difficulty as Difficulty) || "débutant",
        date: data.date || "",
      };
    });

  return fiches.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getFicheBySlug(slug: string): Promise<Fiche | null> {
  const fullPath = path.join(fichesDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const processedContent = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(content);

  const contentHtml = processedContent.toString();
  const readingTime = Math.ceil(content.split(/\s+/).length / 200);

  return {
    slug,
    title: data.title || "Sans titre",
    description: data.description || "",
    category: (data.category as FicheCategory) || "autre",
    subcategory: data.subcategory || "",
    tags: data.tags || [],
    difficulty: (data.difficulty as Difficulty) || "débutant",
    date: data.date || "",
    contentHtml,
    readingTime,
  };
}

export function getAllFicheSlugs(): string[] {
  if (!fs.existsSync(fichesDirectory)) return [];
  return fs
    .readdirSync(fichesDirectory)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}
