import { promises as fs } from "fs";
import path from "path";

export type Post = {
  slug: string;
  title: string;
  date: string;
  categories: string[];
  description?: string;
};

export async function getPosts(): Promise<Post[]> {
  const contentDirPath = path.join(process.cwd(), "app/articles/content");

  try {
    const files = await fs.readdir(contentDirPath);
    const mdxFiles = files.filter(
      (file) => file.endsWith(".mdx") || file.endsWith(".md")
    );

    const posts = await Promise.all(
      mdxFiles.map(async (filename) => {
        const slug = filename.replace(/\.mdx?$/, "");
        const mdxModule = await import(`./../articles/content/${filename}`);
        const metadata = mdxModule.metadata ?? {};

        return {
          slug,
          title: metadata.title ?? slug,
          date: metadata.date ?? "",
          categories: metadata.categories ?? [],
          description: metadata.description,
        };
      })
    );

    // Sort reverse-chronologically (newest first)
    posts.sort((a, b) => {
      const aTime = Number(new Date(a.date));
      const bTime = Number(new Date(b.date));
      return bTime - aTime || a.slug.localeCompare(b.slug);
    });
    return posts;
  } catch (error) {
    console.error("Error reading content directory:", error);
    return [];
  }
}

export async function getPostsByCategory({
  category,
}: {
  category: string;
}): Promise<Post[]> {
  const allPosts = await getPosts();
  return allPosts.filter((post) => post.categories?.includes(category));
}
