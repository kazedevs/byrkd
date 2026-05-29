import { getPosts } from "@/app/lib/posts";
import { CATEGORIES } from "@/app/lib/constants";

export async function GET() {
  const posts = await getPosts();

  const lines = [
    "# byrkd.",
    "",
    "> A minimal blog sharing ideas about programming, development, and clean aesthetics.",
    "",
    "## Site Info",
    "- URL: https://byrkd.com",
    "- Sitemap: https://byrkd.com/sitemap.xml",
    "- Robots: https://byrkd.com/robots.txt",
    "",
    "## Categories",
    ...CATEGORIES.map(
      (c) => `- ${c.name}: https://byrkd.com/category/${c.id}`
    ),
    "",
    "## Articles",
    ...posts.map(
      (post) =>
        `- ${post.title} (${post.date}): https://byrkd.com/articles/${post.slug}`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
