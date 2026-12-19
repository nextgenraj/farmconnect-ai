import Link from "next/link";
import { Sprout } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-soil-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
            <Sprout className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-soil-900">FarmConnect AI</p>
            <p className="text-xs text-stone-500">
              Empowering local growers with fair pricing & direct buyer access.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-5 text-xs font-medium text-stone-600">
          <Link href="/" className="hover:text-brand-700">
            Browse Produce
          </Link>
          <Link href="/farmer" className="hover:text-brand-700">
            Farmer AI Studio
          </Link>
          <Link href="/orders" className="hover:text-brand-700">
            Basket & Orders
          </Link>
        </div>
      </div>
    </footer>
  );
}
