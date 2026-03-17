"use client";

import { Menu, Bell, CheckCircle, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { DashboardSection } from "./SellerDashboardLayout";

const sectionTitles: Record<DashboardSection, { title: string; desc: string }> = {
  overview: { title: "Dashboard Overview", desc: "Your shop's live status and quick actions" },
  prices: { title: "Update Prices", desc: "Set your current gold, silver, platinum & diamond rates" },
  making: { title: "Making Charges", desc: "Configure charges by jewellery type" },
  shop: { title: "Shop Details", desc: "Manage your public listing information" },
  activity: { title: "Activity Log", desc: "Recent price updates and changes" },
};

export default function SellerTopbar({
  activeSection,
  onToggleSidebar,
}: {
  activeSection: DashboardSection;
  onToggleSidebar: () => void;
}) {
  const { title, desc } = sectionTitles[activeSection];

  return (
    <header className="h-16 bg-white border-b border-border flex items-center px-6 gap-4 sticky top-0 z-30">
      <button
        onClick={onToggleSidebar}
        className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
        aria-label="Toggle sidebar"
      >
        <Menu size={20} />
      </button>

      <div className="flex-1 min-w-0">
        <h1 className="text-base font-700 text-slate-900 truncate">{title}</h1>
        <p className="text-xs text-muted-foreground truncate hidden sm:block">
          {desc}
        </p>
      </div>

      {/* Last updated indicator */}
      <div className="hidden md:flex items-center gap-1.5 text-xs text-green-600 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
        <CheckCircle size={13} />
        <span className="font-600">Prices Live</span>
        <span className="text-green-500">· Updated 12 min ago</span>
      </div>

      {/* Notification bell */}
      <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors">
        <Bell size={18} />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
      </button>

      {/* View public listing */}
      <Link
        href="/seller-listings-page"
        target="_blank"
        className="hidden sm:flex items-center gap-1.5 text-xs font-600 text-gold-600 hover:text-gold-700 border border-gold-200 hover:border-gold-400 bg-gold-50 hover:bg-gold-100 px-3 py-1.5 rounded-lg transition-all"
      >
        <ExternalLink size={13} />
        Public Listing
      </Link>
    </header>
  );
}