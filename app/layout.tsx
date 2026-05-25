import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cockroach Sarkaar",
  description: "Vote For Survival",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}