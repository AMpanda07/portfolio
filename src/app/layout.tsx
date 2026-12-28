import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AMpanda07 — Full-Stack Engineer & UI Architect",
  description:
    "Portfolio of AMpanda07 — crafting high-craft web applications, interactive interfaces, and resilient full-stack systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-zinc-950 font-sans text-zinc-50 antialiased selection:bg-amber-400/20 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
