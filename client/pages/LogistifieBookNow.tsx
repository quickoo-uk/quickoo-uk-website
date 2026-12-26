import BookingWidgetLoader from "@/components/BookingWidgetLoader";

const SCRIPT_URL = "https://lf-grafana.logistifie.com/js/bundle_booking.js";
  

const LogistifieBookNow = () => {
  return (
    <section className="py-16 bg-white">
      <h1 className="section-container text-center font-montserrat text-3xl font-semibold text-dark sm:text-4xl">
        Book Your Chauffeur Online
      </h1>
      <div className="py-4">
        <BookingWidgetLoader scriptUrl={SCRIPT_URL}>
          <booking-widget
            primarycolor="black"
            useractivestate="1"
            masteraccountid="7236263"
            bookingtypes="oneway,hourly,airportpickup"
          />
        </BookingWidgetLoader>
      </div>
    </section>
  );
};

export default LogistifieBookNow;