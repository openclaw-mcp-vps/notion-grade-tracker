import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Notion Grade Tracker — Gradebook Templates for Educators",
  description: "Turn Notion into a powerful gradebook. Automated grade calculations, parent notifications, and progress tracking for K-12 teachers and homeschool parents."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c1a13ff3-3fe9-441e-a5fb-ec5cdb6695b1"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
