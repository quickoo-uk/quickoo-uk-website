import { useEffect } from "react";

import BookingWidgetLoader from "@/components/BookingWidgetLoader";
import { cameFromAdsLanding, trackAdsEvent } from "@/lib/adsConversion";

const SCRIPT_URL =
  "https://lf-grafana.logistifie.com/js/bundle_booking.js";

/** Text the Logistifie widget shows once a booking is saved. */
const CONFIRMED_RE = /Booking confirmed successfully/i;

const BookFleet = () => {
  // Booking funnel events for visitors who arrived from the Google Ads page.
  // (The widget itself also sends the Google Ads conversion when its Google Ads
  // setting is filled in on Logistifie.)
  useEffect(() => {
    if (!cameFromAdsLanding()) return;
    trackAdsEvent("lp_booking_start");

    let done = false;
    const check = () => {
      if (done) return;
      if (CONFIRMED_RE.test(document.body.innerText || "")) {
        done = true;
        trackAdsEvent("lp_booking_complete");
        observer.disconnect();
      }
    };
    const observer = new MutationObserver(check);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 bg-white">
      <h1 className="section-container text-center font-montserrat text-3xl font-semibold text-dark sm:text-4xl">
        Book Your Chauffeur
      </h1>
      <div className="py-4">
        <BookingWidgetLoader scriptUrl={SCRIPT_URL}>
          <booking-widget
            primarycolor="black"
            useractivestate="2"
            masteraccountid="7236263"
          />
        </BookingWidgetLoader>
      </div>
    </section>
  );
};

export default BookFleet;
