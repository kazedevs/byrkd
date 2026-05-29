import { notFound } from "next/navigation";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import { getPosts } from "@/app/lib/posts";
import { getCategoryById } from "@/app/lib/categories";

interface PostPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PostPageProps) {
  const { slug } = await params;
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === slug);
  return {
    title: post ? `${post.title} | byrkd.` : "Not Found",
    description: post?.description || "",
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;

  try {
    const { default: PostComponent, metadata } = await import(
      `../content/${slug}.mdx`
    );

    return (
      <div
        style={{
          maxWidth: "45rem",
          margin: "0 auto",
          padding: "4rem 1.5rem 6rem",
        }}
      >
        <article>
          <header style={{ marginBottom: "3rem" }}>
            <h1
              style={{
                fontSize: "2rem",
                fontWeight: "700",
                fontFamily: "var(--font-serif)",
                lineHeight: "1.25",
                marginBottom: "1rem",
              }}
            >
              {metadata.title}
            </h1>

            <div
              style={{
                fontSize: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                padding: "0.6rem 0",
              }}
            >
              <time dateTime={metadata.date}>
                {format(parseISO(metadata.date), "MMMM d, yyyy")}
              </time>
              {metadata.categories?.map((catId: string) => {
                const cat = getCategoryById(catId);
                if (!cat) return null;
                return (
                  <Link
                    key={catId}
                    href={`/category/${catId}`}
                    style={{
                      color: "var(--muted)",
                      textDecoration: "none",
                    }}
                  >
                    {cat.name}
                  </Link>
                );
              })}
            </div>
          </header>

          <div className="prose">
            <PostComponent />
          </div>
        </article>
      </div>
    );
  } catch {
    return notFound();
  }
}

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}