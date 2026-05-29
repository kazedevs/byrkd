import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        maxWidth: "45rem",
        margin: "0 auto",
        padding: "6rem 1.5rem",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: 700,
          marginBottom: "1rem",
        }}
      >
        404 :(
      </h1>
      <p
        style={{
          fontSize: "1.1rem",
          lineHeight: 1.7,
          marginBottom: "1.5rem",
        }}
      >
        The page you&apos;re looking for cannot be found.
      </p>
      <Link
        href="/"
        style={{
          color: "#2563eb",
          textDecoration: "none",
          fontWeight: 500,
        }}
      >
        Return home
      </Link>
    </div>
  );
}
