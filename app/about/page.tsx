import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | byrkd.",
  description: "Learn more about the author, the blog, and the thinking behind byrkd.",
};

export default function AboutPage() {
  return (
    <div
      style={{
        maxWidth: "45rem",
        margin: "0 auto",
        padding: "4rem 1.5rem 6rem",
      }}
    >
      <section style={{ marginBottom: "2.5rem" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            fontFamily: "var(--font-serif)",
            color: "var(--foreground)",
            lineHeight: "1.1",
            letterSpacing: "-0.02em",
            marginBottom: "1.5rem",
          }}
        >
          About
        </h1>

        <p
          style={{
            fontSize: "1.25rem",
            lineHeight: "1.7",
            marginBottom: "1rem",
          }}
        >
          byrkd. is a personal space for writing about design, development, and the
          subtle craft of building intentional digital experiences.
        </p>

        <p
          style={{
            fontSize: "1.25rem",
            lineHeight: "1.7",
            marginBottom: "1rem",
          }}
        >
          I&apos;m Raj Kumar Das — a developer based in Assam, India. I care about
          clean interfaces, thoughtful typography, and making the web feel calm and
          considered.
        </p>

        <p
          style={{
            fontSize: "1.25rem",
            lineHeight: "1.7",
            marginBottom: "0",
          }}
        >
          Here you&apos;ll find essays, notes, and experiments in minimal digital
          craft — written in plain language, without noise.
        </p>
      </section>

      <section style={{ fontSize: "1.1rem", lineHeight: "1.75" }}>
        <h2
          style={{
            fontSize: "1.2rem",
            fontWeight: "600",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "1rem",
            marginTop: 0,
          }}
        >
          What this blog is for
        </h2>

        <p>
          This site is a journal of ideas, experiments, and the simple rules that
          help me ship better software. It&apos;s not a newsletter or a marketing
          site — it&apos;s a place to keep thinking out loud.
        </p>

        <p>
          If you want to explore the writing, start at the latest articles or
          browse by category. If you&apos;re here for the design side, the focus is
          on clarity, whitespace, and meaningful structure.
        </p>
      </section>
    </div>
  );
}
