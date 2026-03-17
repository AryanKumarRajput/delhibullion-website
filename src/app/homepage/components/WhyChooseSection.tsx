import { Shield, RefreshCw, MapPin, BarChart2, Users, CheckCircle } from "lucide-react";

const features = [
  {
    icon: RefreshCw,
    color: "text-green-600",
    bg: "bg-green-50",
    title: "Live Price Updates",
    desc: "Prices refreshed every 15 minutes from MCX and directly from Delhi jewellers. Never stale.",
  },
  {
    icon: Shield,
    color: "text-blue-600",
    bg: "bg-blue-50",
    title: "Verified Sellers Only",
    desc: "Every jeweller on DelhiBullion is physically verified by our team with valid GST and BIS hallmark.",
  },
  {
    icon: BarChart2,
    color: "text-gold-600",
    bg: "bg-gold-50",
    title: "True Price Comparison",
    desc: "We show making charges alongside metal rates — so you compare the real total cost, not just the base rate.",
  },
  {
    icon: MapPin,
    color: "text-purple-600",
    bg: "bg-purple-50",
    title: "Locality-Based Search",
    desc: "Filter by your Delhi neighbourhood — Karol Bagh, Chandni Chowk, Lajpat Nagar, and 15+ areas.",
  },
  {
    icon: Users,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    title: "28 Verified Jewellers",
    desc: "Growing network of trusted Delhi jewellers — from heritage shops in Dariba Kalan to modern showrooms.",
  },
  {
    icon: CheckCircle,
    color: "text-orange-600",
    bg: "bg-orange-50",
    title: "Hallmark & Purity Assured",
    desc: "All sellers carry BIS-hallmarked jewellery. Purity guaranteed — 24K, 22K, 18K, and 14K options.",
  },
];

export default function WhyChooseSection() {
  return (
    <section>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-800 text-slate-900">
          Why Trust DelhiBullion?
        </h2>
        <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
          Delhi's first independent bullion price comparison platform — built
          for buyers, not jewellers.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5">
        {features?.map((f) => (
          <div
            key={f?.title}
            className="card-elevated p-5 card-hover"
          >
            <div
              className={`w-10 h-10 rounded-xl ${f?.bg} flex items-center justify-center mb-4`}
            >
              <f.icon size={20} className={f?.color} />
            </div>
            <h3 className="text-sm font-700 text-slate-900 mb-1.5">
              {f?.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {f?.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}