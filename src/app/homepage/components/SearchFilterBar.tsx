"use client";

import { useState } from "react";
import { Search, MapPin, ChevronDown, SlidersHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";

const metalOptions = ["All Metals", "Gold 24K", "Gold 22K", "Silver", "Platinum", "Diamond"];
const localityOptions = [
  "All Delhi",
  "Karol Bagh",
  "Dariba Kalan (Chandni Chowk)",
  "Lajpat Nagar",
  "South Extension",
  "Connaught Place",
  "Sarojini Nagar",
  "Paharganj",
  "Janpath",
  "Greater Kailash",
  "Dwarka",
];
const purityOptions = ["All Purities", "24K (999)", "22K (916)", "18K (750)", "14K (585)"];

export default function SearchFilterBar() {
  const [metal, setMetal] = useState("All Metals");
  const [locality, setLocality] = useState("All Delhi");
  const [purity, setPurity] = useState("All Purities");
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    router?.push("/seller-listings-page");
  };

  return (
    <div className="card-elevated p-4">
      <div className="flex items-center gap-2 mb-3">
        <SlidersHorizontal size={16} className="text-gold-500" />
        <h2 className="text-sm font-700 text-slate-700">
          Find the Best Price
        </h2>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search jeweller by name or area..."
            value={search}
            onChange={(e) => setSearch(e?.target?.value)}
            className="input-field pl-9 text-sm"
          />
        </div>

        {/* Metal type */}
        <div className="relative">
          <select
            value={metal}
            onChange={(e) => setMetal(e?.target?.value)}
            className="input-field pr-8 text-sm appearance-none min-w-[140px] cursor-pointer"
          >
            {metalOptions?.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
        </div>

        {/* Purity */}
        <div className="relative">
          <select
            value={purity}
            onChange={(e) => setPurity(e?.target?.value)}
            className="input-field pr-8 text-sm appearance-none min-w-[140px] cursor-pointer"
          >
            {purityOptions?.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
        </div>

        {/* Locality */}
        <div className="relative">
          <MapPin
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <select
            value={locality}
            onChange={(e) => setLocality(e?.target?.value)}
            className="input-field pl-8 pr-8 text-sm appearance-none min-w-[180px] cursor-pointer"
          >
            {localityOptions?.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
        </div>

        <button
          onClick={handleSearch}
          className="btn-gold px-6 py-2.5 rounded-lg text-sm whitespace-nowrap"
        >
          Compare Prices
        </button>
      </div>
    </div>
  );
}