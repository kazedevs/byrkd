import { getPosts } from "@/app/lib/posts";
import PostsList from "@/app/components/posts-list";

export const metadata = {
  title: "Articles | byrkd.",
  description: "All essays, technical writings, and developer notes.",
};

export default async function ArticlesPage() {
  const posts = await getPosts();

  return (
    <div
      style={{
        maxWidth: "45rem",
        margin: "0 auto",
        padding: "4rem 1.5rem 6rem",
      }}
    >
      <header style={{ marginBottom: "3.5rem" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            fontFamily: "var(--font-serif)",
            color: "var(--foreground)",
            lineHeight: "1.15",
            marginBottom: "0.75rem",
            letterSpacing: "-0.02em",
          }}
        >
          Articles
        </h1>
      </header>

      <PostsList posts={posts} />
    </div>
  );
}