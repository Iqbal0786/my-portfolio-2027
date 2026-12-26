import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/monogram.png" },
  title: "Mohammad Iqbal — Frontend-focused full-stack developer",
  description: "Explore Mohammad Iqbal’s web projects and development notes on React, Next.js, Node.js and interface performance.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400..800&family=DM+Serif+Display:ital@1&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
