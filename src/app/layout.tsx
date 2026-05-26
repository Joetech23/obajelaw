import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Obaje & Co. — Document Generator",
  description: "Legal document generator for Agbana, Obaje & Co.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#f8f7f4]">{children}</body>
    </html>
  );
}
