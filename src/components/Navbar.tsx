// src/components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-6">
      <Link href="/" className="nav-link">
        Home
      </Link>
      <Link href="/products" className="nav-link">
        Products
      </Link>
      <Link href="/login" className="nav-link">
        Login
      </Link>
    </nav>
  );
}
