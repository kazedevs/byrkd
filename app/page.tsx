
import { getPosts } from "@/app/lib/posts";
import PostsList from "@/app/components/posts-list";
import { FaSquareXTwitter } from "react-icons/fa6";


export default async function Home() {
  const posts = await getPosts();
  const latestPosts = posts.slice(0, 5);

  return (
    <div
      style={{
        maxWidth: "45rem",
        margin: "0 auto",
        padding: "4rem 1.5rem 6rem",
      }}
    >
      <section style={{ marginBottom: "3rem" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            fontFamily: "var(--font-serif)",
            color: "var(--foreground)",
            lineHeight: "1.15",
            letterSpacing: "-0.02em",
            marginBottom: "1.5rem",
          }}
        >
          Raj Kumar Das
        </h1>

        <p
          style={{
            fontSize: "1.25rem",
            lineHeight: "1.55",
            marginBottom: "1rem",
          }}
        >
          Hi there. I&apos;m a{" "}
          <a
            href="https://github.com/kazedevs"
            style={{ color: "#2563eb" }}
          >
            developer
          </a>{" "}
          writing about design, code, and building things for the web. This is
          where I think out loud — essays, notes, and experiments in minimal
          digital craft.
        </p>

        <p
          style={{
            fontSize: "1.25rem",
            lineHeight: "1.55",
            marginBottom: "1rem",
          }}
        >
          <strong>Based in Assam, India.</strong> I work across the full stack
          — frontend interfaces, backend systems, and everything in between. I
          believe in large whitespace, sharp typography, and software that does
          exactly one thing well.
        </p>

        <p
          style={{
            fontSize: "1.25rem",
            lineHeight: "1.55",
            marginBottom: "0",
          }}
        >
          Outside of work, I read books, obsess over typefaces, and occasionally
          break things in the name of learning.
        </p>
      </section>

      <section
        style={{
          padding: "1rem 0",
          marginBottom: "3.5rem",
          fontSize: "1rem",
          color: "var(--muted)",
        }}
      >
        {"Reach me at "}
        <a
          href="https://x.com/byyrkd"
          style={{
            color: "#2563eb",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          @byyrkd <FaSquareXTwitter className="text-lg text-black"/>
        </a>
      </section>

      <section>
        <div
          style={{
            paddingBottom: "0.75rem",
            marginBottom: "2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "600",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            Writing
          </h2>
        </div>

        <PostsList posts={latestPosts} />
      </section>
    </div>
  );
}