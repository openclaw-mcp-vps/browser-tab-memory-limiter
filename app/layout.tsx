import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TabGuard – Auto-close tabs eating your RAM",
  description: "Browser extension that monitors tab memory usage, auto-suspends or closes tabs above thresholds, and restores them on click. Built for developers, researchers, and power users."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="29bc179a-674f-4d55-b6eb-0168dc1a469f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
