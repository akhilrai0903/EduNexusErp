import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "School Suite - Complete School Management System",
  description: "Modern school management system for educational institutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
