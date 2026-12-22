import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Golaka Productions Studio",
  description: "Golaka Productions Studio — podcast and creator recording space.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
