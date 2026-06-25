"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Products", href: "/products" },
  { label: "Inventory Logs", href: "/inventory-logs" },
  { label: "Settings", href: "/settings" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <>
      {/* Logo + Title */}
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

      {/* Nav links */}
      <nav className="flex-1 flex items-center justify-center gap-1">
        {navLinks.map((link) => {
          const active = pathname === link.href || pathname.startsWith(link.href + "/");
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium no-underline whitespace-nowrap px-4 py-2 rounded-lg transition-all ${
                active
                  ? "bg-white/30 text-gray-900 font-semibold"
                  : "text-gray-900 hover:bg-white/20"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Store info */}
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
    </>
  );
}
