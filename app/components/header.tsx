"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/articles", label: "Articles" },
  ];

  return (
    <header
      style={{
        borderBottom: "1px solid var(--border)",
        backgroundColor: "var(--background)",
      }}
    >
      <div
        style={{
          maxWidth: "45rem",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "3.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <nav>
          <ul
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.5rem",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {links.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      fontSize: "0.9rem",
                      fontFamily: "var(--font-sans)",
                      color: isActive ? "#2563eb" : "var(--foreground)",
                      textDecoration: "none",
                      fontWeight: isActive ? "500" : "400",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link
          href="/"
          style={{
            fontSize: "1.1rem",
            fontWeight: "500",
            color: "var(--foreground)",
            textDecoration: "none",
          }}
        >
          byrkd.
        </Link>
      </div>
    </header>
  );
}