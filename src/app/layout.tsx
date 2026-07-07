// src/app/layout.tsx
//
// The root layout wraps every page. It imports the global CSS and sets the
// <html>/<body> shell plus default page metadata.

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Authentication App - Signed Collectible Verification",
  description:
    "Verify signed collectibles: who signed it, where, and its full provenance record.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
