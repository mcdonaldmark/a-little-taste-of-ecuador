// src/app/layout.tsx
import "./globals.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { CartProvider } from "../context/CartContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-bg-light">
        <CartProvider>
          {/* Header */}
          <header className="flex items-center justify-between px-6 py-4 bg-primary">
            {/* Site Title */}
            <h1 className="text-2xl font-bold text-bg-light">
              A Little Taste of Ecuador
            </h1>

            {/* Navbar (top right) */}
            <Navbar />
          </header>

          {/* Main content */}
          <main className="flex-1 p-6">{children}</main>

          {/* Footer */}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
