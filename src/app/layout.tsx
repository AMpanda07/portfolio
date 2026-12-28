import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AMpanda07 — Sketchbook & Portfolio",
  description:
    "Minimal, raw hand-drawn portfolio of AMpanda07 — full-stack engineering & tactile web interfaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-sketch-paper min-h-screen font-sans text-zinc-900 antialiased selection:bg-amber-300/60 selection:text-zinc-950">
        {children}
      </body>
    </html>
  );
}
