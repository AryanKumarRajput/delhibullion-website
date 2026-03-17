"use client";

import {
  Award,
  TrendingDown,
  BarChart2,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function MarketSummaryBanner() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Best Price */}
      <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="w-9 h-9 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
          <Award size={18} className="text-green-600" />
        </div>
        <div>
          <p className="text-xs font-600 text-green-700 uppercase tracking-wide mb-0.5">
            Best Price Today
          </p>
          <p className="text-sm font-700 text-slate-900">
            Hazuri Jewellers
          </p>
          <p className="text-xs text-slate-500 font-mono">
            Gold 24K @ ₹7,798/g
          </p>
          <Link
            href="/seller-listings-page"
            className="text-xs text-green-600 font-600 flex items-center gap-1 mt-1 hover:underline"
          >
            View shop <ArrowRight size={11} />
          </Link>
        </div>
      </div>

      {/* Lowest Rate */}
      <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
          <TrendingDown size={18} className="text-blue-600" />
        </div>
        <div>
          <p className="text-xs font-600 text-blue-700 uppercase tracking-wide mb-0.5">
            Lowest Silver Rate
          </p>
          <p className="text-sm font-700 text-slate-900">
            Dariba Kalan Silvers
          </p>
          <p className="text-xs text-slate-500 font-mono">
            Silver @ ₹92.80/g
          </p>
          <Link
            href="/seller-listings-page"
            className="text-xs text-blue-600 font-600 flex items-center gap-1 mt-1 hover:underline"
          >
            View shop <ArrowRight size={11} />
          </Link>
        </div>
      </div>

      {/* Market Average */}
      <div className="flex items-start gap-3 bg-gold-50 border border-gold-200 rounded-xl p-4">
        <div className="w-9 h-9 rounded-lg bg-gold-100 flex items-center justify-center shrink-0">
          <BarChart2 size={18} className="text-gold-600" />
        </div>
        <div>
          <p className="text-xs font-600 text-gold-700 uppercase tracking-wide mb-0.5">
            Delhi Market Average
          </p>
          <p className="text-sm font-700 text-slate-900 font-mono">
            ₹7,842 <span className="text-xs font-sans text-slate-500">/ gram</span>
          </p>
          <p className="text-xs text-slate-500">
            Across 28 verified sellers
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Price spread:{" "}
            <span className="font-mono text-slate-600">₹7,798 – ₹7,910</span>
          </p>
        </div>
      </div>

      {/* Stale price warning */}
      <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
          <AlertTriangle size={18} className="text-amber-600" />
        </div>
        <div>
          <p className="text-xs font-600 text-amber-700 uppercase tracking-wide mb-0.5">
            Rates Pending Update
          </p>
          <p className="text-sm font-700 text-slate-900">
            4 sellers not updated
          </p>
          <p className="text-xs text-slate-500">
            Prices older than 8 hours
          </p>
          <p className="text-xs text-amber-600 font-500 mt-1">
            Always confirm before visiting
          </p>
        </div>
      </div>
    </div>
  );
}