import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js Exercises",
  description: "Five practical exercises for learning Next.js App Router.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link className="brand" href="/">Next.js Exercises</Link>
            <span className="header-note">App Router · Learning Project</span>
          </div>
        </header>
        {children}
        <footer className="site-footer">A practical project for learning Next.js.</footer>
      </body>
    </html>
  );
}
