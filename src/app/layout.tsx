import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayushman Panda — Portfolio",
  description:
    "Portfolio of Ayushman Panda (AMpanda07) — B.Tech CSE student, developer, and anime enthusiast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-paper-texture min-h-screen font-sans text-stone-900 antialiased selection:bg-[#9f2d2d]/15 selection:text-stone-950 dark:text-stone-100">
        {children}
      </body>
    </html>
  );
}
