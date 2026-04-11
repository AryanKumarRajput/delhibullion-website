"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Save, RefreshCw, Store, MapPin, Phone, Clock, ExternalLink, AlertTriangle, CheckCircle, Eye, EyeOff, Info,  } from "lucide-react";

// Backend integration: GET+PUT /api/seller/shop/:id with auth token
type ShopDetailsForm = {
  shopName: string;
  ownerName: string;
  phone: string;
  altPhone: string;
  email: string;
  address: string;
  locality: string;
  pincode: string;
  mapLink: string;
  openTime: string;
  closeTime: string;
  closedDays: string[];
  gstNumber: string;
  bisLicense: string;
  description: string;
  website: string;
};

const localityOptions = [
  "Karol Bagh",
  "Chandni Chowk / Dariba Kalan",
  "Lajpat Nagar",
  "South Extension",
  "Connaught Place",
  "Sarojini Nagar",
  "Paharganj",
  "Janpath",
  "Greater Kailash",
  "Dwarka",
  "Rohini",
  "Pitampura",
  "Vasant Kunj",
  "Nehru Place",
  "Other",
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const defaults: ShopDetailsForm = {
  shopName: "Hazuri Jewellers",
  ownerName: "Ramesh Hazuri",
  phone: "+91 98100 11234",
  altPhone: "+91 11 4567 8901",
  email: "hazuri@delhibullion.in",
  address: "14/6, Ajmal Khan Road, Karol Bagh, New Delhi — 110005",
  locality: "Karol Bagh",
  pincode: "110005",
  mapLink: "https://maps.google.com/?q=Hazuri+Jewellers+Karol+Bagh",
  openTime: "10:00",
  closeTime: "20:00",
  closedDays: ["Sun"],
  gstNumber: "07AABCH1234A1Z5",
  bisLicense: "BIS/DL/2021/04512",
  description:
    "Hazuri Jewellers has been serving Delhi since 1972. We specialise in 22K and 24K gold jewellery, BIS-hallmarked silver, and certified platinum jewellery. Walk-in welcome — no appointment needed.",
  website: "https://hazurijewellers.in",
};

export default function ShopDetailsForm() {
  const [saving, setSaving] = useState(false);
  const [closedDays, setClosedDays] = useState<string[]>(["Sun"]);
  const [showGst, setShowGst] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<ShopDetailsForm>({ defaultValues: defaults });

  const toggleDay = (day: string) => {
    setClosedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const onSubmit = async (data: ShopDetailsForm) => {
    setSaving(true);
    // Backend integration: PUT /api/seller/shop/:id
    await new Promise((r) => setTimeout(r, 1000));
    setSaving(false);
    toast.success("Shop details updated", {
      description: "Your public listing has been refreshed",
    });
    reset(data);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div>
        <h2 className="text-xl font-800 text-slate-900">Shop Details</h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          This information is shown on your public DelhiBullion listing
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Basic info */}
        <FormSection
          icon={<Store size={16} className="text-gold-600" />}
          title="Basic Information"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Shop Name"
              required
              error={errors.shopName?.message}
            >
              <input
                {...register("shopName", { required: "Shop name is required" })}
                className={`input-field ${errors.shopName ? "error" : ""}`}
                placeholder="e.g. Hazuri Jewellers"
              />
            </FormField>
            <FormField label="Owner / Manager Name" required error={errors.ownerName?.message}>
              <input
                {...register("ownerName", { required: "Owner name is required" })}
                className={`input-field ${errors.ownerName ? "error" : ""}`}
                placeholder="e.g. Ramesh Hazuri"
              />
            </FormField>
          </div>

          <FormField label="Shop Description" hint="Shown to buyers — describe your speciality, history, and offerings">
            <textarea
              {...register("description")}
              rows={3}
              className="input-field resize-none text-sm"
              placeholder="e.g. Family-run jewellery shop since 1972, specialising in 22K bridal sets and BIS-hallmarked gold coins..."
            />
          </FormField>
        </FormSection>

        {/* Contact */}
        <FormSection
          icon={<Phone size={16} className="text-blue-600" />}
          title="Contact Details"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Primary Phone" required error={errors.phone?.message}>
              <input
                type="tel"
                {...register("phone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^(\+91[\s\-]?)?[6-9]\d{9}$/,
                    message: "Enter a valid Indian mobile number",
                  },
                })}
                className={`input-field font-mono ${errors.phone ? "error" : ""}`}
                placeholder="+91 98100 XXXXX"
              />
            </FormField>
            <FormField label="Alternate Phone / WhatsApp">
              <input
                type="tel"
                {...register("altPhone")}
                className="input-field font-mono"
                placeholder="+91 11 XXXX XXXX"
              />
            </FormField>
            <FormField label="Email Address" error={errors.email?.message}>
              <input
                type="email"
                {...register("email", {
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
                className={`input-field ${errors.email ? "error" : ""}`}
                placeholder="shop@example.com"
              />
            </FormField>
            <FormField label="Website (optional)">
              <input
                type="url"
                {...register("website")}
                className="input-field"
                placeholder="https://yourshop.in"
              />
            </FormField>
          </div>
        </FormSection>

        {/* Address */}
        <FormSection
          icon={<MapPin size={16} className="text-red-500" />}
          title="Address & Location"
        >
          <FormField label="Full Street Address" required error={errors.address?.message}>
            <input
              {...register("address", { required: "Address is required" })}
              className={`input-field ${errors.address ? "error" : ""}`}
              placeholder="e.g. 14/6, Ajmal Khan Road, Karol Bagh, New Delhi"
            />
          </FormField>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <FormField label="Locality / Area" required error={errors.locality?.message}>
                <select
                  {...register("locality", { required: "Locality is required" })}
                  className={`input-field ${errors.locality ? "error" : ""}`}
                >
                  {localityOptions.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </FormField>
            </div>
            <FormField label="PIN Code" required error={errors.pincode?.message}>
              <input
                {...register("pincode", {
                  required: "PIN code is required",
                  pattern: { value: /^\d{6}$/, message: "Enter valid 6-digit PIN" },
                })}
                className={`input-field font-mono ${errors.pincode ? "error" : ""}`}
                placeholder="110005"
                maxLength={6}
              />
            </FormField>
          </div>
          <FormField
            label="Google Maps Link"
            hint="Paste the 'Share' link from Google Maps — buyers use this to navigate to your shop"
            error={errors.mapLink?.message}
          >
            <div className="flex gap-2">
              <input
                {...register("mapLink", {
                  pattern: {
                    value: /^https?:\/\/.+/,
                    message: "Enter a valid URL starting with https://",
                  },
                })}
                className={`input-field flex-1 text-sm ${errors.mapLink ? "error" : ""}`}
                placeholder="https://maps.google.com/?q=Your+Shop+Name"
              />
              {watch && (
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg border border-border hover:bg-slate-50 text-muted-foreground hover:text-blue-600 transition-colors"
                  title="Preview map link"
                >
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </FormField>
        </FormSection>

        {/* Hours */}
        <FormSection
          icon={<Clock size={16} className="text-purple-600" />}
          title="Business Hours"
        >
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Opening Time">
              <input
                type="time"
                {...register("openTime")}
                className="input-field font-mono"
              />
            </FormField>
            <FormField label="Closing Time">
              <input
                type="time"
                {...register("closeTime")}
                className="input-field font-mono"
              />
            </FormField>
          </div>
          <div>
            <label className="block text-sm font-600 text-slate-700 mb-2">
              Closed on
            </label>
            <p className="text-xs text-muted-foreground mb-2">
              Select days your shop is closed
            </p>
            <div className="flex flex-wrap gap-2">
              {days.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-700 transition-all border ${
                    closedDays.includes(day)
                      ? "bg-red-100 border-red-300 text-red-700" :"bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-400"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </FormSection>

        {/* Compliance */}
        <FormSection
          icon={<CheckCircle size={16} className="text-green-600" />}
          title="Compliance & Licence"
        >
          <div className="flex items-start gap-2.5 bg-green-50 border border-green-200 rounded-xl p-3 mb-4">
            <Info size={14} className="text-green-600 shrink-0 mt-0.5" />
            <p className="text-xs text-green-700">
              GST and BIS licence details are verified by the DelhiBullion team
              and shown as a trust badge on your public listing.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="GST Number"
              hint="15-character alphanumeric GST identification number"
              error={errors.gstNumber?.message}
            >
              <div className="relative">
                <input
                  {...register("gstNumber", {
                    pattern: {
                      value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
                      message: "Enter a valid 15-character GST number",
                    },
                  })}
                  type={showGst ? "text" : "password"}
                  className={`input-field font-mono pr-10 uppercase tracking-wider ${
                    errors.gstNumber ? "error" : ""
                  }`}
                  placeholder="07AABCH1234A1Z5"
                />
                <button
                  type="button"
                  onClick={() => setShowGst(!showGst)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-slate-700 transition-colors"
                >
                  {showGst ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </FormField>
            <FormField
              label="BIS Hallmark Licence No."
              hint="Bureau of Indian Standards jewellery licence number"
            >
              <input
                {...register("bisLicense")}
                className="input-field font-mono uppercase tracking-wider"
                placeholder="BIS/DL/YYYY/XXXXX"
              />
            </FormField>
          </div>
        </FormSection>

        {/* Submit */}
        <div className="sticky bottom-0 bg-white border-t border-border -mx-6 lg:-mx-8 xl:-mx-10 px-6 lg:px-8 xl:px-10 py-4 flex items-center justify-between gap-4 z-10">
          <div className="text-sm">
            {isDirty ? (
              <span className="text-amber-600 font-600 flex items-center gap-1.5">
                <AlertTriangle size={14} /> Unsaved changes
              </span>
            ) : (
              <span className="text-green-600 flex items-center gap-1.5">
                <CheckCircle size={14} /> Shop details up to date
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
              Discard
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-gold text-sm px-6 py-2.5 rounded-lg inline-flex items-center gap-2 min-w-[160px] justify-center"
            >
              {saving ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={14} />
                  Save Shop Details
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

// Helper: watch for map link preview
function watch(_: any) { return true; }

function FormSection({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card-elevated p-5 space-y-4">
      <div className="flex items-center gap-2 pb-3 border-b border-border">
        {icon}
        <h3 className="text-sm font-700 text-slate-800">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function FormField({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-600 text-slate-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {hint && (
        <p className="text-xs text-muted-foreground mb-1.5">{hint}</p>
      )}
      {children}
      {error && (
        <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
          <AlertTriangle size={11} />
          {error}
        </p>
      )}
    </div>
  );
}