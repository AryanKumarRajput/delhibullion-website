"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AppLogo from "@/components/ui/AppLogo";
import { Menu, X, TrendingUp, Store, LayoutDashboard, Phone,  } from "lucide-react";

const navLinks = [
  { label: "Live Rates", href: "/homepage", icon: TrendingUp },
  { label: "All Jewellers", href: "/seller-listings-page", icon: Store },
  { label: "Seller Login", href: "/seller-dashboard", icon: LayoutDashboard },
];

export default function PublicTopbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-gold-100 shadow-sm">
      {/* Top ticker bar */}
      <div className="bg-gradient-to-r from-gold-500 to-gold-400 text-white py-1.5 px-4">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-4 overflow-hidden">
            <span className="flex items-center gap-1.5">
              <span className="live-dot"></span>
              <span className="font-sans font-500 opacity-90">Live Delhi Rates</span>
            </span>
            <span className="hidden sm:flex items-center gap-1">
              Gold 24K:
              <span className="font-semibold ml-1">₹7,842/g</span>
              <span className="text-green-200 text-[10px] ml-0.5">▲ 0.3%</span>
            </span>
            <span className="hidden md:flex items-center gap-1">
              Silver:
              <span className="font-semibold ml-1">₹94.50/g</span>
              <span className="text-red-200 text-[10px] ml-0.5">▼ 0.1%</span>
            </span>
            <span className="hidden lg:flex items-center gap-1">
              Platinum:
              <span className="font-semibold ml-1">₹3,210/g</span>
              <span className="text-green-200 text-[10px] ml-0.5">▲ 0.5%</span>
            </span>
          </div>
          <span className="opacity-80 hidden sm:block font-sans">
            Updated: 17 Mar 2026, 11:58 AM IST
          </span>
        </div>
      </div>
      {/* Main nav */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/homepage" className="flex items-center gap-2.5">
            <AppLogo size={36} />
            <div className="flex flex-col leading-none">
              <span className="font-display font-800 text-lg text-gold-500 tracking-tight">
                DelhiBullion
              </span>
              <span className="text-[10px] text-muted-foreground font-medium tracking-widest uppercase">
                Price Comparison
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks?.map((link) => {
              const isActive = pathname === link?.href;
              return (
                <Link
                  key={link?.href}
                  href={link?.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? "bg-gold-50 text-gold-500" :"text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <link.icon size={16} />
                  {link?.label}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+911141234567"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Phone size={14} />
              <span className="font-medium">+91 11 4123 4567</span>
            </a>
            <Link
              href="/seller-dashboard"
              className="btn-gold text-sm px-4 py-2 rounded-lg inline-flex items-center gap-1.5"
            >
              <Store size={15} />
              List Your Shop
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-white animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {navLinks?.map((link) => {
              const isActive = pathname === link?.href;
              return (
                <Link
                  key={link?.href}
                  href={link?.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-gold-50 text-gold-500" :"text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <link.icon size={18} />
                  {link?.label}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-border mt-2">
              <Link
                href="/seller-dashboard"
                onClick={() => setMobileOpen(false)}
                className="btn-gold w-full text-center block text-sm py-3 rounded-lg"
              >
                List Your Shop — Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}