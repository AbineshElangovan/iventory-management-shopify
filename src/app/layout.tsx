import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";
import "@shopify/polaris/build/esm/styles.css";


export const metadata: Metadata = {
  title: "Shopify Inventory Management",
  description: "Shopify Embedded Inventory Management Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100">
        <header className="h-16 bg-emerald-700 shadow-md flex items-center justify-between px-8">

          <div className="flex items-center gap-3">

            <Image
              src="/logo.png"
              alt="Inventory Management"
              width={42}
              height={42}
              priority
            />

            <div>
              <h1 className="text-xl font-bold text-white">
                Inventory Management
              </h1>

              <p className="text-xs text-emerald-100">
                Shopify Embedded App
              </p>
            </div>

          </div>

          
          <div className="flex items-center gap-5">

            <span className="text-sm text-white font-medium">
              Demo Store
            </span>

            <div className="w-10 h-10 rounded-full bg-white text-emerald-700 flex items-center justify-center font-bold">
              A
            </div>

          </div>

        </header>

  
        <div className="flex min-h-[calc(100vh-64px-56px)]">
          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>

        </div>
        <footer className="h-14 border-t border-gray-200 bg-white px-6">
      <div className="flex h-full items-center justify-between text-sm text-gray-600">
       <div>
      <span className="font-semibold text-gray-800">ESHAN Collections</span>
      <span className="mx-2">|</span>
      <span>Shopify Inventory Management</span>
    </div>

    <div className="flex items-center gap-6">
      <span>📞 +91 98765 43210</span>

      <span>🕘 Mon - Sat | 9:00 AM - 10:00 PM</span>

      <span>Version 1.0.0</span>
    </div>
  </div>
</footer>
 </body>
    </html>
  );
}