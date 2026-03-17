import PublicTopbar from "@/components/PublicTopbar";
import PublicFooter from "@/components/PublicFooter";
import SellerListingsTable from "./components/SellerListingsTable";
import ListingsFilterSidebar from "./components/ListingsFilterSidebar";
import ListingsHeader from "./components/ListingsHeader";
import MarketRateBar from "./components/MarketRateBar";

export default function SellerListingsPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <PublicTopbar />
      <main className="flex-1">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16 py-8">
          <ListingsHeader />
          <MarketRateBar />
          <div className="flex gap-6 mt-6">
            <ListingsFilterSidebar />
            <div className="flex-1 min-w-0">
              <SellerListingsTable />
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}