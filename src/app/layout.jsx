import "./globals.css";

export const metadata = {
  title: "Ayushman Panda — Software Engineer & CS Undergrad",
  description:
    "Portfolio of Ayushman Panda (AMpanda07) — Computer Science student building full-stack applications, exploring backend engineering, and integrating AI into practical software.",
  keywords: [
    "Ayushman Panda",
    "AMpanda07",
    "Full-Stack Developer",
    "Backend Engineering",
    "MERN",
    "Next.js",
    "Portfolio",
  ],
  openGraph: {
    title: "Ayushman Panda — Software Engineer & CS Undergrad",
    description:
      "Computer Science student building full-stack applications, exploring backend engineering, and integrating AI into practical software.",
    url: "https://ayushman-panda-portfolio-ayushmans-projects-254c2b11.vercel.app",
    siteName: "Ayushman Panda Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-paper-texture min-h-screen font-sans text-stone-900 antialiased selection:bg-[#9f2d2d]/15 selection:text-stone-950 dark:text-stone-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-stone-900 focus:bg-[#f4efe6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-stone-900"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
