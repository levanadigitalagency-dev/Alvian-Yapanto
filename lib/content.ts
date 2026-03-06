import fs from "fs";
import path from "path";
import matter from "gray-matter";

/** Read a single .md file and return its frontmatter data + markdown body */
export function readMarkdown<T = Record<string, unknown>>(
  relativePath: string
): { data: T; content: string } {
  const fullPath = path.join(process.cwd(), "content", relativePath);
  const raw = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = matter(raw);
  return { data: data as T, content };
}

/** 
 * Read all .md files in a folder. 
 * Derives `slug` from filename and `id` from sort order as reliable fallbacks.
 */
export function readMarkdownFolder<T = Record<string, unknown>>(
  folderName: string
): T[] {
  const folderPath = path.join(process.cwd(), "content", folderName);
  const files = fs
    .readdirSync(folderPath)
    .filter((f) => f.endsWith(".md"))
    .sort(); // consistent order

  return files.map((file, index) => {
    const fullPath = path.join(folderPath, file);
    const raw = fs.readFileSync(fullPath, "utf-8");
    const { data } = matter(raw);

    // Derive slug from filename (e.g. "my-article.md" → "my-article")
    const derivedSlug = file.replace(/\.md$/, "");

    // Merge: filename-derived values first, frontmatter can override
    return {
      slug: derivedSlug,
      id: index + 1,
      ...data,
    } as T;
  });
}

/** Read category names from content/categories/*.md */
export function getCategories(): string[] {
  const folderPath = path.join(process.cwd(), "content", "categories");
  const files = fs.readdirSync(folderPath).filter((f) => f.endsWith(".md")).sort();
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(folderPath, file), "utf-8");
    const { data } = matter(raw);
    return data.name as string;
  });
}
