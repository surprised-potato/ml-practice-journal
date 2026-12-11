import "./globals.css";
import Link from "next/link";
import { REPO_URL } from "@/lib/data";

export const metadata = {
  title: "ML Practice Journal",
  description: "Hands-on machine learning, one algorithm at a time.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <Link href="/" className="brand">ML Practice Journal</Link>
          <a href={REPO_URL} className="muted">GitHub repo</a>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
