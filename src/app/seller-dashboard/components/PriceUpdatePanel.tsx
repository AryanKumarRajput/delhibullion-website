"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  Save,
  AlertTriangle,
  Info,
  CheckCircle,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";

// Backend integration: POST /api/seller/prices with auth token
type PriceFormData = {
  gold24k: string;
  gold22k: string;
  silver: string;
  platinum: string;
  diamond: string;
};

const MCX_REFS = {
  gold24k: 7831,
  gold22k: 7174,
  silver: 94.2,
  platinum: 3205,
  diamond: 305000,
};

const CURRENT_PRICES = {
  gold24k: "7798",
  gold22k: "7145",
  silver: "93.50",
  platinum: "3190",
  diamond: "308000",
};

const metalFields = [
  {
    key: "gold24k" as keyof PriceFormData,
    label: "Gold 24K",
    sublabel: "999 purity",
    unit: "₹ per gram",
    placeholder: "7798",
    color: "border-gold-300 focus:border-gold-500",
    bg: "bg-gold-50",
    headerBg: "bg-gradient-to-r from-gold-50 to-amber-50 border-gold-200",
    icon: "Au",
    iconBg: "bg-gold-100 text-gold-700",
    mcxKey: "gold24k" as keyof typeof MCX_REFS,
    hint: "Most-compared metal on DelhiBullion. Price rank #1 today.",
  },
  {
    key: "gold22k" as keyof PriceFormData,
    label: "Gold 22K",
    sublabel: "916 purity",
    unit: "₹ per gram",
    placeholder: "7145",
    color: "border-yellow-300 focus:border-yellow-500",
    bg: "bg-yellow-50",
    headerBg: "bg-gradient-to-r from-yellow-50 to-gold-50 border-yellow-200",
    icon: "Au",
    iconBg: "bg-yellow-100 text-yellow-700",
    mcxKey: "gold22k" as keyof typeof MCX_REFS,
    hint: "Most purchased purity. Buyers compare this most in Delhi retail.",
  },
  {
    key: "silver" as keyof PriceFormData,
    label: "Silver",
    sublabel: "999 purity",
    unit: "₹ per gram",
    placeholder: "93.50",
    color: "border-slate-300 focus:border-slate-500",
    bg: "bg-slate-50",
    headerBg: "bg-gradient-to-r from-slate-50 to-gray-50 border-slate-200",
    icon: "Ag",
    iconBg: "bg-slate-100 text-slate-600",
    mcxKey: "silver" as keyof typeof MCX_REFS,
    hint: "Enter price per gram. MCX silver trades in kg — divide by 1000.",
  },
  {
    key: "platinum" as keyof PriceFormData,
    label: "Platinum",
    sublabel: "950 purity",
    unit: "₹ per gram",
    placeholder: "3190",
    color: "border-indigo-300 focus:border-indigo-500",
    bg: "bg-indigo-50",
    headerBg: "bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200",
    icon: "Pt",
    iconBg: "bg-indigo-100 text-indigo-600",
    mcxKey: "platinum" as keyof typeof MCX_REFS,
    hint: "Premium segment. Leave as 0 if you don't stock platinum.",
  },
  {
    key: "diamond" as keyof PriceFormData,
    label: "Diamond",
    sublabel: "VS2 clarity, 1 carat",
    unit: "₹ per carat",
    placeholder: "308000",
    color: "border-cyan-300 focus:border-cyan-500",
    bg: "bg-cyan-50",
    headerBg: "bg-gradient-to-r from-cyan-50 to-sky-50 border-cyan-200",
    icon: "◇",
    iconBg: "bg-cyan-100 text-cyan-600",
    mcxKey: "diamond" as keyof typeof MCX_REFS,
    hint: "Enter price per carat for VS2 clarity. Grade and size affect price.",
  },
];

export default function PriceUpdatePanel() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [warnings, setWarnings] = useState<Partial<Record<keyof PriceFormData, string>>>({});

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isDirty },
    reset,
  } = useForm<PriceFormData>({
    defaultValues: CURRENT_PRICES,
  });

  const watchedValues = watch();

  const checkDeviation = (key: keyof PriceFormData, value: string) => {
    const numVal = parseFloat(value);
    const mcxRef = MCX_REFS[key];
    if (!numVal || !mcxRef) return null;
    const pct = Math.abs((numVal - mcxRef) / mcxRef) * 100;
    if (pct > 10) {
      return `${pct.toFixed(1)}% deviation from MCX — please verify`;
    }
    return null;
  };

  const onSubmit = async (data: PriceFormData) => {
    setSaving(true);
    const newWarnings: Partial<Record<keyof PriceFormData, string>> = {};
    (Object.keys(data) as Array<keyof PriceFormData>).forEach((key) => {
      const w = checkDeviation(key, data[key]);
      if (w) newWarnings[key] = w;
    });
    setWarnings(newWarnings);

    // Simulate API call — Backend integration: POST /api/seller/prices
    await new Promise((r) => setTimeout(r, 1200));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    toast.success("Prices updated successfully", {
      description: `Published at ${new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })} IST · Visible to all buyers`,
      duration: 4000,
    });
    reset(data);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-800 text-slate-900">Update Today's Prices</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Changes go live immediately and are visible to all buyers on DelhiBullion
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-blue-50 border border-blue-200 text-blue-700 px-3 py-2 rounded-lg">
          <Info size={13} />
          <span className="font-600">MCX reference rates shown for each metal</span>
        </div>
      </div>

      {/* Unsaved changes warning */}
      {isDirty && !saving && (
        <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 animate-fade-in">
          <AlertTriangle size={16} className="text-amber-600 shrink-0" />
          <p className="text-sm text-amber-800 font-500">
            You have unsaved changes — click "Save All Prices" to publish them
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Price cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 gap-4">
          {metalFields.map((field) => {
            const currentVal = parseFloat(watchedValues[field.key] || "0");
            const mcxRef = MCX_REFS[field.mcxKey];
            const diff = currentVal - mcxRef;
            const diffPct = mcxRef ? (diff / mcxRef) * 100 : 0;
            const hasWarning = warnings[field.key];

            return (
              <div
                key={field.key}
                className={`rounded-xl border p-5 ${field.headerBg} transition-all`}
              >
                {/* Metal header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-lg ${field.iconBg} flex items-center justify-center font-mono font-700 text-sm`}
                    >
                      {field.icon}
                    </div>
                    <div>
                      <p className="text-sm font-700 text-slate-900">
                        {field.label}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {field.sublabel}
                      </p>
                    </div>
                  </div>
                  {currentVal > 0 && (
                    <div className="text-right">
                      {diffPct > 0 ? (
                        <span className="ticker-badge ticker-up text-[10px]">
                          <TrendingUp size={9} />+{diffPct.toFixed(1)}%
                        </span>
                      ) : diffPct < 0 ? (
                        <span className="ticker-badge ticker-down text-[10px]">
                          <TrendingDown size={9} />{diffPct.toFixed(1)}%
                        </span>
                      ) : (
                        <span className="ticker-badge ticker-neutral text-[10px]">
                          <Minus size={9} /> At MCX
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Input */}
                <div className="mb-3">
                  <label className="block text-xs font-600 text-slate-600 mb-1.5">
                    Your Price ({field.unit})
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-700 text-slate-500">
                      ₹
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      {...register(field.key, {
                        required: `${field.label} price is required`,
                        min: { value: 0.01, message: "Price must be greater than 0" },
                        max: { value: 9999999, message: "Price seems too high" },
                      })}
                      placeholder={field.placeholder}
                      className={`input-field pl-7 font-mono font-600 text-base ${
                        errors[field.key] ? "error" : field.color
                      }`}
                    />
                  </div>
                  {errors[field.key] && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertTriangle size={11} />
                      {errors[field.key]?.message}
                    </p>
                  )}
                  {hasWarning && !errors[field.key] && (
                    <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                      <AlertTriangle size={11} />
                      {hasWarning}
                    </p>
                  )}
                </div>

                {/* MCX ref */}
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">MCX Ref:</span>
                  <span className="font-mono font-600 text-slate-600">
                    ₹{mcxRef.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Hint */}
                <p className="text-[10px] text-muted-foreground mt-2 leading-relaxed">
                  {field.hint}
                </p>
              </div>
            );
          })}
        </div>

        {/* Notes */}
        <div className="card-elevated p-4">
          <label className="block text-xs font-700 text-slate-700 mb-1.5 uppercase tracking-wider">
            Update Note (Optional)
          </label>
          <p className="text-xs text-muted-foreground mb-2">
            Add a note about today's rates — e.g. "Festival discount on making charges today"
          </p>
          <textarea
            rows={2}
            placeholder="e.g. Special Holi discount — making charges reduced to 6% today only"
            className="input-field resize-none text-sm"
          />
        </div>

        {/* Submit bar */}
        <div className="sticky bottom-0 bg-white border-t border-border -mx-6 lg:-mx-8 xl:-mx-10 px-6 lg:px-8 xl:px-10 py-4 flex items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {saved ? (
              <span className="flex items-center gap-1.5 text-green-600 font-600">
                <CheckCircle size={15} />
                Saved &amp; Published
              </span>
            ) : isDirty ? (
              <span className="flex items-center gap-1.5 text-amber-600 font-600">
                <AlertTriangle size={15} />
                Unsaved changes
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-green-600">
                <CheckCircle size={15} />
                All prices up to date
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => reset(CURRENT_PRICES)}
              className="btn-outline-gold text-sm px-4 py-2.5 rounded-lg"
              disabled={saving || !isDirty}
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-gold text-sm px-6 py-2.5 rounded-lg inline-flex items-center gap-2 min-w-[160px] justify-center"
            >
              {saving ? (
                <>
                  <RefreshCw size={15} className="animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Save size={15} />
                  Save All Prices
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}