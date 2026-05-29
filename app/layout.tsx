import type { Metadata } from "next";
import Link from "next/link";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/header";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "byrkd. | writing & thoughts",
  description:
    "A minimal blog sharing ideas about design, development, and clean aesthetics.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <footer
          style={{
            backgroundColor: "var(--background)",
          }}
        >
          <div
            style={{
              maxWidth: "45rem",
              margin: "0 auto",
              padding: "1.5rem",
              display: "flex",
              justifyContent: "center",
              gap: "0.75rem",
              fontSize: "0.95rem",
              color: "var(--muted)",
            }}
          >
            <span>Learn more about the site:</span>
            <Link
              href="/about"
              style={{
                color: "var(--foreground)",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              About
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}