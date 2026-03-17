"use client";

import { useState } from "react";
import { Search, ArrowUpDown, ArrowUp, ArrowDown, MapPin, Phone, ExternalLink, Star, Clock, ChevronLeft, ChevronRight, Award, CheckCircle, AlertCircle, Eye,  } from "lucide-react";


// Backend integration: replace with API call to /api/sellers?filters=...
const SELLERS_DATA = [
  {
    id: 1,
    name: "Hazuri Jewellers",
    locality: "Karol Bagh",
    verified: true,
    rating: 4.8,
    reviews: 312,
    gold24k: 7798,
    gold22k: 7145,
    silver: 93.50,
    platinum: 3190,
    diamond: 308000,
    makingCharges: 8,
    lastUpdated: "12 min ago",
    freshMins: 12,
    phone: "+91 98100 11234",
    address: "14/6, Ajmal Khan Road, Karol Bagh, New Delhi — 110005",
    mapLink: "https://maps.google.com/?q=Hazuri+Jewellers+Karol+Bagh",
    bestPrice: true,
    openNow: true,
  },
  {
    id: 2,
    name: "Dariba Kalan Silvers",
    locality: "Chandni Chowk",
    verified: true,
    rating: 4.6,
    reviews: 208,
    gold24k: 7810,
    gold22k: 7158,
    silver: 92.80,
    platinum: 3200,
    diamond: 310000,
    makingCharges: 6,
    lastUpdated: "28 min ago",
    freshMins: 28,
    phone: "+91 98101 22345",
    address: "Dariba Kalan Market, Chandni Chowk, New Delhi — 110006",
    mapLink: "https://maps.google.com/?q=Dariba+Kalan+Chandni+Chowk",
    bestPrice: false,
    openNow: true,
  },
  {
    id: 3,
    name: "Mehta Gold Palace",
    locality: "Lajpat Nagar",
    verified: true,
    rating: 4.5,
    reviews: 178,
    gold24k: 7825,
    gold22k: 7170,
    silver: 94.00,
    platinum: 3205,
    diamond: 312000,
    makingCharges: 10,
    lastUpdated: "1 hr ago",
    freshMins: 60,
    phone: "+91 98102 33456",
    address: "Block C, Lajpat Nagar Central Market, New Delhi — 110024",
    mapLink: "https://maps.google.com/?q=Mehta+Gold+Palace+Lajpat+Nagar",
    bestPrice: false,
    openNow: true,
  },
  {
    id: 4,
    name: "Tanishq — Connaught Place",
    locality: "Connaught Place",
    verified: true,
    rating: 4.9,
    reviews: 1240,
    gold24k: 7842,
    gold22k: 7185,
    silver: 95.00,
    platinum: 3215,
    diamond: 315000,
    makingCharges: 12,
    lastUpdated: "45 min ago",
    freshMins: 45,
    phone: "+91 98103 44567",
    address: "N-Block, Connaught Place, New Delhi — 110001",
    mapLink: "https://maps.google.com/?q=Tanishq+Connaught+Place",
    bestPrice: false,
    openNow: true,
  },
  {
    id: 5,
    name: "Bharat Bullion House",
    locality: "Paharganj",
    verified: true,
    rating: 4.3,
    reviews: 95,
    gold24k: 7800,
    gold22k: 7148,
    silver: 93.80,
    platinum: 3195,
    diamond: 309000,
    makingCharges: 7,
    lastUpdated: "2 hr ago",
    freshMins: 120,
    phone: "+91 98104 55678",
    address: "Main Bazaar, Paharganj, New Delhi — 110055",
    mapLink: "https://maps.google.com/?q=Bharat+Bullion+Paharganj",
    bestPrice: false,
    openNow: false,
  },
  {
    id: 6,
    name: "Surana Jewels",
    locality: "South Extension",
    verified: false,
    rating: 4.2,
    reviews: 64,
    gold24k: 7855,
    gold22k: 7198,
    silver: 94.50,
    platinum: 3220,
    diamond: 316000,
    makingCharges: 11,
    lastUpdated: "38 min ago",
    freshMins: 38,
    phone: "+91 98105 66789",
    address: "South Extension Part II, New Delhi — 110049",
    mapLink: "https://maps.google.com/?q=Surana+Jewels+South+Extension",
    bestPrice: false,
    openNow: true,
  },
  {
    id: 7,
    name: "Kalyani Jewellers",
    locality: "Greater Kailash",
    verified: true,
    rating: 4.7,
    reviews: 289,
    gold24k: 7815,
    gold22k: 7162,
    silver: 93.20,
    platinum: 3198,
    diamond: 311000,
    makingCharges: 9,
    lastUpdated: "55 min ago",
    freshMins: 55,
    phone: "+91 98106 77890",
    address: "M-Block Market, Greater Kailash I, New Delhi — 110048",
    mapLink: "https://maps.google.com/?q=Kalyani+Jewellers+GK1",
    bestPrice: false,
    openNow: true,
  },
  {
    id: 8,
    name: "Saraf Jewellers",
    locality: "Sarojini Nagar",
    verified: true,
    rating: 4.4,
    reviews: 132,
    gold24k: 7808,
    gold22k: 7155,
    silver: 93.60,
    platinum: 3192,
    diamond: 308500,
    makingCharges: 8,
    lastUpdated: "1.5 hr ago",
    freshMins: 90,
    phone: "+91 98107 88901",
    address: "Sarojini Nagar Market, New Delhi — 110023",
    mapLink: "https://maps.google.com/?q=Saraf+Jewellers+Sarojini+Nagar",
    bestPrice: false,
    openNow: true,
  },
  {
    id: 9,
    name: "Govind Bullion",
    locality: "Chandni Chowk",
    verified: true,
    rating: 4.5,
    reviews: 198,
    gold24k: 7802,
    gold22k: 7150,
    silver: 93.10,
    platinum: 3188,
    diamond: 307000,
    makingCharges: 7,
    lastUpdated: "20 min ago",
    freshMins: 20,
    phone: "+91 98108 99012",
    address: "Kucha Mahajani, Chandni Chowk, New Delhi — 110006",
    mapLink: "https://maps.google.com/?q=Govind+Bullion+Chandni+Chowk",
    bestPrice: false,
    openNow: true,
  },
  {
    id: 10,
    name: "PC Jeweller — Dwarka",
    locality: "Dwarka",
    verified: true,
    rating: 4.6,
    reviews: 445,
    gold24k: 7838,
    gold22k: 7180,
    silver: 94.20,
    platinum: 3210,
    diamond: 313000,
    makingCharges: 10,
    lastUpdated: "1 hr ago",
    freshMins: 65,
    phone: "+91 98109 00123",
    address: "Sector 10 Market, Dwarka, New Delhi — 110075",
    mapLink: "https://maps.google.com/?q=PC+Jeweller+Dwarka",
    bestPrice: false,
    openNow: true,
  },
  {
    id: 11,
    name: "Rajdhani Gold",
    locality: "Janpath",
    verified: false,
    rating: 4.1,
    reviews: 47,
    gold24k: 7868,
    gold22k: 7210,
    silver: 95.50,
    platinum: 3230,
    diamond: 318000,
    makingCharges: 13,
    lastUpdated: "9 hr ago",
    freshMins: 540,
    phone: "+91 98110 11234",
    address: "Janpath Lane, New Delhi — 110001",
    mapLink: "https://maps.google.com/?q=Rajdhani+Gold+Janpath",
    bestPrice: false,
    openNow: false,
  },
  {
    id: 12,
    name: "Ashoka Jewellery House",
    locality: "Karol Bagh",
    verified: true,
    rating: 4.4,
    reviews: 156,
    gold24k: 7820,
    gold22k: 7168,
    silver: 93.90,
    platinum: 3202,
    diamond: 311500,
    makingCharges: 9,
    lastUpdated: "32 min ago",
    freshMins: 32,
    phone: "+91 98111 22345",
    address: "Pusa Road, Karol Bagh, New Delhi — 110005",
    mapLink: "https://maps.google.com/?q=Ashoka+Jewellery+Karol+Bagh",
    bestPrice: false,
    openNow: true,
  },
];

type SortField =
  | "gold24k" |"gold22k" |"silver" |"platinum" |"makingCharges" |"rating" |"lastUpdated";
type SortDir = "asc" | "desc";

export default function SellerListingsTable() {
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("gold24k");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [selected, setSelected] = useState<number[]>([]);
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("asc");
    }
    setPage(1);
  };

  const filtered = SELLERS_DATA.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.locality.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    const va = a[sortField] as number;
    const vb = b[sortField] as number;
    if (sortField === "lastUpdated") {
      return sortDir === "asc"
        ? a.freshMins - b.freshMins
        : b.freshMins - a.freshMins;
    }
    return sortDir === "asc" ? va - vb : vb - va;
  });

  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selected.length === paginated.length) {
      setSelected([]);
    } else {
      setSelected(paginated.map((s) => s.id));
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field)
      return <ArrowUpDown size={13} className="text-slate-300" />;
    return sortDir === "asc" ? (
      <ArrowUp size={13} className="text-gold-500" />
    ) : (
      <ArrowDown size={13} className="text-gold-500" />
    );
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search by shop name or area..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="input-field pl-9 text-sm"
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-mono font-600 text-slate-700">
            {filtered.length}
          </span>
          <span>jewellers found</span>
        </div>
      </div>

      {/* Bulk action bar */}
      {selected.length > 0 && (
        <div className="bg-gold-500 text-white rounded-xl px-4 py-3 mb-4 flex items-center justify-between animate-slide-up">
          <span className="text-sm font-600">
            {selected.length} jeweller{selected.length > 1 ? "s" : ""} selected
          </span>
          <div className="flex gap-2">
            <button className="bg-white/20 hover:bg-white/30 text-white text-xs font-600 px-3 py-1.5 rounded-lg transition-colors">
              Export Selected
            </button>
            <button
              onClick={() => setSelected([])}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-600 px-3 py-1.5 rounded-lg transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-border bg-slate-50">
                <th className="w-10 px-4 py-3 text-left">
                  <div
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center cursor-pointer transition-all ${
                      selected.length === paginated.length && paginated.length > 0
                        ? "border-gold-500 bg-gold-500" :"border-slate-300"
                    }`}
                    onClick={toggleSelectAll}
                  >
                    {selected.length === paginated.length && paginated.length > 0 && (
                      <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                        <path d="M1 3.5L3.5 6L8 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-xs font-700 text-slate-500 uppercase tracking-wider whitespace-nowrap">
                  Jeweller
                </th>
                <th className="px-4 py-3 text-left text-xs font-700 text-slate-500 uppercase tracking-wider whitespace-nowrap">
                  Locality
                </th>
                <SortableHeader
                  label="Gold 24K"
                  field="gold24k"
                  sortField={sortField}
                  onSort={handleSort}
                />
                <SortableHeader
                  label="Gold 22K"
                  field="gold22k"
                  sortField={sortField}
                  onSort={handleSort}
                />
                <SortableHeader
                  label="Silver"
                  field="silver"
                  sortField={sortField}
                  onSort={handleSort}
                />
                <SortableHeader
                  label="Platinum"
                  field="platinum"
                  sortField={sortField}
                  onSort={handleSort}
                />
                <SortableHeader
                  label="Making %"
                  field="makingCharges"
                  sortField={sortField}
                  onSort={handleSort}
                />
                <SortableHeader
                  label="Rating"
                  field="rating"
                  sortField={sortField}
                  onSort={handleSort}
                />
                <SortableHeader
                  label="Updated"
                  field="lastUpdated"
                  sortField={sortField}
                  onSort={handleSort}
                />
                <th className="px-4 py-3 text-right text-xs font-700 text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={11} className="px-4 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                        <Search size={22} className="text-slate-400" />
                      </div>
                      <p className="text-sm font-600 text-slate-700">
                        No jewellers found
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Try a different search term or clear your filters
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map((seller) => {
                  const isStale = seller.freshMins > 120;
                  const isSelected = selected.includes(seller.id);
                  const isExpanded = expandedRow === seller.id;

                  return (
                    <>
                      <tr
                        key={seller.id}
                        className={`table-row-hover group ${
                          isSelected ? "bg-gold-50/60" : ""
                        } ${isStale ? "opacity-80" : ""}`}
                      >
                        <td className="px-4 py-3.5">
                          <div
                            className={`w-4 h-4 rounded border-2 flex items-center justify-center cursor-pointer transition-all ${
                              isSelected
                                ? "border-gold-500 bg-gold-500" :"border-slate-300 group-hover:border-gold-400"
                            }`}
                            onClick={() => toggleSelect(seller.id)}
                          >
                            {isSelected && (
                              <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                                <path d="M1 3.5L3.5 6L8 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-sm font-600 text-slate-900 whitespace-nowrap">
                                  {seller.name}
                                </span>
                                {seller.bestPrice && (
                                  <span className="best-price-badge flex items-center gap-0.5 text-[9px]">
                                    <Award size={8} /> Best
                                  </span>
                                )}
                                {seller.verified && (
                                  <CheckCircle
                                    size={13}
                                    className="text-blue-500"
                                    title="Verified seller"
                                  />
                                )}
                              </div>
                              <p className="text-[11px] text-muted-foreground mt-0.5">
                                {seller.openNow ? (
                                  <span className="text-green-600">● Open now</span>
                                ) : (
                                  <span className="text-red-400">● Closed</span>
                                )}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="flex items-center gap-1 text-sm text-slate-600 whitespace-nowrap">
                            <MapPin size={12} className="text-muted-foreground shrink-0" />
                            {seller.locality}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`price-value text-sm font-700 whitespace-nowrap ${
                              seller.bestPrice ? "text-green-700" : "text-slate-900"
                            }`}
                          >
                            ₹{seller.gold24k.toLocaleString("en-IN")}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="price-value text-sm font-600 text-slate-800 whitespace-nowrap">
                            ₹{seller.gold22k.toLocaleString("en-IN")}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="price-value text-sm font-600 text-slate-800 whitespace-nowrap">
                            ₹{seller.silver.toFixed(2)}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="price-value text-sm font-600 text-slate-800 whitespace-nowrap">
                            ₹{seller.platinum.toLocaleString("en-IN")}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-700 font-mono ${
                              seller.makingCharges <= 7
                                ? "bg-green-100 text-green-700"
                                : seller.makingCharges <= 10
                                ? "bg-amber-100 text-amber-700" :"bg-red-100 text-red-600"
                            }`}
                          >
                            {seller.makingCharges}%
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-1">
                            <Star
                              size={12}
                              className="text-gold-400 fill-gold-400 shrink-0"
                            />
                            <span className="price-value text-sm font-600 text-slate-800">
                              {seller.rating}
                            </span>
                            <span className="text-[11px] text-muted-foreground">
                              ({seller.reviews})
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-1.5">
                            <Clock
                              size={12}
                              className={
                                isStale ? "text-red-400" : "text-green-500"
                              }
                            />
                            <span
                              className={`text-xs font-500 whitespace-nowrap ${
                                isStale ? "text-red-500" : "text-green-600"
                              }`}
                            >
                              {seller.lastUpdated}
                            </span>
                            {isStale && (
                              <AlertCircle
                                size={12}
                                className="text-amber-500"
                                title="Price may be outdated"
                              />
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <a
                              href={`tel:${seller.phone}`}
                              className="p-1.5 rounded-lg hover:bg-slate-100 text-muted-foreground hover:text-green-600 transition-colors"
                              title={`Call ${seller.name}`}
                            >
                              <Phone size={14} />
                            </a>
                            <a
                              href={seller.mapLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg hover:bg-slate-100 text-muted-foreground hover:text-blue-600 transition-colors"
                              title="Open in Google Maps"
                            >
                              <MapPin size={14} />
                            </a>
                            <button
                              onClick={() =>
                                setExpandedRow(isExpanded ? null : seller.id)
                              }
                              className="p-1.5 rounded-lg hover:bg-slate-100 text-muted-foreground hover:text-gold-600 transition-colors"
                              title="View details"
                            >
                              <Eye size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                      {/* Expanded row */}
                      {isExpanded && (
                        <tr key={`${seller.id}-expanded`} className="bg-gold-50/40">
                          <td colSpan={11} className="px-6 py-4">
                            <div className="flex flex-wrap gap-6">
                              <div>
                                <p className="text-xs font-700 text-slate-500 uppercase tracking-wider mb-1.5">
                                  Address
                                </p>
                                <p className="text-sm text-slate-700 max-w-xs">
                                  {seller.address}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs font-700 text-slate-500 uppercase tracking-wider mb-1.5">
                                  Contact
                                </p>
                                <p className="text-sm text-slate-700 font-mono">
                                  {seller.phone}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs font-700 text-slate-500 uppercase tracking-wider mb-1.5">
                                  Diamond Rate
                                </p>
                                <p className="price-value text-sm font-700 text-slate-900">
                                  ₹{seller.diamond.toLocaleString("en-IN")} / carat
                                </p>
                              </div>
                              <div className="flex items-end gap-3">
                                <a
                                  href={seller.mapLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-outline-gold text-xs px-3 py-2 rounded-lg inline-flex items-center gap-1.5"
                                >
                                  <ExternalLink size={13} />
                                  Get Directions
                                </a>
                                <a
                                  href={`tel:${seller.phone}`}
                                  className="btn-gold text-xs px-3 py-2 rounded-lg inline-flex items-center gap-1.5"
                                >
                                  <Phone size={13} />
                                  Call Seller
                                </a>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 py-4 border-t border-border bg-slate-50/50">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span>
              Showing{" "}
              <span className="font-600 text-slate-700">
                {(page - 1) * perPage + 1}–
                {Math.min(page * perPage, sorted.length)}
              </span>{" "}
              of{" "}
              <span className="font-600 text-slate-700">{sorted.length}</span>{" "}
              jewellers
            </span>
            <div className="flex items-center gap-2">
              <span>Show</span>
              <select
                value={perPage}
                onChange={(e) => {
                  setPerPage(Number(e.target.value));
                  setPage(1);
                }}
                className="border border-border rounded-md px-2 py-1 text-xs font-600 text-slate-700 bg-white focus:outline-none focus:border-gold-400"
              >
                {[5, 10, 20, 50].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <span>per page</span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-8 h-8 rounded-lg text-sm font-600 transition-all ${
                  page === p
                    ? "bg-gold-500 text-white shadow-gold-sm"
                    : "hover:bg-slate-100 text-slate-600"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground mt-3 text-center">
        ⚠️ Prices are indicative and sourced directly from sellers. Verify
        current rates before visiting. DelhiBullion is not liable for price
        discrepancies.
      </p>
    </div>
  );
}

function SortableHeader({
  label,
  field,
  sortField,
  onSort,
}: {
  label: string;
  field: SortField;
  sortField: SortField;
  onSort: (f: SortField) => void;
}) {
  const isActive = sortField === field;
  return (
    <th
      className={`px-4 py-3 text-left text-xs font-700 uppercase tracking-wider whitespace-nowrap cursor-pointer select-none transition-colors ${
        isActive ? "text-gold-600 bg-gold-50/50" : "text-slate-500 hover:text-slate-700"
      }`}
      onClick={() => onSort(field)}
    >
      <div className="flex items-center gap-1.5">
        {label}
        {isActive ? (
          <span className="text-gold-500">
            {field === sortField ? "↑" : "↓"}
          </span>
        ) : (
          <ArrowUpDown size={12} className="text-slate-300" />
        )}
      </div>
    </th>
  );
}