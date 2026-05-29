import Link from "next/link";
import { format, parseISO } from "date-fns";
import { Post } from "@/app/lib/posts";

export default function PostsList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return (
      <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
        No articles yet.
      </p>
    );
  }

  return (
    <div>
      {posts.map((post) => (
        <div
          key={post.slug}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
            padding: "0.75rem 0",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <Link
            href={`/articles/${post.slug}`}
            style={{
              fontSize: "1.4rem",
              color: "var(--foreground)",
              textDecoration: "none",
              fontFamily: "var(--font-serif)",
              fontWeight: "700",
              lineHeight: "1.3",
            }}
          >
            {post.title}
          </Link>
          {post.date ? (
            <time
              dateTime={post.date}
              style={{
                fontSize: "1rem",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {format(parseISO(post.date), "MMM d, yyyy")}
            </time>
          ) : (
            <span
              style={{
                fontSize: "1rem",
                whiteSpace: "nowrap",
                flexShrink: 0,
                color: "var(--muted)",
              }}
            >
              No date
            </span>
          )}
        </div>
      ))}
    </div>
  );
}