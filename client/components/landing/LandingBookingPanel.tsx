import { useEffect, useState } from "react";
import { BadgeCheck, CalendarCheck, MessageSquareText } from "lucide-react";

import LogistifieBookingWidget from "@/components/LogistifieBookingWidget";
import { LandingInquiryForm } from "@/components/landing/LandingInquiryForm";
import { markFromAdsLanding, trackAdsEvent } from "@/lib/adsConversion";
import { cn } from "@/lib/utils";

type Tab = "book" | "inquiry";

// Inline colours: global button resets on this page beat utility classes.
const ACTIVE_STYLE = { backgroundColor: "#0a1a02", color: "#ffffff" };
const IDLE_STYLE = { backgroundColor: "#f8fafc", color: "#475569" };

/**
 * Hero panel for the Google Ads landing page: instant price + online booking
 * (the same Logistifie engine as the main site) with the inquiry form as a
 * second tab for customers who prefer to ask first.
 */
export const LandingBookingPanel = () => {
  const [tab, setTab] = useState<Tab>("book");

  useEffect(() => {
    // Lets /book-fleet know this visitor came from the ads page.
    markFromAdsLanding();
  }, []);

  const select = (next: Tab) => {
    setTab(next);
    trackAdsEvent("lp_booking_tab", { tab: next });
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5">
      <div className="grid grid-cols-2 border-b border-slate-200 text-sm font-semibold">
        <button
          type="button"
          onClick={() => select("book")}
          style={tab === "book" ? ACTIVE_STYLE : IDLE_STYLE}
          className={cn(
            "flex items-center justify-center gap-2 px-3 py-3.5 transition",
            tab === "book"
              ? "bg-[#0a1a02] text-white"
              : "bg-slate-50 text-slate-600 hover:text-slate-900",
          )}
        >
          <CalendarCheck className="h-4 w-4" />
          Instant price &amp; book
        </button>
        <button
          type="button"
          onClick={() => select("inquiry")}
          style={tab === "inquiry" ? ACTIVE_STYLE : IDLE_STYLE}
          className={cn(
            "flex items-center justify-center gap-2 px-3 py-3.5 transition",
            tab === "inquiry"
              ? "bg-[#0a1a02] text-white"
              : "bg-slate-50 text-slate-600 hover:text-slate-900",
          )}
        >
          <MessageSquareText className="h-4 w-4" />
          Send inquiry
        </button>
      </div>

      {/* Both stay mounted (the booking widget script must load only once); tabs just show/hide. */}
      <div className="p-3 sm:p-4" style={{ display: tab === "book" ? "block" : "none" }}>
          <p className="mb-2 px-1 text-center text-xs font-medium text-slate-600">
            Enter your journey to see your fixed price. No payment taken until you confirm.
          </p>
          <div className="hero_booking_engine booking_engine_flat relative z-0 isolate w-full">
            <LogistifieBookingWidget bookingPageUrl="/book-fleet" />
          </div>
          <ul className="mt-3 grid grid-cols-1 gap-1.5 px-1 text-xs text-slate-600 sm:grid-cols-2">
            {[
              "Fixed, all-inclusive fares",
              "Free flight tracking",
              "Meet & greet included",
              "24/7 London support",
            ].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <BadgeCheck className="h-3.5 w-3.5 flex-shrink-0 text-[#487307]" />
                {t}
              </li>
            ))}
          </ul>
      </div>
      <div style={{ display: tab === "inquiry" ? "block" : "none" }}>
        <LandingInquiryForm />
      </div>
    </div>
  );
};
