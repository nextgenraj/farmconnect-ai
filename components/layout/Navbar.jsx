"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sprout, ShoppingBasket, Menu, X, Tractor, User } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";

const NAV_LINKS = [
  { href: "/", label: "Marketplace" },
  { href: "/farmer", label: "Farmer Studio" },
  { href: "/orders", label: "Basket & Orders" },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, role, setRole } = useMarketplace();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-soil-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
            <Sprout className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <span className="block text-base font-bold tracking-tight text-soil-900">
              FarmConnect <span className="text-brand-600">AI</span>
            </span>
            <span className="hidden text-[11px] text-stone-500 sm:block">
              Direct Harvest & Fair Pricing
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  isActive
                    ? "bg-brand-50 text-brand-700"
                    : "text-soil-700 hover:bg-soil-100 hover:text-soil-900"
                }`}
              >
                {link.href === "/orders" && (
                  <ShoppingBasket className="h-4 w-4" aria-hidden="true" />
                )}
                {link.label}
                {link.href === "/orders" && cartCount > 0 && (
                  <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1.5 text-xs font-semibold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Role Switcher + Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <div
            className="hidden items-center rounded-lg border border-soil-200 bg-soil-50 p-0.5 sm:flex"
            role="group"
            aria-label="Active workspace mode"
          >
            <button
              type="button"
              onClick={() => setRole("buyer")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                role === "buyer"
                  ? "bg-white text-brand-700 shadow-xs"
                  : "text-stone-600 hover:text-soil-900"
              }`}
            >
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              Buyer
            </button>
            <button
              type="button"
              onClick={() => setRole("farmer")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                role === "farmer"
                  ? "bg-white text-brand-700 shadow-xs"
                  : "text-stone-600 hover:text-soil-900"
              }`}
            >
              <Tractor className="h-3.5 w-3.5" aria-hidden="true" />
              Farmer
            </button>
          </div>

          <Link
            href="/orders"
            className="relative inline-flex items-center justify-center rounded-lg p-2 text-soil-700 hover:bg-soil-100 md:hidden"
            aria-label={`Basket with ${cartCount} items`}
          >
            <ShoppingBasket className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-lg p-2 text-soil-700 hover:bg-soil-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-soil-200 bg-white px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-brand-50 text-brand-700"
                      : "text-soil-700 hover:bg-soil-100"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.href === "/orders" && cartCount > 0 && (
                    <span className="rounded-full bg-brand-600 px-2 py-0.5 text-xs text-white">
                      {cartCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-3 flex items-center justify-between border-t border-soil-100 pt-3">
            <span className="text-xs font-medium text-stone-500">Switch Mode:</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setRole("buyer")}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  role === "buyer"
                    ? "bg-brand-600 text-white"
                    : "bg-soil-100 text-soil-700"
                }`}
              >
                Buyer
              </button>
              <button
                type="button"
                onClick={() => setRole("farmer")}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  role === "farmer"
                    ? "bg-brand-600 text-white"
                    : "bg-soil-100 text-soil-700"
                }`}
              >
                Farmer
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
