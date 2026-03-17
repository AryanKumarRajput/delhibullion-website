"use client";

import { useState } from "react";
import {
  TrendingUp,
  Store,
  Percent,
  CheckCircle,
  AlertCircle,
  Clock,
  Filter,
  Download,
  ChevronDown,
} from "lucide-react";

// Backend integration: GET /api/seller/activity?page=1&limit=20 with auth token
const activityData = [
  {
    id: 1,
    type: "price_update",
    icon: TrendingUp,
    iconBg: "bg-gold-100",
    iconColor: "text-gold-600",
    title: "Prices updated",
    detail: "Gold 24K: ₹7,798/g · Gold 22K: ₹7,145/g · Silver: ₹93.50/g",
    timestamp: "17 Mar 2026, 11:46 AM",
    status: "success",
    changedBy: "Ramesh Hazuri",
  },
  {
    id: 2,
    type: "price_update",
    icon: TrendingUp,
    iconBg: "bg-gold-100",
    iconColor: "text-gold-600",
    title: "Prices updated",
    detail: "Platinum: ₹3,190/g · Diamond: ₹3,08,000/ct",
    timestamp: "17 Mar 2026, 09:32 AM",
    status: "success",
    changedBy: "Ramesh Hazuri",
  },
  {
    id: 3,
    type: "making_update",
    icon: Percent,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Making charges updated",
    detail: "Necklace: 8% · Ring: 10% · Earring: 12% · Chain: 6%",
    timestamp: "16 Mar 2026, 04:15 PM",
    status: "success",
    changedBy: "Ramesh Hazuri",
  },
  {
    id: 4,
    type: "price_update",
    icon: TrendingUp,
    iconBg: "bg-gold-100",
    iconColor: "text-gold-600",
    title: "Prices updated",
    detail: "Gold 24K: ₹7,819/g · Gold 22K: ₹7,164/g · Silver: ₹94.62/g",
    timestamp: "16 Mar 2026, 10:08 AM",
    status: "success",
    changedBy: "Ramesh Hazuri",
  },
  {
    id: 5,
    type: "shop_update",
    icon: Store,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    title: "Shop details updated",
    detail: "Updated: Business hours (10:00–20:00), WhatsApp number added",
    timestamp: "15 Mar 2026, 02:44 PM",
    status: "success",
    changedBy: "Ramesh Hazuri",
  },
  {
    id: 6,
    type: "price_update",
    icon: TrendingUp,
    iconBg: "bg-gold-100",
    iconColor: "text-gold-600",
    title: "Prices updated",
    detail: "Gold 24K: ₹7,780/g · Silver: ₹93.20/g",
    timestamp: "15 Mar 2026, 09:55 AM",
    status: "success",
    changedBy: "Ramesh Hazuri",
  },
  {
    id: 7,
    type: "price_update",
    icon: TrendingUp,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    title: "Prices marked stale",
    detail: "No update received for 24+ hours — prices hidden from comparison",
    timestamp: "13 Mar 2026, 11:00 AM",
    status: "warning",
    changedBy: "System",
  },
  {
    id: 8,
    type: "price_update",
    icon: TrendingUp,
    iconBg: "bg-gold-100",
    iconColor: "text-gold-600",
    title: "Prices updated",
    detail: "Gold 24K: ₹7,698/g · Gold 22K: ₹7,052/g · Platinum: ₹3,185/g",
    timestamp: "13 Mar 2026, 09:20 AM",
    status: "success",
    changedBy: "Ramesh Hazuri",
  },
  {
    id: 9,
    type: "making_update",
    icon: Percent,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Making charges updated",
    detail: "Coin: 2% + ₹50 flat · Bracelet: 9% · Bangle: 7%",
    timestamp: "12 Mar 2026, 03:30 PM",
    status: "success",
    changedBy: "Ramesh Hazuri",
  },
  {
    id: 10,
    type: "shop_update",
    icon: Store,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    title: "Shop description updated",
    detail: "Updated shop bio and added BIS licence number",
    timestamp: "10 Mar 2026, 11:15 AM",
    status: "success",
    changedBy: "Ramesh Hazuri",
  },
  {
    id: 11,
    type: "price_update",
    icon: TrendingUp,
    iconBg: "bg-gold-100",
    iconColor: "text-gold-600",
    title: "Prices updated",
    detail: "Gold 24K: ₹7,720/g · Silver: ₹93.80/g · Diamond: ₹3,07,000/ct",
    timestamp: "09 Mar 2026, 09:45 AM",
    status: "success",
    changedBy: "Ramesh Hazuri",
  },
  {
    id: 12,
    type: "shop_update",
    icon: Store,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    title: "Seller account verified",
    detail: "GST and BIS licence verified by DelhiBullion team — Verified badge added",
    timestamp: "01 Mar 2026, 02:00 PM",
    status: "success",
    changedBy: "DelhiBullion Admin",
  },
];

type FilterType = "all" | "price_update" | "making_update" | "shop_update";

export default function ActivityLog() {
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [showCount, setShowCount] = useState(8);

  const filtered = activityData.filter(
    (a) => filterType === "all" || a.type === filterType
  );
  const visible = filtered.slice(0, showCount);

  const filterOptions: { key: FilterType; label: string; count: number }[] = [
    { key: "all", label: "All Activity", count: activityData.length },
    {
      key: "price_update",
      label: "Price Updates",
      count: activityData.filter((a) => a.type === "price_update").length,
    },
    {
      key: "making_update",
      label: "Making Charges",
      count: activityData.filter((a) => a.type === "making_update").length,
    },
    {
      key: "shop_update",
      label: "Shop Changes",
      count: activityData.filter((a) => a.type === "shop_update").length,
    },
  ];

  return (
    <div className="space-y-5 animate-fade-in max-w-3xl">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-800 text-slate-900">Activity Log</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            All changes made to your prices, making charges, and shop details
          </p>
        </div>
        <button className="btn-outline-gold text-sm px-4 py-2 rounded-lg inline-flex items-center gap-1.5">
          <Download size={14} />
          Export CSV
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1 w-fit flex-wrap">
        {filterOptions.map((opt) => (
          <button
            key={opt.key}
            onClick={() => {
              setFilterType(opt.key);
              setShowCount(8);
            }}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-600 transition-all ${
              filterType === opt.key
                ? "bg-white text-gold-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {opt.label}
            <span
              className={`text-[10px] font-700 px-1.5 py-0.5 rounded-full ${
                filterType === opt.key
                  ? "bg-gold-100 text-gold-700" :"bg-slate-200 text-slate-500"
              }`}
            >
              {opt.count}
            </span>
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="card-elevated overflow-hidden">
        {visible.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
              <Clock size={22} className="text-slate-400" />
            </div>
            <p className="text-sm font-600 text-slate-700">No activity yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Changes you make will appear here
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {visible.map((item, idx) => (
              <div
                key={item.id}
                className="flex items-start gap-4 px-5 py-4 hover:bg-slate-50/80 transition-colors group animate-fade-in"
                style={{ animationDelay: `${idx * 40}ms` }}
              >
                {/* Icon */}
                <div
                  className={`w-9 h-9 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0 mt-0.5`}
                >
                  <item.icon size={16} className={item.iconColor} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <p className="text-sm font-700 text-slate-900">
                        {item.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {item.status === "success" ? (
                        <CheckCircle
                          size={14}
                          className="text-green-500"
                          title="Successful"
                        />
                      ) : (
                        <AlertCircle
                          size={14}
                          className="text-amber-500"
                          title="Warning"
                        />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock size={11} />
                      {item.timestamp}
                    </span>
                    <span className="text-[11px] text-slate-400">·</span>
                    <span className="text-[11px] text-muted-foreground font-500">
                      {item.changedBy}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Load more */}
        {filtered.length > showCount && (
          <div className="px-5 py-4 border-t border-border bg-slate-50/50 text-center">
            <button
              onClick={() => setShowCount((c) => c + 8)}
              className="text-sm font-600 text-gold-600 hover:text-gold-700 inline-flex items-center gap-1.5 transition-colors"
            >
              <ChevronDown size={15} />
              Load {Math.min(8, filtered.length - showCount)} more entries
            </button>
          </div>
        )}
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Updates (30d)", value: "28", icon: TrendingUp, color: "text-gold-600 bg-gold-50" },
          { label: "Price Updates", value: "21", icon: TrendingUp, color: "text-blue-600 bg-blue-50" },
          { label: "Days Since Stale", value: "4", icon: CheckCircle, color: "text-green-600 bg-green-50" },
          { label: "Avg Updates/Day", value: "0.9", icon: Clock, color: "text-purple-600 bg-purple-50" },
        ].map((stat) => (
          <div key={stat.label} className="card-elevated p-4">
            <div className={`w-8 h-8 rounded-lg ${stat.color.split(" ")[1]} flex items-center justify-center mb-2`}>
              <stat.icon size={15} className={stat.color.split(" ")[0]} />
            </div>
            <p className="price-value text-xl font-800 text-slate-900">
              {stat.value}
            </p>
            <p className="text-[11px] text-muted-foreground font-500 mt-0.5">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}