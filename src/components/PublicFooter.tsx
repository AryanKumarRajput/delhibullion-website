import Link from "next/link";
import AppLogo from "@/components/ui/AppLogo";
import { MapPin, Phone, Mail, Shield } from "lucide-react";

export default function PublicFooter() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <AppLogo size={32} />
              <span className="font-display font-700 text-lg text-gold-300">
                DelhiBullion
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Delhi's most trusted platform for comparing live gold, silver,
              platinum, and diamond prices from verified jewellers.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Shield size={13} />
              <span>All sellers verified by DelhiBullion</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-700 text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Live Gold Rates", href: "/homepage" },
                { label: "All Jewellers", href: "/seller-listings-page" },
                { label: "Seller Dashboard", href: "/seller-dashboard" },
                { label: "Best Price Today", href: "/homepage" },
              ]?.map((l) => (
                <li key={l?.label}>
                  <Link
                    href={l?.href}
                    className="hover:text-gold-300 transition-colors"
                  >
                    {l?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Metals */}
          <div>
            <h4 className="text-sm font-700 text-white uppercase tracking-wider mb-4">
              Metal Rates
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                "Gold 24K Rate Delhi",
                "Gold 22K Rate Delhi",
                "Silver Rate Delhi",
                "Platinum Rate Delhi",
                "Diamond Price Delhi",
              ]?.map((item) => (
                <li key={item}>
                  <Link
                    href="/homepage"
                    className="hover:text-gold-300 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-700 text-white uppercase tracking-wider mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <span>Karol Bagh Market, New Delhi — 110005</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-gold-400 shrink-0" />
                <span>+91 11 4123 4567</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-gold-400 shrink-0" />
                <span>support@delhibullion.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>© 2026 DelhiBullion. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
            <span>Disclaimer</span>
          </div>
          <span className="text-slate-600">
            Prices are indicative. Verify with seller before purchase.
          </span>
        </div>
      </div>
    </footer>
  );
}