
"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isActive = (path: string) =>
    pathname === path || (path === "/dashboard" && pathname === "/");

  const navLinks = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Products", href: "/products" },
    { label: "Inventory Logs", href: "/inventory-logs" },
    { label: "Settings", href: "/settings" },
  ];

  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">

          {/* ===== HEADER ===== */}
          <header className="bg-slate-500 shadow-md sticky top-0 z-50 h-20">
            <div className="h-full flex items-center px-10 gap-10">

              {/* Logo */}
              <div className="flex items-center gap-4 shrink-0">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-white/20 flex items-center justify-center shrink-0">
                  <img
                    src="/logo.png"
                    alt="Logo"
                    className="w-14 h-14 object-contain block"
                  />
                </div>
                <div>
                  <p className="m-0 text-base font-bold text-gray-900 leading-tight">
                    Inventory Management
                  </p>
                  <p className="m-0 text-xs text-gray-900 leading-tight mt-0.5">
                    Shopify Embedded Application
                  </p>
                </div>
              </div>

              {/* Nav links — centered */}
              <nav className="flex-1 flex items-center justify-center gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm font-medium no-underline whitespace-nowrap px-4 py-2 rounded-lg text-gray-900 hover:bg-white/20 transition-all"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Demo Store */}
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <p className="m-0 text-sm font-semibold text-gray-900 leading-tight">
                    Demo Store
                  </p>
                  <p className="m-0 text-xs text-gray-900 leading-tight mt-0.5">
                    Shopify Store
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/25 border border-white/40 flex items-center justify-center text-gray-900 text-xs font-bold shrink-0">
                  DS
                </div>
              </div>

            </div>
          </header>

          {/* ===== MAIN CONTENT ===== */}
          <main className="flex-1">
            {children}
          </main>

          {/* ===== FOOTER ===== */}
          <footer className="bg-slate-500 py-8">
            <div className="mx-auto max-w-7xl px-8">
              <div className="grid gap-8 md:grid-cols-3">
                <div>
                  <h3 className="font-semibold text-gray-900">Contact Us</h3>
                  <p className="mt-2 text-sm text-gray-900">
                    Email:{" "}
                    <a href="mailto:info@productmanager.com" className="text-gray-900 hover:underline">
                      info@productmanager.com
                    </a>
                  </p>
                  <p className="mt-1 text-sm text-gray-900">
                    Phone:{" "}
                    <a href="tel:+91-1234-567-890" className="text-gray-900 hover:underline">
                      +91-1234-567-890
                    </a>
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Address</h3>
                  <p className="mt-2 text-sm text-gray-900">
                    123 YS Innovations, Coimbatore<br />
                    Tamilnadu, India 631100
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Hours</h3>
                  <p className="mt-2 text-sm text-gray-900">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
              <div className="mt-8 border-t border-white/20 pt-6 text-center text-sm text-gray-900">
                2026 ESHAN Collections. All Rights Reserved.
              </div>
            </div>
          </footer>

        </div>
      </body>
    </html>
  );
}