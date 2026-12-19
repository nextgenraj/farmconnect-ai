import "./globals.css";
import { MarketplaceProvider } from "@/context/MarketplaceContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ToastBanner } from "@/components/layout/ToastBanner";

export const metadata = {
  title: "FarmConnect AI | Direct Farm-to-Table Marketplace",
  description:
    "Connect directly with local growers for fresh harvest produce, backed by Gemini AI pricing and listing assistance.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans">
        <MarketplaceProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            {children}
          </main>
          <Footer />
          <ToastBanner />
        </MarketplaceProvider>
      </body>
    </html>
  );
}
