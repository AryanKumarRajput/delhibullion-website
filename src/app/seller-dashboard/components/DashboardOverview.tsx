"use client";

import { TrendingUp, TrendingDown, Eye, Phone, Clock, CheckCircle, ArrowRight, BarChart2, Star,  } from "lucide-react";
import type { DashboardSection } from "./SellerDashboardLayout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const viewsData = [
  { day: "Mon", views: 42 },
  { day: "Tue", views: 67 },
  { day: "Wed", views: 55 },
  { day: "Thu", views: 88 },
  { day: "Fri", views: 72 },
  { day: "Sat", views: 134 },
  { day: "Sun", views: 98 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-border rounded-lg shadow-card p-2.5 text-xs">
      <p className="text-muted-foreground mb-1">{label}</p>
      <p className="font-700 text-slate-900">{payload[0].value} profile views</p>
    </div>
  );
};

export default function DashboardOverview({
  setSection,
}: {
  setSection: (s: DashboardSection) => void;
}) {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-800 text-slate-900">
            Good morning, Hazuri Jewellers 👋
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Monday, 17 March 2026 · Your shop is live and visible to buyers
          </p>
        </div>
        <button
          onClick={() => setSection("prices")}
          className="btn-gold text-sm px-4 py-2.5 rounded-lg inline-flex items-center gap-2"
        >
          <TrendingUp size={15} />
          Update Today's Prices
        </button>
      </div>

      {/* Status alert */}
      <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-xl p-4">
        <CheckCircle size={18} className="text-green-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-700 text-green-800">
            Your prices are live and up to date
          </p>
          <p className="text-xs text-green-600 mt-0.5">
            Last updated: 17 Mar 2026, 11:46 AM IST · Gold 24K @ ₹7,798/g ·
            Gold 22K @ ₹7,145/g · Silver @ ₹93.50/g
          </p>
        </div>
      </div>

      {/* KPI cards — 4 cards: 2×2 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-elevated p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
              <Eye size={17} className="text-blue-600" />
            </div>
            <span className="ticker-badge ticker-up">
              <TrendingUp size={10} />
              +18%
            </span>
          </div>
          <p className="text-xs font-600 text-muted-foreground uppercase tracking-wide mb-1">
            Profile Views (7d)
          </p>
          <p className="price-value text-2xl font-800 text-slate-900">556</p>
          <p className="text-xs text-muted-foreground mt-1">
            vs 471 last week
          </p>
        </div>

        <div className="card-elevated p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center">
              <Phone size={17} className="text-green-600" />
            </div>
            <span className="ticker-badge ticker-up">
              <TrendingUp size={10} />
              +6%
            </span>
          </div>
          <p className="text-xs font-600 text-muted-foreground uppercase tracking-wide mb-1">
            Contact Taps (7d)
          </p>
          <p className="price-value text-2xl font-800 text-slate-900">83</p>
          <p className="text-xs text-muted-foreground mt-1">
            vs 78 last week
          </p>
        </div>

        <div className="card-elevated p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="w-9 h-9 rounded-lg bg-gold-50 flex items-center justify-center">
              <BarChart2 size={17} className="text-gold-600" />
            </div>
            <span className="ticker-badge ticker-down">
              <TrendingDown size={10} />
              −2
            </span>
          </div>
          <p className="text-xs font-600 text-muted-foreground uppercase tracking-wide mb-1">
            Price Rank Today
          </p>
          <p className="price-value text-2xl font-800 text-green-700">#1</p>
          <p className="text-xs text-muted-foreground mt-1">
            Lowest Gold 24K in Delhi
          </p>
        </div>

        <div className="card-elevated p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center">
              <Star size={17} className="text-amber-500" />
            </div>
            <span className="ticker-badge ticker-neutral text-[10px]">
              Stable
            </span>
          </div>
          <p className="text-xs font-600 text-muted-foreground uppercase tracking-wide mb-1">
            Buyer Rating
          </p>
          <p className="price-value text-2xl font-800 text-slate-900">4.8</p>
          <p className="text-xs text-muted-foreground mt-1">312 reviews</p>
        </div>
      </div>

      {/* Chart + current prices */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Views chart */}
        <div className="xl:col-span-2 card-elevated p-5">
          <h3 className="text-sm font-700 text-slate-900 mb-4">
            Profile Views — Last 7 Days
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart
              data={viewsData}
              margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
                vertical={false}
              />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))", fontFamily: "IBM Plex Mono" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))", fontFamily: "IBM Plex Mono" }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="views"
                fill="#B8860B"
                radius={[4, 4, 0, 0]}
                opacity={0.85}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Current published prices */}
        <div className="card-elevated p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-700 text-slate-900">
              Published Prices
            </h3>
            <button
              onClick={() => setSection("prices")}
              className="text-xs text-gold-600 font-600 hover:underline flex items-center gap-1"
            >
              Edit <ArrowRight size={12} />
            </button>
          </div>
          <div className="space-y-2.5">
            {[
              { label: "Gold 24K", value: "₹7,798/g", color: "text-gold-600", bg: "bg-gold-50" },
              { label: "Gold 22K", value: "₹7,145/g", color: "text-yellow-600", bg: "bg-yellow-50" },
              { label: "Silver", value: "₹93.50/g", color: "text-slate-600", bg: "bg-slate-50" },
              { label: "Platinum", value: "₹3,190/g", color: "text-indigo-600", bg: "bg-indigo-50" },
              { label: "Diamond", value: "₹3.08L/ct", color: "text-cyan-600", bg: "bg-cyan-50" },
            ].map((p) => (
              <div
                key={p.label}
                className={`flex items-center justify-between ${p.bg} rounded-lg px-3 py-2`}
              >
                <span className={`text-xs font-600 ${p.color}`}>
                  {p.label}
                </span>
                <span className="price-value text-sm font-700 text-slate-900">
                  {p.value}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-border flex items-center gap-1.5 text-xs text-green-600">
            <Clock size={12} />
            <span>Updated 12 min ago</span>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="text-sm font-700 text-slate-700 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Update Prices", section: "prices" as DashboardSection, color: "border-gold-200 bg-gold-50 text-gold-700 hover:bg-gold-100", icon: TrendingUp },
            { label: "Edit Making Charges", section: "making" as DashboardSection, color: "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100", icon: BarChart2 },
            { label: "Update Shop Info", section: "shop" as DashboardSection, color: "border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100", icon: CheckCircle },
            { label: "View Activity", section: "activity" as DashboardSection, color: "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100", icon: Clock },
          ].map((action) => (
            <button
              key={action.label}
              onClick={() => setSection(action.section)}
              className={`flex items-center gap-2.5 p-3.5 rounded-xl border font-600 text-sm transition-all active:scale-95 ${action.color}`}
            >
              <action.icon size={16} className="shrink-0" />
              <span className="text-left leading-tight">{action.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}