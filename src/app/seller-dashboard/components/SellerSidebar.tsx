"use client";

import { LayoutDashboard, TrendingUp, Percent, Store, ClipboardList, ChevronLeft, ChevronRight, LogOut, ExternalLink,  } from "lucide-react";
import AppLogo from "@/components/ui/AppLogo";
import Link from "next/link";
import type { DashboardSection } from "./SellerDashboardLayout";

const navItems = [
  {
    key: "overview" as DashboardSection,
    label: "Overview",
    icon: LayoutDashboard,
    badge: null,
  },
  {
    key: "prices" as DashboardSection,
    label: "Update Prices",
    icon: TrendingUp,
    badge: "Live",
  },
  {
    key: "making" as DashboardSection,
    label: "Making Charges",
    icon: Percent,
    badge: null,
  },
  {
    key: "shop" as DashboardSection,
    label: "Shop Details",
    icon: Store,
    badge: null,
  },
  {
    key: "activity" as DashboardSection,
    label: "Activity Log",
    icon: ClipboardList,
    badge: "12",
  },
];

export default function SellerSidebar({
  activeSection,
  setSection,
  collapsed,
  setCollapsed,
}: {
  activeSection: DashboardSection;
  setSection: (s: DashboardSection) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) {
  return (
    <aside
      className={`fixed top-0 left-0 h-full z-40 bg-white border-r border-border flex flex-col transition-all duration-300 ${
        collapsed ? "w-16" : "w-60"
      }`}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-border shrink-0">
        {collapsed ? (
          <AppLogo size={28} />
        ) : (
          <div className="flex items-center gap-2.5">
            <AppLogo size={28} />
            <div className="flex flex-col leading-none min-w-0">
              <span className="font-display font-800 text-sm text-gold-500 truncate">
                DelhiBullion</span>
              <span className="text-[10px] text-muted-foreground font-medium tracking-widest uppercase truncate">
                Seller Portal
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Seller info */}
      {!collapsed && (
        <div className="px-4 py-3 border-b border-border bg-gold-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gold-100 flex items-center justify-center shrink-0">
              <span className="text-xs font-800 text-gold-700">HJ</span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-700 text-slate-900 truncate">
                Hazuri Jewellers
              </p>
              <p className="text-[10px] text-muted-foreground truncate">
                Karol Bagh · Verified
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {!collapsed && (
          <p className="text-[10px] font-700 text-slate-400 uppercase tracking-widest px-2 mb-2">
            Dashboard
          </p>
        )}
        {navItems.map((item) => {
          const isActive = activeSection === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setSection(item.key)}
              title={collapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 text-left group relative ${
                isActive
                  ? "bg-gold-50 text-gold-600" :"text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              <item.icon
                size={18}
                className={`shrink-0 ${isActive ? "text-gold-500" : ""}`}
              />
              {!collapsed && (
                <>
                  <span className="text-sm font-600 flex-1 truncate">
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-700 px-1.5 py-0.5 rounded-full ${
                        item.badge === "Live" ?"bg-green-100 text-green-700" :"bg-gold-100 text-gold-700"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {/* Tooltip for collapsed */}
              {collapsed && (
                <div className="absolute left-full ml-2 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-600 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                  {item.label}
                  {item.badge && (
                    <span className="ml-1.5 text-gold-300">{item.badge}</span>
                  )}
                </div>
              )}
            </button>
          );
        })}

        {!collapsed && (
          <>
            <div className="pt-3 mt-3 border-t border-border">
              <p className="text-[10px] font-700 text-slate-400 uppercase tracking-widest px-2 mb-2">
                Quick Links
              </p>
            </div>
            <Link
              href="/homepage"
              target="_blank"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-all text-sm font-600"
            >
              <ExternalLink size={16} className="shrink-0" />
              View Public Listing
            </Link>
          </>
        )}
      </nav>

      {/* Bottom: collapse + logout */}
      <div className="px-2 py-3 border-t border-border space-y-1">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-all"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight size={18} />
          ) : (
            <>
              <ChevronLeft size={18} />
              <span className="text-sm font-600">Collapse</span>
            </>
          )}
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition-all group relative">
          <LogOut size={18} className="shrink-0" />
          {!collapsed && (
            <span className="text-sm font-600">Sign Out</span>
          )}
          {collapsed && (
            <div className="absolute left-full ml-2 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-600 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
              Sign Out
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}