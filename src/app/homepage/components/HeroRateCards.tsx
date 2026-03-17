"use client";

import { TrendingUp, TrendingDown, Minus, RefreshCw } from "lucide-react";
import { useState } from "react";

const metalRates = [
  {
    id: "gold_24k",
    label: "Gold 24K",
    sublabel: "999 purity · per gram",
    value: 7842,
    prevValue: 7819,
    change: +23,
    changePct: +0.29,
    unit: "₹/g",
    color: "gold",
    bgClass: "from-gold-50 to-amber-50",
    borderClass: "border-gold-200",
    iconBg: "bg-gold-100",
    iconColor: "text-gold-600",
    mcxRef: 7831,
  },
  {
    id: "gold_22k",
    label: "Gold 22K",
    sublabel: "916 purity · per gram",
    value: 7185,
    prevValue: 7164,
    change: +21,
    changePct: +0.29,
    unit: "₹/g",
    color: "gold",
    bgClass: "from-yellow-50 to-gold-50",
    borderClass: "border-yellow-200",
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-700",
    mcxRef: 7178,
  },
  {
    id: "silver",
    label: "Silver",
    sublabel: "999 purity · per gram",
    value: 94.5,
    prevValue: 94.62,
    change: -0.12,
    changePct: -0.13,
    unit: "₹/g",
    color: "silver",
    bgClass: "from-slate-50 to-gray-50",
    borderClass: "border-slate-200",
    iconBg: "bg-slate-100",
    iconColor: "text-slate-500",
    mcxRef: 94.2,
  },
  {
    id: "platinum",
    label: "Platinum",
    sublabel: "950 purity · per gram",
    value: 3210,
    prevValue: 3194,
    change: +16,
    changePct: +0.5,
    unit: "₹/g",
    color: "platinum",
    bgClass: "from-indigo-50 to-purple-50",
    borderClass: "border-indigo-200",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-500",
    mcxRef: 3205,
  },
  {
    id: "diamond",
    label: "Diamond",
    sublabel: "1 carat · VS2 clarity",
    value: 312000,
    prevValue: 312000,
    change: 0,
    changePct: 0,
    unit: "₹/ct",
    color: "diamond",
    bgClass: "from-cyan-50 to-sky-50",
    borderClass: "border-cyan-200",
    iconBg: "bg-cyan-100",
    iconColor: "text-cyan-600",
    mcxRef: null,
  },
];

function MetalIcon({ id }: { id: string }) {
  const icons: Record<string, string> = {
    gold_24k: "Au",
    gold_22k: "Au",
    silver: "Ag",
    platinum: "Pt",
    diamond: "◇",
  };
  return (
    <span className="font-mono text-sm font-700">{icons[id] || "·"}</span>
  );
}

export default function HeroRateCards() {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">
          MCX reference rates shown alongside Delhi market rates
        </p>
        <button
          onClick={handleRefresh}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-gold-500 transition-colors px-3 py-1.5 rounded-lg hover:bg-gold-50"
        >
          <RefreshCw
            size={13}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh Rates
        </button>
      </div>

      {/* 5 cards: 3+2 layout — first row 3, second row 2 centered */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
        {metalRates.map((metal, idx) => {
          const isUp = metal.change > 0;
          const isDown = metal.change < 0;
          const isFlat = metal.change === 0;

          return (
            <div
              key={metal.id}
              className={`card-hover bg-gradient-to-br ${metal.bgClass} border ${metal.borderClass} rounded-xl p-4 cursor-pointer animate-fade-in ${
                idx === 4
                  ? "col-span-2 sm:col-span-1 xl:col-span-1" :""
              }`}
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div
                  className={`w-9 h-9 rounded-lg ${metal.iconBg} ${metal.iconColor} flex items-center justify-center`}
                >
                  <MetalIcon id={metal.id} />
                </div>
                {isUp && (
                  <span className="ticker-badge ticker-up">
                    <TrendingUp size={11} />
                    +{metal.changePct.toFixed(2)}%
                  </span>
                )}
                {isDown && (
                  <span className="ticker-badge ticker-down">
                    <TrendingDown size={11} />
                    {metal.changePct.toFixed(2)}%
                  </span>
                )}
                {isFlat && (
                  <span className="ticker-badge ticker-neutral">
                    <Minus size={11} />
                    0.00%
                  </span>
                )}
              </div>

              {/* Label */}
              <p className="text-xs font-600 text-slate-500 uppercase tracking-wide mb-0.5">
                {metal.label}
              </p>
              <p className="text-[10px] text-slate-400 mb-2">{metal.sublabel}</p>

              {/* Value */}
              <p
                className={`price-value text-2xl font-700 ${
                  isUp
                    ? "text-slate-900"
                    : isDown
                    ? "text-red-700" :"text-slate-900"
                }`}
              >
                {metal.id === "diamond"
                  ? `₹${(metal.value / 1000).toFixed(0)}K`
                  : metal.value < 1000
                  ? `₹${metal.value.toFixed(2)}`
                  : `₹${metal.value.toLocaleString("en-IN")}`}
              </p>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                {metal.unit}
              </p>

              {/* Change */}
              {!isFlat && (
                <p
                  className={`text-xs font-mono mt-1.5 ${
                    isUp ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {isUp ? "+" : ""}
                  {metal.change < 1 && metal.change > -1
                    ? metal.change.toFixed(2)
                    : metal.change.toLocaleString("en-IN")}{" "}
                  from yesterday
                </p>
              )}
              {isFlat && (
                <p className="text-xs font-mono mt-1.5 text-slate-400">
                  Unchanged from yesterday
                </p>
              )}

              {/* MCX ref */}
              {metal.mcxRef && (
                <div className="mt-2.5 pt-2.5 border-t border-white/60">
                  <p className="text-[10px] text-slate-400">
                    MCX Ref:{" "}
                    <span className="font-mono font-500 text-slate-500">
                      ₹{metal.mcxRef.toLocaleString("en-IN")}/g
                    </span>
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}