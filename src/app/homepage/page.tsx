import PublicTopbar from "@/components/PublicTopbar";
import PublicFooter from "@/components/PublicFooter";
import HeroRateCards from "./components/HeroRateCards";
import MarketSummaryBanner from "./components/MarketSummaryBanner";
import PriceTrendChart from "./components/PriceTrendChart";
import TopSellerCards from "./components/TopSellerCards";
import SearchFilterBar from "./components/SearchFilterBar";
import WhyChooseSection from "./components/WhyChooseSection";

export default function HomepagePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <PublicTopbar />
      <main className="flex-1">
        {/* Hero section */}
        <section className="bg-white border-b border-border">
          <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16 py-10">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="live-dot"></span>
                <span className="text-xs font-semibold text-green-600 uppercase tracking-wider">
                  Live Market Rates
                </span>
              </div>
              <h1 className="text-3xl lg:text-4xl font-800 text-slate-900 leading-tight">
                Today's Delhi Bullion Rates
              </h1>
              <p className="text-slate-500 mt-1.5 text-base">
                17 March 2026 · Rates updated every 15 minutes from MCX &amp;
                verified Delhi jewellers
              </p>
            </div>
            <HeroRateCards />
          </div>
        </section>

        <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16 py-8 space-y-8">
          <MarketSummaryBanner />
          <SearchFilterBar />
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <PriceTrendChart />
            </div>
            <div className="xl:col-span-1">
              <TopSellerCards compact />
            </div>
          </div>
          <TopSellerCards />
          <WhyChooseSection />
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}