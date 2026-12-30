import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js Form Actions Exercises",
  description: "Saddex layli oo ku saabsan Forms iyo Server Actions ee Next.js App Router.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="so">
      <body>{children}</body>
    </html>
  );
}
