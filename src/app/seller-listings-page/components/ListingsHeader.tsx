import { Store, MapPin } from "lucide-react";

export default function ListingsHeader() {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
        <span>Home</span>
        <span>/</span>
        <span className="text-gold-600 font-500">All Jewellers</span>
      </div>
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-800 text-slate-900 flex items-center gap-2">
            <Store size={22} className="text-gold-500" />
            Delhi Jeweller Directory
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Compare gold, silver, platinum &amp; diamond prices from 28 verified
            Delhi jewellers · Sorted by Gold 24K price
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-white border border-border rounded-lg px-3 py-2">
          <MapPin size={13} className="text-gold-500" />
          <span>Showing all Delhi areas</span>
        </div>
      </div>
    </div>
  );
}