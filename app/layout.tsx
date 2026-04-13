import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "POW-C — Proof-of-Work anti-spam, shipped inside your OSS release",
  description:
    "A library you pull in, not a service your users run. Signup-form adapters for Keila, Listmonk, and Mailcoach.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Source+Serif+Pro:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@400;600&display=swap"
        />
      </head>
      <body className="paper-grain min-h-screen">{children}</body>
    </html>
  );
}
