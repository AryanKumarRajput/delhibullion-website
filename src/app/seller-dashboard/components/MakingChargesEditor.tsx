"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Save, RefreshCw, Info, AlertTriangle, CheckCircle, HelpCircle,  } from "lucide-react";

// Backend integration: POST /api/seller/making-charges with auth token
type MakingChargesForm = {
  necklace_pct: string;
  necklace_flat: string;
  ring_pct: string;
  ring_flat: string;
  bangle_pct: string;
  bangle_flat: string;
  earring_pct: string;
  earring_flat: string;
  chain_pct: string;
  chain_flat: string;
  bracelet_pct: string;
  bracelet_flat: string;
  pendant_pct: string;
  pendant_flat: string;
  coin_pct: string;
  coin_flat: string;
};

const jewelleryTypes = [
  {
    key: "necklace",
    label: "Necklace",
    icon: "📿",
    desc: "Sets, chokers, long chains",
    avgMarket: "8–12%",
  },
  {
    key: "ring",
    label: "Ring",
    icon: "💍",
    desc: "Solitaire, band, engagement",
    avgMarket: "10–15%",
  },
  {
    key: "bangle",
    label: "Bangle / Kangan",
    icon: "⭕",
    desc: "Plain, designer, stone-set",
    avgMarket: "6–10%",
  },
  {
    key: "earring",
    label: "Earring / Jhumka",
    icon: "✨",
    desc: "Studs, drops, chandbali",
    avgMarket: "12–18%",
  },
  {
    key: "chain",
    label: "Chain",
    icon: "🔗",
    desc: "Rolo, box, figaro",
    avgMarket: "5–8%",
  },
  {
    key: "bracelet",
    label: "Bracelet / Kada",
    icon: "⌚",
    desc: "Plain, diamond-cut, stone",
    avgMarket: "8–12%",
  },
  {
    key: "pendant",
    label: "Pendant",
    icon: "🏅",
    desc: "Religious, designer, stone",
    avgMarket: "15–20%",
  },
  {
    key: "coin",
    label: "Gold Coin / Bar",
    icon: "🪙",
    desc: "5g, 10g, 20g coins",
    avgMarket: "1–3%",
  },
];

const defaults: MakingChargesForm = {
  necklace_pct: "8", necklace_flat: "0",
  ring_pct: "10", ring_flat: "0",
  bangle_pct: "7", bangle_flat: "0",
  earring_pct: "12", earring_flat: "0",
  chain_pct: "6", chain_flat: "0",
  bracelet_pct: "9", bracelet_flat: "0",
  pendant_pct: "15", pendant_flat: "0",
  coin_pct: "2", coin_flat: "50",
};

export default function MakingChargesEditor() {
  const [saving, setSaving] = useState(false);
  const [chargeMode, setChargeMode] = useState<"percent" | "flat" | "both">("percent");

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    watch,
  } = useForm<MakingChargesForm>({ defaultValues: defaults });

  const onSubmit = async (data: MakingChargesForm) => {
    setSaving(true);
    // Backend integration: POST /api/seller/making-charges
    await new Promise((r) => setTimeout(r, 900));
    setSaving(false);
    toast.success("Making charges updated", {
      description: "Changes are live on your public listing",
    });
    reset(data);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-800 text-slate-900">Making Charges</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Set your making charges by jewellery type — shown to buyers on your public listing
          </p>
        </div>

        {/* Mode toggle */}
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
          {(["percent", "flat", "both"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setChargeMode(m)}
              className={`px-3 py-1.5 rounded-md text-xs font-600 transition-all ${
                chargeMode === m
                  ? "bg-white text-gold-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {m === "percent" ? "% Only" : m === "flat" ? "Flat Only" : "Both"}
            </button>
          ))}
        </div>
      </div>

      {/* Info banner */}
      <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-xl p-4">
        <Info size={16} className="text-blue-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-700 text-blue-800">
            Making charges are a key buying decision factor
          </p>
          <p className="text-xs text-blue-600 mt-0.5">
            Buyers compare total cost = metal rate + making charges. Lower making charges
            rank your shop higher in searches. Delhi market average: 8–10%.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="card-elevated overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-12 gap-0 bg-slate-50 border-b border-border px-4 py-3">
            <div className="col-span-4 text-xs font-700 text-slate-500 uppercase tracking-wider">
              Jewellery Type
            </div>
            {(chargeMode === "percent" || chargeMode === "both") && (
              <div className="col-span-3 text-xs font-700 text-slate-500 uppercase tracking-wider text-center">
                % of Gold Value
              </div>
            )}
            {(chargeMode === "flat" || chargeMode === "both") && (
              <div className="col-span-3 text-xs font-700 text-slate-500 uppercase tracking-wider text-center">
                Flat ₹ per gram
              </div>
            )}
            <div className="col-span-2 text-xs font-700 text-slate-500 uppercase tracking-wider text-right">
              Market Avg
            </div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-border">
            {jewelleryTypes.map((jt) => {
              const pctKey = `${jt.key}_pct` as keyof MakingChargesForm;
              const flatKey = `${jt.key}_flat` as keyof MakingChargesForm;
              const pctVal = parseFloat(watch(pctKey) || "0");
              const avgParts = jt.avgMarket.split("–");
              const avgHigh = parseFloat(avgParts[1] || "10");
              const isHigh = pctVal > avgHigh;

              return (
                <div
                  key={jt.key}
                  className="grid grid-cols-12 gap-0 px-4 py-3.5 items-center hover:bg-slate-50/80 transition-colors"
                >
                  {/* Label */}
                  <div className="col-span-4 flex items-center gap-3">
                    <span className="text-lg leading-none">{jt.icon}</span>
                    <div>
                      <p className="text-sm font-600 text-slate-900">
                        {jt.label}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {jt.desc}
                      </p>
                    </div>
                  </div>

                  {/* % input */}
                  {(chargeMode === "percent" || chargeMode === "both") && (
                    <div className="col-span-3 px-2">
                      <div className="relative">
                        <input
                          type="number"
                          step="0.5"
                          min="0"
                          max="50"
                          {...register(pctKey, {
                            min: { value: 0, message: "Min 0%" },
                            max: { value: 50, message: "Max 50%" },
                          })}
                          className={`input-field text-center font-mono font-600 text-sm pr-6 py-2 ${
                            isHigh ? "border-amber-300 bg-amber-50" : ""
                          }`}
                        />
                        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-600">
                          %
                        </span>
                      </div>
                      {isHigh && (
                        <p className="text-[10px] text-amber-600 mt-1 flex items-center gap-1">
                          <AlertTriangle size={9} /> Above market avg
                        </p>
                      )}
                    </div>
                  )}

                  {/* Flat input */}
                  {(chargeMode === "flat" || chargeMode === "both") && (
                    <div className="col-span-3 px-2">
                      <div className="relative">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-600">
                          ₹
                        </span>
                        <input
                          type="number"
                          step="1"
                          min="0"
                          {...register(flatKey)}
                          className="input-field text-center font-mono font-600 text-sm pl-6 py-2"
                        />
                      </div>
                    </div>
                  )}

                  {/* Market avg */}
                  <div className="col-span-2 text-right">
                    <span className="text-xs font-600 text-slate-500 font-mono">
                      {jt.avgMarket}
                    </span>
                    <p className="text-[9px] text-muted-foreground">Delhi avg</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2 mt-4">
          <HelpCircle size={14} className="text-muted-foreground shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground">
            Making charges are displayed on your public listing. Buyers use
            these to calculate total jewellery cost. You can set both % and flat
            rate simultaneously — buyers will see both.
          </p>
        </div>

        {/* Submit */}
        <div className="sticky bottom-0 bg-white border-t border-border -mx-6 lg:-mx-8 xl:-mx-10 px-6 lg:px-8 xl:px-10 py-4 flex items-center justify-between gap-4 mt-6 z-10">
          <div className="text-sm text-muted-foreground">
            {isDirty ? (
              <span className="text-amber-600 font-600 flex items-center gap-1.5">
                <AlertTriangle size={14} /> Unsaved changes
              </span>
            ) : (
              <span className="text-green-600 flex items-center gap-1.5">
                <CheckCircle size={14} /> Making charges saved
              </span>
            )}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => reset(defaults)}
              disabled={saving || !isDirty}
              className="btn-outline-gold text-sm px-4 py-2.5 rounded-lg disabled:opacity-40"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-gold text-sm px-6 py-2.5 rounded-lg inline-flex items-center gap-2 min-w-[180px] justify-center"
            >
              {saving ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={14} />
                  Save Making Charges
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}