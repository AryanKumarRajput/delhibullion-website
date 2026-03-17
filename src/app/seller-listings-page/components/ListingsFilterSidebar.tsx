"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Filter, X } from "lucide-react";

const localities = [
  "Karol Bagh",
  "Chandni Chowk",
  "Lajpat Nagar",
  "South Extension",
  "Connaught Place",
  "Sarojini Nagar",
  "Paharganj",
  "Janpath",
  "Greater Kailash",
  "Dwarka",
];

export default function ListingsFilterSidebar() {
  const [metalFilter, setMetalFilter] = useState<string[]>([]);
  const [localityFilter, setLocalityFilter] = useState<string[]>([]);
  const [purityFilter, setPurityFilter] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [freshOnly, setFreshOnly] = useState(false);
  const [openSections, setOpenSections] = useState({
    metal: true,
    purity: true,
    locality: true,
    price: false,
    other: true,
  });

  type SectionKey = keyof typeof openSections;

  const toggleSection = (key: SectionKey) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleFilter = (
    arr: string[],
    setArr: (v: string[]) => void,
    val: string
  ) => {
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const hasFilters =
    metalFilter.length > 0 ||
    localityFilter.length > 0 ||
    purityFilter.length > 0 ||
    priceMin ||
    priceMax ||
    verifiedOnly ||
    freshOnly;

  const clearAll = () => {
    setMetalFilter([]);
    setLocalityFilter([]);
    setPurityFilter([]);
    setPriceMin("");
    setPriceMax("");
    setVerifiedOnly(false);
    setFreshOnly(false);
  };

  return (
    <aside className="hidden lg:block w-56 xl:w-64 shrink-0">
      <div className="card-elevated p-4 sticky top-28">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter size={15} className="text-gold-500" />
            <span className="text-sm font-700 text-slate-800">Filters</span>
            {hasFilters && (
              <span className="w-5 h-5 rounded-full bg-gold-500 text-white text-[10px] font-700 flex items-center justify-center">
                {metalFilter.length +
                  localityFilter.length +
                  purityFilter.length +
                  (verifiedOnly ? 1 : 0) +
                  (freshOnly ? 1 : 0)}
              </span>
            )}
          </div>
          {hasFilters && (
            <button
              onClick={clearAll}
              className="text-xs text-red-500 hover:text-red-700 font-500 flex items-center gap-1"
            >
              <X size={12} /> Clear
            </button>
          )}
        </div>

        {/* Metal type */}
        <FilterSection
          label="Metal Type"
          open={openSections.metal}
          onToggle={() => toggleSection("metal")}
        >
          {["Gold", "Silver", "Platinum", "Diamond"].map((m) => (
            <FilterCheckbox
              key={m}
              label={m}
              checked={metalFilter.includes(m)}
              onChange={() => toggleFilter(metalFilter, setMetalFilter, m)}
            />
          ))}
        </FilterSection>

        {/* Purity */}
        <FilterSection
          label="Gold Purity"
          open={openSections.purity}
          onToggle={() => toggleSection("purity")}
        >
          {["24K (999)", "22K (916)", "18K (750)", "14K (585)"].map((p) => (
            <FilterCheckbox
              key={p}
              label={p}
              checked={purityFilter.includes(p)}
              onChange={() => toggleFilter(purityFilter, setPurityFilter, p)}
            />
          ))}
        </FilterSection>

        {/* Locality */}
        <FilterSection
          label="Locality"
          open={openSections.locality}
          onToggle={() => toggleSection("locality")}
        >
          <div className="max-h-44 overflow-y-auto space-y-1 pr-1">
            {localities.map((l) => (
              <FilterCheckbox
                key={l}
                label={l}
                checked={localityFilter.includes(l)}
                onChange={() => toggleFilter(localityFilter, setLocalityFilter, l)}
              />
            ))}
          </div>
        </FilterSection>

        {/* Price range */}
        <FilterSection
          label="Gold 24K Price Range"
          open={openSections.price}
          onToggle={() => toggleSection("price")}
        >
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="text-[10px] text-muted-foreground font-500 mb-1 block">
                Min (₹/g)
              </label>
              <input
                type="number"
                placeholder="7700"
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value)}
                className="input-field text-xs py-2"
              />
            </div>
            <div className="flex-1">
              <label className="text-[10px] text-muted-foreground font-500 mb-1 block">
                Max (₹/g)
              </label>
              <input
                type="number"
                placeholder="7900"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                className="input-field text-xs py-2"
              />
            </div>
          </div>
        </FilterSection>

        {/* Other */}
        <FilterSection
          label="Other"
          open={openSections.other}
          onToggle={() => toggleSection("other")}
        >
          <FilterCheckbox
            label="Verified sellers only"
            checked={verifiedOnly}
            onChange={() => setVerifiedOnly(!verifiedOnly)}
          />
          <FilterCheckbox
            label="Updated within 2 hours"
            checked={freshOnly}
            onChange={() => setFreshOnly(!freshOnly)}
          />
        </FilterSection>

        <button className="btn-gold w-full text-sm py-2.5 mt-2 rounded-lg">
          Apply Filters
        </button>
      </div>
    </aside>
  );
}

function FilterSection({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-4 pb-4 border-b border-border last:border-0 last:mb-0 last:pb-0">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full mb-2"
      >
        <span className="text-xs font-700 text-slate-700 uppercase tracking-wider">
          {label}
        </span>
        {open ? (
          <ChevronUp size={14} className="text-muted-foreground" />
        ) : (
          <ChevronDown size={14} className="text-muted-foreground" />
        )}
      </button>
      {open && <div className="space-y-1.5">{children}</div>}
    </div>
  );
}

function FilterCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <div
        className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all shrink-0 ${
          checked
            ? "border-gold-500 bg-gold-500" :"border-slate-300 group-hover:border-gold-400"
        }`}
        onClick={onChange}
      >
        {checked && (
          <svg
            width="9"
            height="7"
            viewBox="0 0 9 7"
            fill="none"
            className="text-white"
          >
            <path
              d="M1 3.5L3.5 6L8 1"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      <span className="text-xs text-slate-600 group-hover:text-slate-900 transition-colors select-none">
        {label}
      </span>
    </label>
  );
}