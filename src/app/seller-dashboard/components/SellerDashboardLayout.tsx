"use client";

import { useState } from "react";
import SellerSidebar from "./SellerSidebar";
import SellerTopbar from "./SellerTopbar";
import PriceUpdatePanel from "./PriceUpdatePanel";
import MakingChargesEditor from "./MakingChargesEditor";
import ShopDetailsForm from "./ShopDetailsForm";
import ActivityLog from "./ActivityLog";
import DashboardOverview from "./DashboardOverview";

export type DashboardSection =
  | "overview" |"prices" |"making" |"shop" |"activity";

export default function SellerDashboardLayout() {
  const [activeSection, setActiveSection] = useState<DashboardSection>("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case "overview":
        return <DashboardOverview setSection={setActiveSection} />;
      case "prices":
        return <PriceUpdatePanel />;
      case "making":
        return <MakingChargesEditor />;
      case "shop":
        return <ShopDetailsForm />;
      case "activity":
        return <ActivityLog />;
      default:
        return <DashboardOverview setSection={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <SellerSidebar
        activeSection={activeSection}
        setSection={setActiveSection}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />
      <div
        className="flex-1 flex flex-col min-w-0 transition-all duration-300"
        style={{ marginLeft: sidebarCollapsed ? 64 : 240 }}
      >
        <SellerTopbar
          activeSection={activeSection}
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <main className="flex-1 px-6 lg:px-8 xl:px-10 py-6 max-w-screen-2xl w-full">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}