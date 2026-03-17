"use client";

import { MapPin, Phone, Clock, ExternalLink, Star, Award } from "lucide-react";
import Link from "next/link";

const sellers = [
  {
    id: 1,
    name: "Hazuri Jewellers",
    locality: "Karol Bagh",
    gold24k: 7798,
    gold22k: 7145,
    silver: 93.5,
    making: "8%",
    lastUpdated: "12 min ago",
    fresh: true,
    best: true,
    verified: true,
    rating: 4.8,
    reviews: 312,
    phone: "+91 98100 11234",
    mapLink: "https://maps.google.com",
  },
  {
    id: 2,
    name: "Dariba Kalan Silvers",
    locality: "Chandni Chowk",
    gold24k: 7810,
    gold22k: 7158,
    silver: 92.8,
    making: "6%",
    lastUpdated: "28 min ago",
    fresh: true,
    best: false,
    verified: true,
    rating: 4.6,
    reviews: 208,
    phone: "+91 98101 22345",
    mapLink: "https://maps.google.com",
  },
  {
    id: 3,
    name: "Mehta Gold Palace",
    locality: "Lajpat Nagar",
    gold24k: 7825,
    gold22k: 7170,
    silver: 94.0,
    making: "10%",
    lastUpdated: "1 hr ago",
    fresh: true,
    best: false,
    verified: true,
    rating: 4.5,
    reviews: 178,
    phone: "+91 98102 33456",
    mapLink: "https://maps.google.com",
  },
  {
    id: 4,
    name: "Tanishq — CP",
    locality: "Connaught Place",
    gold24k: 7842,
    gold22k: 7185,
    silver: 95.0,
    making: "12%",
    lastUpdated: "45 min ago",
    fresh: true,
    best: false,
    verified: true,
    rating: 4.9,
    reviews: 1240,
    phone: "+91 98103 44567",
    mapLink: "https://maps.google.com",
  },
  {
    id: 5,
    name: "Bharat Bullion House",
    locality: "Paharganj",
    gold24k: 7800,
    gold22k: 7148,
    silver: 93.8,
    making: "7%",
    lastUpdated: "2 hr ago",
    fresh: false,
    best: false,
    verified: true,
    rating: 4.3,
    reviews: 95,
    phone: "+91 98104 55678",
    mapLink: "https://maps.google.com",
  },
  {
    id: 6,
    name: "Surana Jewels",
    locality: "South Extension",
    gold24k: 7855,
    gold22k: 7198,
    silver: 94.5,
    making: "11%",
    lastUpdated: "38 min ago",
    fresh: true,
    best: false,
    verified: false,
    rating: 4.2,
    reviews: 64,
    phone: "+91 98105 66789",
    mapLink: "https://maps.google.com",
  },
];

export default function TopSellerCards({ compact }: { compact?: boolean }) {
  if (compact) {
    // Compact sidebar version: top 4 sellers ranked by gold24k price
    const sorted = [...sellers].sort((a, b) => a.gold24k - b.gold24k).slice(0, 4);
    return (
      <div className="card-elevated p-5 h-full">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-700 text-slate-900">
            Cheapest Gold Today
          </h2>
          <Link
            href="/seller-listings-page"
            className="text-xs text-gold-500 font-600 hover:underline"
          >
            See all →
          </Link>
        </div>
        <div className="space-y-3">
          {sorted.map((s, idx) => (
            <div
              key={s.id}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-800 shrink-0 ${
                  idx === 0
                    ? "bg-gold-100 text-gold-700"
                    : idx === 1
                    ? "bg-slate-100 text-slate-600" :"bg-orange-50 text-orange-600"
                }`}
              >
                {idx + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-600 text-slate-900 truncate">
                  {s.name}
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <MapPin size={10} />
                  {s.locality}
                </p>
              </div>
              <div className="text-right">
                <p className="price-value text-sm font-700 text-slate-900">
                  ₹{s.gold24k.toLocaleString("en-IN")}
                </p>
                {idx === 0 && (
                  <span className="best-price-badge text-[9px]">Best</span>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            Gold 24K rates · Updated live
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-700 text-slate-900">
          Featured Jewellers in Delhi
        </h2>
        <Link
          href="/seller-listings-page"
          className="btn-outline-gold text-sm px-4 py-2 rounded-lg inline-flex items-center gap-1.5"
        >
          View All Jewellers
          <ExternalLink size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-4">
        {sellers.map((seller) => (
          <div
            key={seller.id}
            className="card-elevated card-hover p-5 cursor-pointer animate-fade-in"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-700 text-slate-900 truncate">
                    {seller.name}
                  </h3>
                  {seller.best && (
                    <span className="best-price-badge flex items-center gap-1">
                      <Award size={9} /> Best Price
                    </span>
                  )}
                  {seller.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-600 text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded-full">
                      ✓ Verified
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                  <MapPin size={11} />
                  {seller.locality}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Star size={12} className="text-gold-400 fill-gold-400" />
                <span className="text-xs font-600 text-slate-700">
                  {seller.rating}
                </span>
                <span className="text-xs text-muted-foreground">
                  ({seller.reviews})
                </span>
              </div>
            </div>

            {/* Prices grid */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-gold-50 rounded-lg p-2.5">
                <p className="text-[10px] text-gold-600 font-600 uppercase tracking-wide">
                  Gold 24K
                </p>
                <p className="price-value text-base font-700 text-slate-900 mt-0.5">
                  ₹{seller.gold24k.toLocaleString("en-IN")}
                </p>
                <p className="text-[10px] text-slate-400 font-mono">/gram</p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-2.5">
                <p className="text-[10px] text-yellow-600 font-600 uppercase tracking-wide">
                  Gold 22K
                </p>
                <p className="price-value text-base font-700 text-slate-900 mt-0.5">
                  ₹{seller.gold22k.toLocaleString("en-IN")}
                </p>
                <p className="text-[10px] text-slate-400 font-mono">/gram</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-2.5">
                <p className="text-[10px] text-slate-500 font-600 uppercase tracking-wide">
                  Silver
                </p>
                <p className="price-value text-base font-700 text-slate-900 mt-0.5">
                  ₹{seller.silver.toFixed(2)}
                </p>
                <p className="text-[10px] text-slate-400 font-mono">/gram</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-2.5">
                <p className="text-[10px] text-orange-600 font-600 uppercase tracking-wide">
                  Making Charges
                </p>
                <p className="price-value text-base font-700 text-slate-900 mt-0.5">
                  {seller.making}
                </p>
                <p className="text-[10px] text-slate-400">of gold value</p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div className="flex items-center gap-1.5">
                <Clock size={11} className="text-muted-foreground" />
                <span
                  className={`text-[11px] font-500 ${
                    seller.fresh ? "text-green-600" : "text-amber-600"
                  }`}
                >
                  {seller.lastUpdated}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={seller.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-muted-foreground hover:text-slate-700 transition-colors"
                  title="Open in Google Maps"
                >
                  <MapPin size={14} />
                </a>
                <a
                  href={`tel:${seller.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-muted-foreground hover:text-slate-700 transition-colors"
                  title="Call seller"
                >
                  <Phone size={14} />
                </a>
                <Link
                  href="/seller-listings-page"
                  className="btn-gold text-xs px-3 py-1.5 rounded-lg"
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}