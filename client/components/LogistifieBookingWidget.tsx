import BookingWidgetLoader from "@/components/BookingWidgetLoader";

const SCRIPT_URL =
  "https://lf-grafana.logistifie.com/js/window_bundle.js";

type Props = {
  /** Page the widget sends the customer to after "Get quote". */
  bookingPageUrl?: string;
};

const LogistifieBookingWidget = ({ bookingPageUrl = "/book-fleet" }: Props) => {
  return (
    <BookingWidgetLoader scriptUrl={SCRIPT_URL}>
      <booking-widget
        primarycolor="black"
        masteraccountid="7236263"
        bookingpageurl={bookingPageUrl}
        bookingtypes="oneway,hourly,airportpickup"
      />
    </BookingWidgetLoader>
  );
};

export default LogistifieBookingWidget;
