
import { Inter } from "next/font/google";
import "./globals.css";
import NavBar from "./NavBar";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">

          <header className="bg-slate-500 shadow-md sticky top-0 z-50 h-20">
            <div className="max-w-7xl mx-auto w-full h-full flex items-center px-6 md:px-8 gap-8">
              <NavBar />
            </div>
          </header>

        
          <main className="flex-1 w-full">
            {children}
          </main>

   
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