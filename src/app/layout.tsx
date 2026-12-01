import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cities App",
  description: "Katalog miast wartych odwiedzenia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl">
      <body>
        <nav className="navigation" aria-label="Nawigacja główna">
          <div className="navigation-links">
            <Link href="/">Strona główna</Link>
            <Link href="/cities">Miasta</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
