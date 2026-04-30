import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Travel Agency",
  description: "Best travel packages worldwide",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <h2>🌍 TravelX</h2>
          <div className="links">
            <Link href="/">Home</Link>
            <Link href="/packages">Packages</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>

        <main>{children}</main>

        <footer className="footer">
          © {new Date().getFullYear()} TravelX. All rights reserved.
        </footer>
      </body>
    </html>
  );
}