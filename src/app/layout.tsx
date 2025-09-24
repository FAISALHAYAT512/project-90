import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Faisal Hayat Innovations",
  description: "Professional AI & Tech Portfolio of Faisal Hayat and Team",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-indigo-900 text-white p-5 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">Faisal Hayat Innovations 🤖</h1>
            <nav className="space-x-6 font-semibold text-lg">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/ai-projects">AI Projects</Link>
              <Link href="/team">Team</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/blog">Blog</Link>
            </nav>
          </div>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-indigo-800 text-white text-center p-4 mt-10">
          © {new Date().getFullYear()} Faisal Hayat Innovations | Powered by Next.js 15
        </footer>
      </body>
    </html>
  );
}
