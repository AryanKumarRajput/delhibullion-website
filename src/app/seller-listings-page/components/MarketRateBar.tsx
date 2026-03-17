"use client";

import { TrendingUp, TrendingDown } from "lucide-react";

const rates = [
  { label: "Gold 24K Avg", value: "₹7,842", change: "+0.29%", up: true },
  { label: "Gold 22K Avg", value: "₹7,185", change: "+0.29%", up: true },
  { label: "Silver Avg", value: "₹94.50", change: "−0.13%", up: false },
  { label: "Platinum Avg", value: "₹3,210", change: "+0.50%", up: true },
  { label: "Diamond Avg", value: "₹3.12L/ct", change: "0.00%", up: null },
  { label: "Sellers Active", value: "24 / 28", change: "Live now", up: null },
];

export default function MarketRateBar() {
  return (
    <div className="bg-white border border-border rounded-xl px-4 py-3 flex flex-wrap gap-x-6 gap-y-2 items-center">
      <span className="text-xs font-700 text-slate-400 uppercase tracking-widest shrink-0">
        Delhi Avg
      </span>
      {rates?.map((r) => (
        <div key={r?.label} className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-muted-foreground font-500">{r?.label}:</span>
          <span className="price-value text-sm font-700 text-slate-900">
            {r?.value}
          </span>
          {r?.up === true && (
            <span className="flex items-center gap-0.5 text-[11px] text-green-600 font-mono">
              <TrendingUp size={11} />
              {r?.change}
            </span>
          )}
          {r?.up === false && (
            <span className="flex items-center gap-0.5 text-[11px] text-red-500 font-mono">
              <TrendingDown size={11} />
              {r?.change}
            </span>
          )}
          {r?.up === null && (
            <span className="text-[11px] text-slate-400 font-mono">{r?.change}</span>
          )}
        </div>
      ))}
    </div>
  );
}