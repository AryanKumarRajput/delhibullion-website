"use client";

import { useState } from "react";
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,  } from "recharts";

const intraday24K = [
  { time: "09:00", price: 7798, volume: 42 },
  { time: "09:30", price: 7805, volume: 67 },
  { time: "10:00", price: 7812, volume: 88 },
  { time: "10:30", price: 7820, volume: 74 },
  { time: "11:00", price: 7808, volume: 55 },
  { time: "11:30", price: 7815, volume: 61 },
  { time: "12:00", price: 7830, volume: 92 },
  { time: "12:30", price: 7842, volume: 108 },
];

const weekly24K = [
  { time: "11 Mar", price: 7720, volume: 320 },
  { time: "12 Mar", price: 7745, volume: 280 },
  { time: "13 Mar", price: 7698, volume: 410 },
  { time: "14 Mar", price: 7715, volume: 355 },
  { time: "15 Mar", price: 7780, volume: 290 },
  { time: "16 Mar", price: 7819, volume: 445 },
  { time: "17 Mar", price: 7842, volume: 480 },
];

const monthly24K = [
  { time: "17 Feb", price: 7580 },
  { time: "20 Feb", price: 7620 },
  { time: "23 Feb", price: 7590 },
  { time: "26 Feb", price: 7650 },
  { time: "01 Mar", price: 7680 },
  { time: "04 Mar", price: 7640 },
  { time: "07 Mar", price: 7700 },
  { time: "10 Mar", price: 7720 },
  { time: "13 Mar", price: 7698 },
  { time: "17 Mar", price: 7842 },
];

const ranges = [
  { label: "Today", key: "today", data: intraday24K },
  { label: "7 Days", key: "week", data: weekly24K },
  { label: "30 Days", key: "month", data: monthly24K },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-border rounded-xl shadow-card-hover p-3 text-sm">
      <p className="text-xs text-muted-foreground font-medium mb-1.5">{label}</p>
      <p className="font-mono font-700 text-slate-900 text-base">
        ₹{payload[0]?.value?.toLocaleString("en-IN")}/g
      </p>
      {payload[1] && (
        <p className="text-xs text-slate-500 mt-0.5">
          MCX Ref: ₹{(payload[0]?.value - 11).toLocaleString("en-IN")}/g
        </p>
      )}
    </div>
  );
};

export default function PriceTrendChart() {
  const [activeRange, setActiveRange] = useState("today");
  const currentData = ranges.find((r) => r.key === activeRange)?.data || intraday24K;
  const minPrice = Math.min(...currentData.map((d) => d.price));
  const maxPrice = Math.max(...currentData.map((d) => d.price));
  const currentPrice = currentData[currentData.length - 1]?.price;
  const firstPrice = currentData[0]?.price;
  const priceChange = currentPrice - firstPrice;
  const pctChange = ((priceChange / firstPrice) * 100).toFixed(2);

  return (
    <div className="card-elevated p-5 h-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-base font-700 text-slate-900">
            Gold 24K — Price Trend
          </h2>
          <div className="flex items-center gap-3 mt-1">
            <span className="price-value text-2xl font-700 text-slate-900">
              ₹{currentPrice?.toLocaleString("en-IN")}
            </span>
            <span
              className={`ticker-badge ${
                priceChange >= 0 ? "ticker-up" : "ticker-down"
              }`}
            >
              {priceChange >= 0 ? "+" : ""}
              {priceChange.toLocaleString("en-IN")} ({pctChange}%)
            </span>
          </div>
        </div>
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
          {ranges.map((r) => (
            <button
              key={r.key}
              onClick={() => setActiveRange(r.key)}
              className={`px-3 py-1.5 rounded-md text-xs font-600 transition-all duration-150 ${
                activeRange === r.key
                  ? "bg-white text-gold-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={currentData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#B8860B" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#B8860B" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(var(--border))"
            vertical={false}
          />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))", fontFamily: "IBM Plex Mono" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[minPrice - 30, maxPrice + 30]}
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))", fontFamily: "IBM Plex Mono" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `₹${v.toLocaleString("en-IN")}`}
            width={72}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="price"
            stroke="#B8860B"
            strokeWidth={2.5}
            fill="url(#goldGradient)"
            dot={false}
            activeDot={{ r: 5, fill: "#B8860B", strokeWidth: 2, stroke: "white" }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
        <span>
          Range:{" "}
          <span className="font-mono text-slate-600">
            ₹{minPrice.toLocaleString("en-IN")} – ₹{maxPrice.toLocaleString("en-IN")}
          </span>
        </span>
        <span>Source: MCX + Delhi jewellers · 15 min delay</span>
      </div>
    </div>
  );
}