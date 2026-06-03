import fs from "fs";
import path from "path";
import matter from "gray-matter";

const fichesDirectory = path.join(process.cwd(), "content/fiches");

const fileNames = fs.readdirSync(fichesDirectory);
fileNames
  .filter((f) => f.endsWith(".md"))
  .forEach((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    const fullPath = path.join(fichesDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(fileContents);

    console.log(`'${slug}': 1, // ${data.difficulty || "débutant"}`);
  });
